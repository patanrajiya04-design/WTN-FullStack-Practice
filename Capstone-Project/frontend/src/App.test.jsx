import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App.jsx";
import { AuthProvider } from "./auth/AuthContext.jsx";
import { decodeToken } from "./auth/jwt.js";
import { setToken } from "./api/http.js";

// Builds a fake (unsigned) token. The browser never checks the signature - the servers do.
function fakeToken(payload) {
  const b64 = (o) => btoa(JSON.stringify(o)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  return `${b64({ alg: "HS256" })}.${b64(payload)}.sig`;
}
const inAnHour = () => Math.floor(Date.now() / 1000) + 3600;

function respond(routes) {
  globalThis.fetch = vi.fn(async (url, options = {}) => {
    const key = `${options.method || "GET"} ${url}`;
    const hit = routes[key];
    if (!hit) return new Response(JSON.stringify({ message: `no mock for ${key}` }), { status: 404 });
    // [status, body] is a tuple only when the first item is a number; a plain list is a 200 response
    const [status, body] = Array.isArray(hit) && typeof hit[0] === "number" ? hit : [200, hit];
    return new Response(body === null ? null : JSON.stringify(body), { status });
  });
}

function open(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider><App /></AuthProvider>
    </MemoryRouter>
  );
}

beforeEach(() => { sessionStorage.clear(); setToken(null); });
afterEach(() => { vi.restoreAllMocks(); });

describe("jwt helper", () => {
  it("reads role, student id and expiry from the payload", () => {
    const u = decodeToken(fakeToken({ sub: "rajiya", role: "STUDENT", studentId: 1, exp: 2000000000 }));
    expect(u).toMatchObject({ username: "rajiya", role: "STUDENT", studentId: 1, expiresAt: 2000000000 * 1000 });
  });
  it("returns null for garbage", () => { expect(decodeToken("nonsense")).toBeNull(); });
});

describe("login and protected pages", () => {
  it("sends a visitor without a token to the login page", async () => {
    open("/students");
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
  });

  it("shows the server message when the password is wrong", async () => {
    respond({ "POST /api/auth/login": [401, { message: "Invalid username or password" }] });
    open("/login");
    await userEvent.type(screen.getByLabelText("Username"), "admin");
    await userEvent.type(screen.getByLabelText("Password"), "wrong");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Invalid username or password");
  });

  it("asks for both fields before calling the server", async () => {
    respond({});
    open("/login");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Enter your username and password");
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it("logs in an admin, stores the token for the tab and shows the admin menu", async () => {
    const token = fakeToken({ sub: "admin", role: "ADMIN", exp: inAnHour() });
    respond({
      "POST /api/auth/login": { token },
      "GET /api/students": [{ studentId: 1 }, { studentId: 2 }],
      "GET /api/courses": [{ courseId: 1 }],
      "GET /api/marks": [{ marksId: 1, score: 80 }],
    });
    open("/login");
    await userEvent.type(screen.getByLabelText("Username"), "admin");
    await userEvent.type(screen.getByLabelText("Password"), "admin123");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("heading", { name: "Welcome, admin" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Register student" })).toBeInTheDocument();
    expect(sessionStorage.getItem("capstone.token")).toBe(token);
    // the dashboard calls went out WITH the token
    await waitFor(() => {
      const call = globalThis.fetch.mock.calls.find(([u]) => u === "/api/students");
      expect(call[1].headers.Authorization).toBe(`Bearer ${token}`);
    });
  });

  it("log out removes the token", async () => {
    sessionStorage.setItem("capstone.token", fakeToken({ sub: "admin", role: "ADMIN", exp: inAnHour() }));
    respond({ "GET /api/students": [], "GET /api/courses": [], "GET /api/marks": [] });
    open("/");
    await userEvent.click(await screen.findByRole("button", { name: "Log out" }));
    expect(sessionStorage.getItem("capstone.token")).toBeNull();
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
  });

  it("ignores an expired token kept from earlier", async () => {
    sessionStorage.setItem("capstone.token", fakeToken({ sub: "admin", role: "ADMIN", exp: 1000 }));
    open("/");
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
  });
});

describe("roles in the menu", () => {
  it("a student sees no Students or Register links and gets their own results", async () => {
    sessionStorage.setItem("capstone.token", fakeToken({ sub: "rajiya", role: "STUDENT", studentId: 1, exp: inAnHour() }));
    respond({
      "GET /api/marks/report/1": { studentName: "Rajiya Patan", department: "CSE", average: 93.5,
        results: [{ courseId: 1, courseTitle: "Java Programming", score: 95, grade: "A+" }] },
      "GET /api/students/1/notifications": [{ notificationId: 1, message: "Your marks for Java Programming were updated: 95.0 (grade A+)", createdAt: "2026-12-17T18:23:52Z" }],
    });
    open("/");
    expect(await screen.findByText("Java Programming")).toBeInTheDocument();
    expect(await screen.findByText(/were updated: 95.0/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Students" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Register student" })).not.toBeInTheDocument();
  });

  it("a student who types the admin URL is told it is not allowed", async () => {
    sessionStorage.setItem("capstone.token", fakeToken({ sub: "rajiya", role: "STUDENT", studentId: 1, exp: inAnHour() }));
    open("/register-student");
    expect(await screen.findByText(/cannot open this page/)).toBeInTheDocument();
  });
});

describe("admin forms", () => {
  beforeEach(() => {
    sessionStorage.setItem("capstone.token", fakeToken({ sub: "admin", role: "ADMIN", exp: inAnHour() }));
  });

  it("validates the registration form before calling the server", async () => {
    respond({});
    open("/register-student");
    await userEvent.click(await screen.findByRole("button", { name: "Register" }));
    expect(await screen.findByText("Name needs at least 2 characters")).toBeInTheDocument();
    expect(screen.getByText("Department is required")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it("registers a student and shows the new id", async () => {
    respond({ "POST /api/students": [201, { studentId: 9, studentName: "Meena" }] });
    open("/register-student");
    await userEvent.type(await screen.findByLabelText("Full name"), "Meena");
    await userEvent.type(screen.getByLabelText("Department"), "IT");
    await userEvent.type(screen.getByLabelText("Email"), "meena@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Register" }));
    expect(await screen.findByRole("status")).toHaveTextContent("Registered Meena with id 9.");
  });

  it("shows the server's message for a duplicate email", async () => {
    respond({ "POST /api/students": [409, { message: "A student with email 'meena@example.com' already exists" }] });
    open("/register-student");
    await userEvent.type(await screen.findByLabelText("Full name"), "Meena");
    await userEvent.type(screen.getByLabelText("Department"), "IT");
    await userEvent.type(screen.getByLabelText("Email"), "meena@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Register" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("already exists");
  });

  it("rejects a score above 100 on the marks form", async () => {
    respond({ "GET /api/marks": [], "GET /api/students": [{ studentId: 1, studentName: "Rajiya" }], "GET /api/courses": [{ courseId: 1, title: "Java" }] });
    open("/marks");
    await screen.findByRole("option", { name: "Rajiya" });   // wait until the lists have loaded
    await screen.findByRole("option", { name: "Java" });
    await userEvent.selectOptions(screen.getByLabelText("Student"), "1");
    await userEvent.selectOptions(screen.getByLabelText("Course"), "1");
    await userEvent.type(screen.getByLabelText("Score (0-100)"), "150");
    await userEvent.click(screen.getByRole("button", { name: "Save marks" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Score must be between 0 and 100");
  });

  it("a 401 from the server logs the user out", async () => {
    respond({ "GET /api/students": [401, {}], "GET /api/courses": [401, {}], "GET /api/marks": [401, {}] });
    open("/");
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(sessionStorage.getItem("capstone.token")).toBeNull();
  });
});

import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, vi } from "vitest";
import App from "./App.jsx";

// We replace the real network with a fake one, so the tests need no backend.
let db;
const json = (status, body) => Promise.resolve({
  ok: status >= 200 && status < 300, status, text: () => Promise.resolve(body === null ? "" : JSON.stringify(body)),
});

beforeEach(() => {
  db = [
    { studentId: 1, studentName: "Rajiya Patan", department: "CSE", email: "rajiya@example.com", courseIds: [1, 2] },
    { studentId: 2, studentName: "Ravi Kumar", department: "ECE", email: "ravi@example.com", courseIds: [] },
  ];
  vi.stubGlobal("fetch", vi.fn(async (url, options = {}) => {
    const method = options.method || "GET";
    if (method === "GET") return json(200, db);
    if (method === "POST") {
      const body = JSON.parse(options.body);
      if (db.some((s) => s.email === body.email)) return json(409, { status: 409, message: `A student with email '${body.email}' already exists` });
      const created = { studentId: 10, courseIds: [], ...body };
      db = [...db, created];
      return json(201, created);
    }
    if (method === "PUT") {
      const id = Number(url.split("/").pop());
      db = db.map((s) => (s.studentId === id ? { ...s, ...JSON.parse(options.body) } : s));
      return json(200, db.find((s) => s.studentId === id));
    }
    if (method === "DELETE") {
      const id = Number(url.split("/").pop());
      db = db.filter((s) => s.studentId !== id);
      return json(204, null);
    }
  }));
  vi.stubGlobal("confirm", () => true);
  window.confirm = () => true;
});
afterEach(() => vi.unstubAllGlobals());

test("shows a loading message and then the student list", async () => {
  render(<App />);
  expect(screen.getByText(/loading students/i)).toBeInTheDocument();
  expect(await screen.findByText("Rajiya Patan")).toBeInTheDocument();
  expect(screen.queryByText(/loading students/i)).not.toBeInTheDocument();
});

test("shows an error message when the server cannot be reached", async () => {
  fetch.mockRejectedValue(new TypeError("Failed to fetch"));
  render(<App />);
  expect(await screen.findByRole("alert")).toHaveTextContent(/cannot reach the server/i);
  expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
});

test("a 502 from the proxy gives a friendly message and hides the empty table", async () => {
  fetch.mockImplementation(() => json(502, null));
  render(<App />);
  expect(await screen.findByRole("alert")).toHaveTextContent(/cannot reach the backend/i);
  expect(screen.queryByText(/no students to show/i)).not.toBeInTheDocument();
});

test("search filters the list", async () => {
  render(<App />);
  await screen.findByText("Rajiya Patan");
  await userEvent.type(screen.getByLabelText(/search students/i), "ece");
  expect(screen.queryByText("Rajiya Patan")).not.toBeInTheDocument();
  expect(screen.getByText("Ravi Kumar")).toBeInTheDocument();
});

test("registers a student and sends the right JSON", async () => {
  render(<App />);
  await screen.findByText("Rajiya Patan");
  const form = screen.getByRole("form", { name: /register student/i });
  await userEvent.type(within(form).getByLabelText(/student name/i), "Aisha Khan");
  await userEvent.selectOptions(within(form).getByLabelText(/department/i), "IT");
  await userEvent.type(within(form).getByLabelText(/email/i), "aisha@example.com");
  await userEvent.click(within(form).getByRole("button", { name: /register/i }));
  expect(await screen.findByRole("status")).toHaveTextContent("registered with id 10");
  const post = fetch.mock.calls.find(([, o]) => o?.method === "POST");
  expect(JSON.parse(post[1].body)).toEqual({ studentName: "Aisha Khan", department: "IT", email: "aisha@example.com" });
  expect(await screen.findByText("aisha@example.com")).toBeInTheDocument();
});

test("the browser validates before calling the server", async () => {
  render(<App />);
  await screen.findByText("Rajiya Patan");
  await userEvent.click(screen.getByRole("button", { name: /^register$/i }));
  expect(screen.getAllByRole("alert")).toHaveLength(3);
  expect(fetch.mock.calls.some(([, o]) => o?.method === "POST")).toBe(false);
});

test("a server error (duplicate email) is displayed", async () => {
  render(<App />);
  await screen.findByText("Rajiya Patan");
  const form = screen.getByRole("form", { name: /register student/i });
  await userEvent.type(within(form).getByLabelText(/student name/i), "Copy Cat");
  await userEvent.selectOptions(within(form).getByLabelText(/department/i), "IT");
  await userEvent.type(within(form).getByLabelText(/email/i), "ravi@example.com");
  await userEvent.click(within(form).getByRole("button", { name: /register/i }));
  await waitFor(() => expect(screen.getAllByRole("alert").some((a) => /already exists/i.test(a.textContent))).toBe(true));
});

test("updates a student", async () => {
  render(<App />);
  await screen.findByText("Ravi Kumar");
  await userEvent.click(screen.getAllByRole("button", { name: "Edit" })[1]);
  const form = screen.getByRole("form", { name: /update student/i });
  const name = within(form).getByLabelText(/student name/i);
  await userEvent.clear(name);
  await userEvent.type(name, "Ravi K");
  await userEvent.click(within(form).getByRole("button", { name: /save changes/i }));
  expect(await screen.findByText("Ravi K")).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("was updated");
});

test("deletes a student", async () => {
  render(<App />);
  await screen.findByText("Rajiya Patan");
  await userEvent.click(screen.getAllByRole("button", { name: "Delete" })[0]);
  await waitFor(() => expect(screen.queryByText("Rajiya Patan")).not.toBeInTheDocument());
  expect(screen.getByRole("status")).toHaveTextContent("was deleted");
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { StudentProvider } from "./context/StudentContext.jsx";

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider><StudentProvider><App /></StudentProvider></AuthProvider>
    </MemoryRouter>
  );
}

beforeEach(() => localStorage.clear());

test("navigation between Home, Student, Courses and About", async () => {
  renderAt("/");
  expect(screen.getByRole("heading", { name: "Home" })).toBeInTheDocument();
  await userEvent.click(screen.getByRole("link", { name: "Student" }));
  expect(screen.getByRole("heading", { name: "Students" })).toBeInTheDocument();
  await userEvent.click(screen.getByRole("link", { name: "Courses" }));
  expect(screen.getByText("Spring Boot Microservices")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("link", { name: "About" }));
  expect(screen.getByRole("heading", { name: "About" })).toBeInTheDocument();
});

test("the dashboard is protected: a visitor is sent to the login page", () => {
  renderAt("/dashboard");
  expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
  expect(screen.getByText(/please login to open/i)).toBeInTheDocument();
});

test("a wrong password is rejected", async () => {
  renderAt("/login");
  await userEvent.type(screen.getByLabelText("Username"), "rajiya");
  await userEvent.type(screen.getByLabelText("Password"), "wrong");
  await userEvent.click(screen.getByRole("button", { name: "Login" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Wrong username or password");
});

test("after login the user returns to the dashboard and can log out", async () => {
  renderAt("/dashboard");
  await userEvent.type(screen.getByLabelText("Username"), "rajiya");
  await userEvent.type(screen.getByLabelText("Password"), "rajiya123");
  await userEvent.click(screen.getByRole("button", { name: "Login" }));
  expect(screen.getByRole("heading", { name: "Student Dashboard" })).toBeInTheDocument();
  expect(screen.getByText("Rajiya Patan")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("link", { name: /logout \(rajiya\)/i }));
  expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();   // logged out: back to the login page
});

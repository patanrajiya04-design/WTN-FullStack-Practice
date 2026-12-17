import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";

const renderAt = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

test("nested route: the students page shows the list and a hint", () => {
  renderAt("/students");
  expect(screen.getByText(/pick a student/i)).toBeInTheDocument();
});

test("dynamic route: /students/3 shows student 3", () => {
  renderAt("/students/3");
  expect(screen.getByRole("heading", { name: "Sneha Reddy" })).toBeInTheDocument();
  expect(screen.getByText("sneha@example.com")).toBeInTheDocument();
});

test("nested child route: the Marks tab", async () => {
  renderAt("/students/3");
  await userEvent.click(screen.getByRole("link", { name: "Marks" }));
  expect(screen.getByTestId("marks-total")).toHaveTextContent("85");
});

test("navigation: Next and Previous buttons", async () => {
  renderAt("/students/1");
  expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  await userEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByRole("heading", { name: "Ravi Kumar" })).toBeInTheDocument();
});

test("an unknown student id shows a friendly message", () => {
  renderAt("/students/99");
  expect(screen.getByText(/no student with id/i)).toBeInTheDocument();
});

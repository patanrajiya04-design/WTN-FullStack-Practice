import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

test("controlled form shows validation errors for an empty submit", async () => {
  render(<App />);
  await userEvent.click(screen.getAllByRole("button", { name: /register student/i })[0]);
  expect(screen.getAllByRole("alert").length).toBe(5);
  expect(screen.getByText(/student name is required/i)).toBeInTheDocument();
});

test("controlled form accepts a valid student and displays it", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText(/student name/i, { selector: "#c-name" }), "Rajiya Patan");
  await userEvent.type(screen.getByLabelText(/roll number/i, { selector: "#c-roll" }), "21CSE101");
  await userEvent.type(screen.getByLabelText(/email/i, { selector: "#c-email" }), "rajiya@example.com");
  await userEvent.selectOptions(screen.getByLabelText(/department/i, { selector: "#c-dept" }), "CSE");
  await userEvent.click(screen.getAllByLabelText("Female")[0]);
  await userEvent.click(screen.getAllByRole("button", { name: /register student/i })[0]);
  const details = screen.getByRole("region", { name: /submitted details/i });
  expect(details).toHaveTextContent("21CSE101");
  expect(details).toHaveTextContent("controlled form");
});

test("uncontrolled form reads its values on submit", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText(/student name/i, { selector: "#u-name" }), "Ravi Kumar");
  await userEvent.type(screen.getByLabelText(/roll number/i, { selector: "#u-roll" }), "21ECE205");
  await userEvent.type(screen.getByLabelText(/email/i, { selector: "#u-email" }), "ravi@example.com");
  await userEvent.selectOptions(screen.getByLabelText(/department/i, { selector: "#u-dept" }), "ECE");
  await userEvent.click(screen.getAllByLabelText("Male")[1]);
  await userEvent.click(screen.getAllByRole("button", { name: /register student/i })[1]);
  const details = screen.getByRole("region", { name: /submitted details/i });
  expect(details).toHaveTextContent("Ravi Kumar");
  expect(details).toHaveTextContent("uncontrolled form");
});

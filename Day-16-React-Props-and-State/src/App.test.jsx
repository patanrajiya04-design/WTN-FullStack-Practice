import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";
import Counter from "./components/Counter.jsx";
import MarksCalculator from "./components/MarksCalculator.jsx";
import StudentSearch from "./components/StudentSearch.jsx";
import { students } from "./data/students.js";

test("StudentCard shows its props and Pass/Fail", () => {
  render(<App />);
  expect(screen.getAllByText("Rajiya Patan").length).toBeGreaterThan(0);
  expect(screen.getAllByText("Fail").length).toBeGreaterThan(0); // Kiran Rao has 38
});

test("counter increases, decreases and resets", async () => {
  render(<Counter />);
  const count = screen.getByTestId("count");
  await userEvent.click(screen.getByRole("button", { name: /increase/i }));
  await userEvent.click(screen.getByRole("button", { name: /increase/i }));
  expect(count).toHaveTextContent("2");
  await userEvent.click(screen.getByRole("button", { name: /decrease/i }));
  expect(count).toHaveTextContent("1");
  await userEvent.click(screen.getByRole("button", { name: /reset/i }));
  expect(count).toHaveTextContent("0");
});

test("marks calculator gives total, average and Pass", async () => {
  render(<MarksCalculator />);
  const boxes = screen.getAllByRole("spinbutton");
  for (const [i, v] of ["80", "70", "90", "60", "100"].entries()) await userEvent.type(boxes[i], v);
  expect(screen.getByTestId("total")).toHaveTextContent("400");
  expect(screen.getByTestId("average")).toHaveTextContent("80.00");
  expect(screen.getByTestId("result")).toHaveTextContent("Pass");
});

test("marks calculator fails a student with one low subject", async () => {
  render(<MarksCalculator />);
  const boxes = screen.getAllByRole("spinbutton");
  for (const [i, v] of ["90", "90", "90", "90", "20"].entries()) await userEvent.type(boxes[i], v);
  expect(screen.getByTestId("result")).toHaveTextContent("Fail");
});

test("search filters by name or department", async () => {
  render(<StudentSearch students={students} />);
  await userEvent.type(screen.getByLabelText(/search students/i), "cse");
  expect(screen.getByText(/2 of 5 students found/i)).toBeInTheDocument();
});

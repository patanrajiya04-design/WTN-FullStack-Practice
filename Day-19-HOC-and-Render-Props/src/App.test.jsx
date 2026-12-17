import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

test("withLogger logs mount and the props of the wrapped components", () => {
  render(<App />);
  const log = screen.getByTestId("log");
  expect(log).toHaveTextContent("[withLogger] StudentList mounted");
  expect(log).toHaveTextContent("[withLogger] CourseList rendered with props: courses");
});

test("withLogger logs when a wrapped component is unmounted", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: /hide courselist/i }));
  expect(screen.getByTestId("log")).toHaveTextContent("[withLogger] CourseList unmounted");
});

test("render props: the same filter renders differently", async () => {
  render(<App />);
  const filters = screen.getAllByLabelText("Filter");
  await userEvent.type(filters[0], "cse");
  expect(screen.getByText("Rajiya Patan (CSE)")).toBeInTheDocument();
  expect(screen.queryByText("Ravi Kumar (ECE)")).not.toBeInTheDocument();
  await userEvent.type(filters[1], "react");
  expect(screen.getByText("React Fundamentals", { selector: "span.badge" })).toBeInTheDocument();
});

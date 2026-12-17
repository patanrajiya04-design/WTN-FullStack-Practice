import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

test("shows five student cards built from one reusable component", () => {
  render(<App />);
  expect(screen.getAllByRole("article")).toHaveLength(5);
  expect(screen.getByRole("heading", { name: /students \(5\)/i })).toBeInTheDocument();
});

test("clicking View details shows the details component", async () => {
  render(<App />);
  await userEvent.click(screen.getAllByRole("button", { name: /view details/i })[4]);
  expect(screen.getByRole("heading", { name: /details of kiran rao/i })).toBeInTheDocument();
  expect(screen.getByText("Fail")).toBeInTheDocument();
});

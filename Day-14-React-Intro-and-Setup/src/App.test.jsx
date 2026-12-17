import { render, screen } from "@testing-library/react";
import App from "./App.jsx";

test("the Welcome component shows the student information", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /welcome, rajiya patan/i })).toBeInTheDocument();
  expect(screen.getByText("CSE")).toBeInTheDocument();
  expect(screen.getByText("92")).toBeInTheDocument();
});

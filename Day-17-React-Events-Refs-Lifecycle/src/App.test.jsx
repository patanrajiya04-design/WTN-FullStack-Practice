import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EventsDemo from "./components/EventsDemo.jsx";
import RefsDemo from "./components/RefsDemo.jsx";
import LifecycleDemo from "./components/LifecycleDemo.jsx";

test("onClick, onChange and onSubmit", async () => {
  render(<EventsDemo />);
  await userEvent.click(screen.getByRole("button", { name: /clicked 0 times/i }));
  expect(screen.getByRole("button", { name: /clicked 1 times/i })).toBeInTheDocument();
  await userEvent.type(screen.getByLabelText(/type something/i), "Hello");
  expect(screen.getByText(/live preview: hello/i)).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: /submit/i }));
  expect(screen.getByTestId("submitted")).toHaveTextContent("Submitted: Hello");
});

test("useRef focuses an input and reads its value", async () => {
  render(<RefsDemo />);
  await userEvent.click(screen.getByRole("button", { name: /focus the input/i }));
  expect(screen.getByLabelText(/student name/i)).toHaveFocus();
  await userEvent.type(screen.getByLabelText(/student name/i), "Rajiya");
  await userEvent.click(screen.getByRole("button", { name: /read the value/i }));
  expect(screen.getByTestId("read-value")).toHaveTextContent("Rajiya");
});

test("lifecycle: mount, update and unmount are logged for class and hooks", async () => {
  render(<LifecycleDemo />);   // no StrictMode here, so each message appears once
  const log = screen.getByTestId("log");
  expect(log).toHaveTextContent("class: componentDidMount");
  expect(log).toHaveTextContent("hooks: useEffect([]) - mounted");
  const counters = screen.getAllByRole("button", { name: /count: 0/i });   // [class, hooks]
  await userEvent.click(counters[0]);
  await userEvent.click(counters[1]);
  expect(log).toHaveTextContent("componentDidUpdate - count changed 0 -> 1");
  expect(log).toHaveTextContent("useEffect([count]) - count changed to 1");
  await userEvent.click(screen.getByRole("button", { name: /unmount both/i }));
  expect(log).toHaveTextContent("class: componentWillUnmount");
  expect(log).toHaveTextContent("hooks: cleanup of useEffect([])");
});

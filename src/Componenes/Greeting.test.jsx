import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

test("renders greeting message with name", () => {
  render(<Greeting name="Sara" />);
  const greetingElement = screen.getByText("Hello, Sara!");
  expect(greetingElement).toBeInTheDocument();
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter";

test("increments count when button is clicked", async () => {
  render(<Counter />);
  const button = screen.getByRole("button", { name: /increment/i });
  const countText = screen.getByText(/count:/i);

  expect(countText).toHaveTextContent("Count: 0");

  await userEvent.click(button);

  expect(countText).toHaveTextContent("Count: 1");
});

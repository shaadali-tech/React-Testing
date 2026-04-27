import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";
import LoginForm from "./LoginForm";

test("user can type and submit form", async () => {
  const mockSubmit = vi.fn();

  render(<LoginForm onSubmit={mockSubmit} />);

  // get inputs and button using roles
  const emailInput = screen.getByRole("textbox", { name: "" });
  const passwordInput = screen.getByPlaceholderText("Enter password");
  const button = screen.getByRole("button", { name: /login/i });

  // type into fields
  await userEvent.type(emailInput, "test@example.com");
  await userEvent.type(passwordInput, "123456");

  // submit form
  await userEvent.click(button);

  // check if submit function was called
  expect(mockSubmit).toHaveBeenCalledWith({
    email: "test@example.com",
    password: "123456",
  });

  // check if inputs are reset
  expect(emailInput).toHaveValue("");
  expect(passwordInput).toHaveValue("");
});

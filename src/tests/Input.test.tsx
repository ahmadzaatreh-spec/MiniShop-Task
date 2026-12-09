import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Input from "../components/shared/Input";

describe("Input component", () => {
  it("renders the input", () => {
    render(<Input placeholder="Search products..." />);

    expect(
      screen.getByPlaceholderText("Search products...")
    ).toBeInTheDocument();
  });

  it("displays the correct value", () => {
    render(<Input value="Chanel" readOnly />);

    expect(screen.getByRole("textbox")).toHaveValue("Chanel");
  });

  it("calls onChange when typing", () => {
    const handleChange = vi.fn();

    render(<Input onChange={handleChange} />);

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Chanel" }
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it("disables the input", () => {
    render(<Input disabled />);

    expect(screen.getByRole("textbox")).toBeDisabled();
  });
});
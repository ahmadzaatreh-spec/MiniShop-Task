import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import StatusMessage from "../components/StatusMessage";

describe("StatusMessage component", () => {
  it("displays the loading message", () => {
    render(<StatusMessage status="loading" />);

    expect(
      screen.getByText("Loading products...")
    ).toBeInTheDocument();
  });

  it("displays the error message", () => {
    render(<StatusMessage status="error" />);

    expect(
      screen.getByText("Something went wrong")
    ).toBeInTheDocument();
  });

  it("calls onRetry when Retry is clicked", () => {
    const onRetry = vi.fn();

    render(
      <StatusMessage
        status="error"
        onRetry={onRetry}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Try again" })
    );

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("displays the empty results message", () => {
    render(<StatusMessage status="empty" />);

    expect(
      screen.getByText("No products found")
    ).toBeInTheDocument();
  });

  it("displays the search query", () => {
    render(
      <StatusMessage
        status="empty"
        search="Chanel"
      />
    );

    expect(
      screen.getByText(/Chanel/)
    ).toBeInTheDocument();
  });

  it("displays the selected category", () => {
    render(
      <StatusMessage
        status="empty"
        category="fragrances"
      />
    );

    expect(
      screen.getByText(/fragrances/)
    ).toBeInTheDocument();
  });

  it("calls onClear when Clear filters is clicked", () => {
    const onClear = vi.fn();

    render(
      <StatusMessage
        status="empty"
        onClear={onClear}
      />
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Clear filters"
      })
    );

    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("does not display buttons while loading", () => {
    render(<StatusMessage status="loading" />);

    expect(
      screen.queryByRole("button")
    ).not.toBeInTheDocument();
  });
});
import Button from "./shared/Button";

type StatusMessageProps = {
  status: "loading" | "error" | "empty";
  search?: string;
  category?: string;
  onRetry?: () => void;
  onClear?: () => void;
};

export default function StatusMessage({
  status,
  search = "",
  category = "all",
  onRetry,
  onClear
}: StatusMessageProps) {
  if (status === "loading") {
    return (
      <section
        className="status-panel"
        role="status"
      >
        <span className="status-label">
          Loading
        </span>

        <div
          className="spinner"
          aria-hidden="true"
        />

        <p>Loading products...</p>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section className="status-panel">
        <span className="status-label error">
          Error
        </span>

        <span
          className="status-icon error"
          aria-hidden="true"
        >
          ⚠
        </span>

        <div role="alert">
          <h2>Something went wrong</h2>

          <p>
            Couldn't load products. Please try again.
          </p>
        </div>

        {onRetry && (
          <Button
            className="outline-button"
            onClick={onRetry}
          >
            Try again
          </Button>
        )}
      </section>
    );
  }

  return (
    <section className="status-panel">
      <span className="status-label">
        Empty · No results
      </span>

      <span
        className="status-icon"
        aria-hidden="true"
      >
        🔍
      </span>

      <div role="status">
        <h2>No products found</h2>

        <p>
          Nothing matches
          {search.trim() && ` "${search.trim()}"`}
          {category !== "all" && ` in ${category}`}.
        </p>
      </div>

      {onClear && (
        <Button
          className="outline-button"
          onClick={onClear}
        >
          Clear filters
        </Button>
      )}
    </section>
  );
}
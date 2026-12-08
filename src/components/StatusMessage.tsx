type Props = {
  status: "loading" | "error" | "empty";
  search?: string;
  category?: string;
  onRetry?: () => void;
  onClear?: () => void;
};

function StatusMessage({
  status,
  search = "",
  category = "all",
  onRetry,
  onClear
}: Props) {
  return (
    <section className="status-panel" role="status">
      <span className="status-label">
        {status === "empty" ? "EMPTY · NO RESULTS" : status}
      </span>

      {status === "loading" && (
        <>
          <div className="spinner" />
          <p>Loading products...</p>
        </>
      )}

      {status === "error" && (
        <>
          <span className="status-icon">⚠️</span>
          <h2 className="error">Something went wrong</h2>
          <p>Couldn't load products. Please try again.</p>

          <button className="outline-button" onClick={onRetry}>
            Retry
          </button>
        </>
      )}

      {status === "empty" && (
        <>
          <span className="status-icon">🔍</span>
          <h2>No products found</h2>

          <p>
            Nothing matches {search && `"${search}"`}
            {category !== "all" && (
              <> in <strong>{category}</strong></>
            )}
          </p>

          <button className="outline-button" onClick={onClear}>
            Clear filters
          </button>
        </>
      )}
    </section>
  );
}

export default StatusMessage;
import Button from "./shared/Button";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  function changePage(page: number) {
    if (
      page < 1 ||
      page > totalPages ||
      page === currentPage
    ) {
      return;
    }

    onPageChange(page);
  }

  return (
    <nav
      className="pagination"
      aria-label="Product pagination"
    >
      <Button
        className="pagination-button"
        disabled={currentPage === 1}
        onClick={() => changePage(currentPage - 1)}
        aria-label="Previous page"
      >
        ← Previous
      </Button>

      <div className="pagination-pages">
        {pages.map(page => (
          <Button
            key={page}
            className={`pagination-button ${
              currentPage === page ? "active" : ""
            }`}
            aria-label={`Page ${page}`}
            aria-current={
              currentPage === page ? "page" : undefined
            }
            onClick={() => changePage(page)}
          >
            {page}
          </Button>
        ))}
      </div>

      <Button
        className="pagination-button"
        disabled={currentPage === totalPages}
        onClick={() => changePage(currentPage + 1)}
        aria-label="Next page"
      >
        Next →
      </Button>
    </nav>
  );
}
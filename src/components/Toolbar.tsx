import { useRef } from "react";

import Button from "./shared/Button";

import type {
  Category,
  ProductFilters,
  SortOrder,
  Status
} from "../types";

type ToolbarProps = {
  categories: Category[];
  categoryStatus: Status;
  filters: ProductFilters;
  hasActiveFilters: boolean;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: SortOrder) => void;
  onClear: () => void;
  onRetryCategories: () => void;
};

export default function Toolbar({
  categories,
  categoryStatus,
  filters,
  hasActiveFilters,
  onCategoryChange,
  onSortChange,
  onClear,
  onRetryCategories
}: ToolbarProps) {
  const categoriesRef = useRef<HTMLDivElement>(null);

  function scrollCategories(direction: "left" | "right") {
    const container = categoriesRef.current;

    if (!container) return;

    const distance = container.clientWidth * 0.7;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    container.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: reducedMotion ? "instant" : "smooth"
    });
  }

  return (
    <section
      className="toolbar"
      aria-label="Product filters"
    >
      <nav
        className="category-navigation"
        aria-label="Product categories"
      >
        <Button
          className="category-arrow"
          onClick={() => scrollCategories("left")}
          aria-label="Scroll categories left"
          aria-controls="category-list"
        >
          ‹
        </Button>

        <div
          id="category-list"
          ref={categoriesRef}
          className="categories"
          role="group"
          aria-label="Filter by category"
          aria-busy={categoryStatus === "loading"}
          tabIndex={0}
        >
          <Button
            className={
              filters.category === "all" ? "active" : ""
            }
            aria-pressed={filters.category === "all"}
            onClick={() => onCategoryChange("all")}
          >
            All
          </Button>

          {categories.map(category => (
            <Button
              key={category.slug}
              className={
                filters.category === category.slug
                  ? "active"
                  : ""
              }
              aria-pressed={
                filters.category === category.slug
              }
              onClick={() =>
                onCategoryChange(category.slug)
              }
            >
              {category.name}
            </Button>
          ))}

          {categoryStatus === "loading" && (
            <p role="status">
              Loading categories...
            </p>
          )}

          {categoryStatus === "error" && (
            <>
              <p role="alert">
                Couldn't load categories.
              </p>

              <Button
                className="outline-button"
                onClick={onRetryCategories}
              >
                Retry
              </Button>
            </>
          )}
        </div>

        <Button
          className="category-arrow"
          onClick={() => scrollCategories("right")}
          aria-label="Scroll categories right"
          aria-controls="category-list"
        >
          ›
        </Button>
      </nav>

      <div className="sort-container">
        <label htmlFor="product-sort">
          Sort by:{" "}
        </label>

        <select
          id="product-sort"
          value={filters.sort}
          onChange={event =>
            onSortChange(event.target.value as SortOrder)
          }
        >
          <option value="default">
            Default
          </option>

          <option value="price-asc">
            Price: Low to High
          </option>

          <option value="price-desc">
            Price: High to Low
          </option>

          <option value="rating">
            Highest Rated
          </option>
        </select>
      </div>

      <Button
        className="outline-button"
        disabled={!hasActiveFilters}
        onClick={onClear}
      >
        Clear filters
      </Button>
    </section>
  );
}
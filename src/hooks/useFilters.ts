import { useState } from "react";

import type {
  ProductFilters,
  SortOrder
} from "../types";

const initialFilters: ProductFilters = {
  search: "",
  category: "all",
  sort: "default"
};

export default function useFilters() {
  const [filters, setFilters] =
    useState<ProductFilters>(initialFilters);

  const [page, setPage] = useState(1);

  function setSearch(search: string) {
    setFilters(previous => ({
      ...previous,
      search
    }));

    setPage(1);
  }

  function setCategory(category: string) {
    setFilters(previous => ({
      ...previous,
      category
    }));

    setPage(1);
  }

  function setSort(sort: SortOrder) {
    setFilters(previous => ({
      ...previous,
      sort
    }));

    setPage(1);
  }

  function clearFilters() {
    setFilters(initialFilters);
    setPage(1);
  }

  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "all" ||
    filters.sort !== "default";

  return {
    filters,
    page,
    setPage,
    setSearch,
    setCategory,
    setSort,
    clearFilters,
    hasActiveFilters
  };
}
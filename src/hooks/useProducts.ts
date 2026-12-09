import { useEffect, useState } from "react";

import {
  fetchProducts,
  PAGE_SIZE
} from "../api/products.api";

import type {
  Product,
  ProductFilters,
  Status
} from "../types";

export default function useProducts(
  filters: ProductFilters,
  page = 1
) {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const { search, category, sort } = filters;

  useEffect(() => {
    const controller = new AbortController();

    setStatus("loading");
    setError("");

    async function loadProducts() {
      try {
        const data = await fetchProducts(
          { search, category, sort },
          page,
          controller.signal
        );

        if (controller.signal.aborted) return;

        setProducts(data.products);
        setTotal(data.total);
        setStatus("success");
      } catch (error) {
        if (controller.signal.aborted) return;

        setProducts([]);
        setTotal(0);

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load products"
        );

        setStatus("error");
      }
    }

    const timeout = setTimeout(
      loadProducts,
      search.trim() ? 300 : 0
    );

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, category, sort, page, retryCount]);

  function retry() {
    setRetryCount(previous => previous + 1);
  }

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return {
    products,
    total,
    totalPages,
    status,
    error,
    retry
  };
}
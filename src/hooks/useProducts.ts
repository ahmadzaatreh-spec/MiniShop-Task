import { useEffect, useState } from "react";

import {
  getProducts,
  searchProducts,
  getProductsByCategory,
  PAGE_SIZE
} from "../api/products.api";

import type {
  Product,
  ProductFilters,
  ProductsResponse,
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
    const { signal } = controller;

    const query = search.trim();
    const skip = (page - 1) * PAGE_SIZE;

    const options = {
      limit: PAGE_SIZE,
      skip,
      sort,
      signal
    };

    setStatus("loading");
    setError("");

    async function loadProducts() {
      try {
        let result: ProductsResponse;

        if (query && category !== "all") {
          const allOptions = {
            ...options,
            limit: 0,
            skip: 0
          };

          const [searchResults, categoryResults] =
            await Promise.all([
              searchProducts(query, allOptions),
              getProductsByCategory(category, allOptions)
            ]);

          const categoryIds = new Set(
            categoryResults.products.map(
              product => product.id
            )
          );

          const filteredProducts =
            searchResults.products.filter(
              product => categoryIds.has(product.id)
            );

          result = {
            products: filteredProducts.slice(
              skip,
              skip + PAGE_SIZE
            ),
            total: filteredProducts.length,
            skip,
            limit: PAGE_SIZE
          };
        } else if (query) {
          result = await searchProducts(query, options);
        } else if (category !== "all") {
          result = await getProductsByCategory(
            category,
            options
          );
        } else {
          result = await getProducts(options);
        }

        if (signal.aborted) return;

        setProducts(result.products);
        setTotal(result.total);
        setStatus("success");
      } catch (error) {
        if (signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load products"
        );

        setStatus("error");
      }
    }

    const timeout = window.setTimeout(
      loadProducts,
      query ? 300 : 0
    );

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [search, category, sort, page, retryCount]);

  function retry() {
    setRetryCount(previous => previous + 1);
  }

  return {
    products,
    total,
    totalPages: Math.ceil(total / PAGE_SIZE),
    status,
    error,
    retry
  };
}
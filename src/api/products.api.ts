import { request } from "./client";

import type {
  Product,
  ProductsResponse,
  ProductFilters
} from "../types";

export const PAGE_SIZE = 24;

export async function fetchProducts(
  filters: ProductFilters,
  page = 1,
  signal?: AbortSignal
): Promise<ProductsResponse> {
  const search = filters.search.trim();
  const category = filters.category;
  const skip = (page - 1) * PAGE_SIZE;

  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    skip: String(skip)
  });

  switch (filters.sort) {
    case "price-asc":
      params.set("sortBy", "price");
      params.set("order", "asc");
      break;

    case "price-desc":
      params.set("sortBy", "price");
      params.set("order", "desc");
      break;

    case "rating":
      params.set("sortBy", "rating");
      params.set("order", "desc");
      break;

    default:
      params.set("sortBy", "id");
      params.set("order", "asc");
  }

  if (search && category !== "all") {
    const searchParams = new URLSearchParams(params);

    searchParams.set("q", search);
    searchParams.set("limit", "0");
    searchParams.set("skip", "0");

    const [searchResults, categoryResults] =
      await Promise.all([
        request<ProductsResponse>(
          `/products/search?${searchParams}`,
          signal
        ),
        request<ProductsResponse>(
          `/products/category/${encodeURIComponent(category)}?limit=0`,
          signal
        )
      ]);

    const categoryIds = new Set(
      categoryResults.products.map(product => product.id)
    );

    const filteredProducts = searchResults.products.filter(
      product => categoryIds.has(product.id)
    );

    return {
      products: filteredProducts.slice(skip, skip + PAGE_SIZE),
      total: filteredProducts.length,
      skip,
      limit: PAGE_SIZE
    };
  }

  if (search) {
    params.set("q", search);

    return request<ProductsResponse>(
      `/products/search?${params}`,
      signal
    );
  }

  if (category !== "all") {
    return request<ProductsResponse>(
      `/products/category/${encodeURIComponent(category)}?${params}`,
      signal
    );
  }

  return request<ProductsResponse>(
    `/products?${params}`,
    signal
  );
}

export function fetchProductById(
  id: number,
  signal?: AbortSignal
): Promise<Product> {
  return request<Product>(
    `/products/${id}`,
    signal
  );
}
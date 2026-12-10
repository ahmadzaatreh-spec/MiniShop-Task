import { request } from "./client";

import type {
  Product,
  ProductsResponse,
  SortOrder
} from "../types";

export const PAGE_SIZE = 24;

export interface PaginationParams {
  limit?: number;
  skip?: number;
  sort?: SortOrder;
  signal?: AbortSignal;
}

function createParams({
  limit = PAGE_SIZE,
  skip = 0,
  sort = "default"
}: PaginationParams): URLSearchParams {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip)
  });

  const sorting = {
    default: { sortBy: "id", order: "asc" },
    "price-asc": { sortBy: "price", order: "asc" },
    "price-desc": { sortBy: "price", order: "desc" },
    rating: { sortBy: "rating", order: "desc" }
  };

  params.set("sortBy", sorting[sort].sortBy);
  params.set("order", sorting[sort].order);

  return params;
}

export async function getProducts(
  options: PaginationParams = {}
): Promise<ProductsResponse> {
  const params = createParams(options);

  return request<ProductsResponse>(
    `/products?${params.toString()}`,
    options.signal
  );
}

export async function getProductById(
  id: string | number,
  signal?: AbortSignal
): Promise<Product> {
  return request<Product>(
    `/products/${id}`,
    signal
  );
}

export async function searchProducts(
  query: string,
  options: PaginationParams = {}
): Promise<ProductsResponse> {
  const params = createParams(options);

  params.set("q", query.trim());

  return request<ProductsResponse>(
    `/products/search?${params.toString()}`,
    options.signal
  );
}

export async function getProductsByCategory(
  categorySlug: string,
  options: PaginationParams = {}
): Promise<ProductsResponse> {
  const params = createParams(options);
  const encodedCategory = encodeURIComponent(categorySlug);

  return request<ProductsResponse>(
    `/products/category/${encodedCategory}?${params.toString()}`,
    options.signal
  );
}
import type { Product, ProductsResponse } from "./types";

const BASE_URL = "https://dummyjson.com/products";

async function request<T>(
  url: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export async function fetchProducts(
  signal?: AbortSignal
): Promise<Product[]> {
  const data = await request<ProductsResponse>(
    `${BASE_URL}?limit=24`,
    signal
  );

  return data.products;
}

export function fetchProductById(
  id: number,
  signal?: AbortSignal
): Promise<Product> {
  return request<Product>(`${BASE_URL}/${id}`, signal);
}
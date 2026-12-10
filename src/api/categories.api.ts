import { request } from "./client";

import type { Category } from "../types";

export async function getCategories(
  signal?: AbortSignal
): Promise<Category[]> {
  return request<Category[]>(
    "/products/categories",
    signal
  );
}
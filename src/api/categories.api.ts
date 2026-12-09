import { request } from "./client";
import type { Category } from "../types";

export function fetchCategories(
  signal?: AbortSignal
): Promise<Category[]> {
  return request<Category[]>(
    "/products/categories",
    signal
  );
}
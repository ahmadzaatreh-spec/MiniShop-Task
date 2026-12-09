import { useEffect, useState } from "react";
import { fetchCategories } from "../api/categories.api";
import type { Category, Status } from "../types";

export default function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setStatus("loading");
    setError("");

    async function loadCategories() {
      try {
        const data = await fetchCategories(controller.signal);

        if (!controller.signal.aborted) {
          setCategories(data);
          setStatus("success");
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to load categories"
          );

          setStatus("error");
        }
      }
    }

    loadCategories();

    return () => controller.abort();
  }, [retryCount]);

  function retry() {
    setRetryCount(previous => previous + 1);
  }

  return {
    categories,
    status,
    error,
    retry
  };
}
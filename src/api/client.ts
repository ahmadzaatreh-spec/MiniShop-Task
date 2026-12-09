const BASE_URL = "https://dummyjson.com";

export async function request<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    signal
  });

  if (!response.ok) {
    throw new Error(
      `Request failed: ${response.status}`
    );
  }

  return response.json() as Promise<T>;
}
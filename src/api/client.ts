const BASE_URL = "https://dummyjson.com";

async function handleResponse<T>(
  response: Response
): Promise<T> {
  if (!response.ok) {
    throw new Error(
      `Request failed with status: ${response.status}`
    );
  }

  return response.json() as Promise<T>;
}

export async function request<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(
    `${BASE_URL}${endpoint}`,
    { signal }
  );

  return handleResponse<T>(response);
}
const BASE_URL = "https://localhost:7001/api"; // ← your .NET API URL

export async function request<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    credentials: "include",
    signal,
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error(`Server error ${res.status}`);
  return res.json() as Promise<T>;
}
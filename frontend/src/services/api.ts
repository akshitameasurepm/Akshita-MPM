const BASE_URL = "https://localhost:5199/api"; // ← your .NET API URL

export async function request<T>(
  endpoint: string,
  signal?: AbortSignal,
  body?: object 
): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
     method: body ? "POST" : "GET",
    credentials: "include",
    signal,
    headers: { "Content-Type": "application/json" },
     body: body ? JSON.stringify(body) : undefined
  });

  if (!res.ok) throw new Error(`Server error ${res.status}`);
  return res.json() as Promise<T>;
}
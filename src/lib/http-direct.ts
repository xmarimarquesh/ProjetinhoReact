export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE;
  if (!base) throw new Error("NEXT_PUBLIC_API_BASE não definido (chamada direta). Use BFF ou configure .env.local");
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    // cache: "no-store", // uncomment if fully dynamic
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  // Calls Next's route handler proxy at /api/*
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}

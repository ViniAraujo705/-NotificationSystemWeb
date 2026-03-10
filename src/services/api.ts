// ─── HTTP Client base ───────────────────────────────────────────
// Usa VITE_API_URL como base. Se não configurada, os services
// devolvem dados mock automaticamente.

const BASE_URL = import.meta.env.VITE_API_URL as string | undefined;

export function isApiConfigured(): boolean {
  return !!BASE_URL;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`API Error ${response.status}: ${body || response.statusText}`);
  }
  return response.json() as Promise<T>;
}

function buildUrl(path: string): string {
  const base = (BASE_URL ?? "").replace(/\/+$/, "");
  return `${base}${path}`;
}

function defaultHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

// ─── Public helpers ─────────────────────────────────────────────

export async function get<T>(path: string): Promise<T> {
  const res = await fetch(buildUrl(path), {
    method: "GET",
    headers: defaultHeaders(),
  });
  return handleResponse<T>(res);
}

export async function post<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(buildUrl(path), {
    method: "POST",
    headers: defaultHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  });
  return handleResponse<T>(res);
}

export async function put<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(buildUrl(path), {
    method: "PUT",
    headers: defaultHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  });
  return handleResponse<T>(res);
}

export async function del<T>(path: string): Promise<T> {
  const res = await fetch(buildUrl(path), {
    method: "DELETE",
    headers: defaultHeaders(),
  });
  return handleResponse<T>(res);
}

// Backend connection config. The Python FastAPI agent runs locally on each
// user's machine (default http://localhost:8000). Override with
// NEXT_PUBLIC_BACKEND_URL at build time if needed.

export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "") || "http://localhost:8000";

export function wsUrl(path: string): string {
  const base = BACKEND_URL.replace(/^http/, "ws");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function apiUrl(path: string): string {
  return `${BACKEND_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

// Typed client for the FlowWiseAI Python backend (FastAPI on :8000).
// All calls run from the user's own machine against their local backend.

import { apiUrl } from "./backend";

export type Provider = "ollama" | "grok" | "openai";

export interface CreateTaskBody {
  goal: string;
  model: string;
  max_steps?: number;
  context?: string;
  type?: string;
}

export interface TaskResponse {
  id: string;
  status: string;
  goal: string;
  model: string;
  result?: string | null;
  error?: string | null;
  steps_taken: number;
  max_steps: number;
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(apiUrl(path), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`;
    try {
      const data = await res.json();
      detail = data?.detail || data?.message || detail;
    } catch {
      /* ignore */
    }
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(apiUrl(path));
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

// --- Health / models ---

export interface OllamaHealth {
  status: string;
  ollama_url: string;
  available: boolean;
  models: string[];
}

export const api = {
  health: () => getJson<{ status: string; app: string; version: string }>("/health"),

  ollamaHealth: () => getJson<OllamaHealth>("/health/ollama"),

  systemInfo: () =>
    getJson<{ specs: Record<string, unknown>; models: { name: string; score?: number }[]; recommended: string | null }>(
      "/health/system",
    ),

  xaiModels: (api_key: string) =>
    postJson<{ models: string[]; error?: string }>("/agent/xai/models", { api_key }),

  openaiModels: (api_key: string) =>
    postJson<{ models: string[]; error?: string }>("/agent/openai/models", { api_key }),

  // --- Task lifecycle ---

  createTask: (body: CreateTaskBody) =>
    postJson<TaskResponse>("/tasks", { type: "general", max_steps: 12, ...body }),

  runAgent: (task_id: string, api_key?: string | null) =>
    postJson<TaskResponse>("/agent/run", { task_id, api_key: api_key || null }),

  stopAgent: (task_id: string) =>
    postJson<TaskResponse>(`/agent/stop/${task_id}`, {}),

  approve: (task_id: string, approved: boolean, note?: string) =>
    postJson<TaskResponse>(`/tasks/${task_id}/approve`, { approved, note: note || null }),

  submitOtp: (task_id: string, code: string) =>
    postJson<{ ok: boolean; error: string | null }>(`/agent/otp/${task_id}`, { code }),

  otpState: (task_id: string) =>
    getJson<{ waiting: boolean; reason: string | null }>(`/agent/otp/${task_id}`),

  screenshot: (task_id: string) =>
    getJson<{ screenshot: string | null }>(`/agent/screenshot/${task_id}`),

  getTask: (task_id: string) => getJson<TaskResponse>(`/tasks/${task_id}`),
};

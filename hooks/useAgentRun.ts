"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import { wsUrl } from "@/lib/backend";

export type LineType =
  | "command"
  | "thought"
  | "goal"
  | "action"
  | "observation"
  | "approval"
  | "error"
  | "system";

export interface Line {
  id: number;
  type: LineType;
  text: string;
}

export type RunStatus =
  | "idle"
  | "creating"
  | "planning"
  | "running"
  | "waiting_otp"
  | "waiting_approval"
  | "completed"
  | "failed"
  | "cancelled";

export interface LaunchOptions {
  goal: string;
  model: string;
  apiKey?: string | null;
  maxSteps?: number;
}

interface ApprovalState {
  waiting: boolean;
  action?: string;
  reason?: string;
}

let lineSeq = 0;

export function useAgentRun() {
  const [status, setStatus] = useState<RunStatus>("idle");
  const [lines, setLines] = useState<Line[]>([]);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [otp, setOtp] = useState<{ waiting: boolean; reason?: string }>({ waiting: false });
  const [approval, setApproval] = useState<ApprovalState>({ waiting: false });

  const wsRef = useRef<WebSocket | null>(null);
  const pingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastApproval = useRef<{ action?: string; reason?: string }>({});

  const push = useCallback((type: LineType, text: string) => {
    if (!text) return;
    setLines((prev) => [...prev, { id: lineSeq++, type, text }]);
  }, []);

  const cleanup = useCallback(() => {
    if (pingRef.current) clearInterval(pingRef.current);
    pingRef.current = null;
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        /* ignore */
      }
    }
    wsRef.current = null;
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const handleEvent = useCallback(
    (msg: { type: string; data?: Record<string, unknown> }) => {
      const data = msg.data || {};
      switch (msg.type) {
        case "connected":
          break;
        case "status_update": {
          const s = String(data.status || "");
          if (s === "waiting_approval") {
            setStatus("waiting_approval");
            setApproval({ waiting: true, ...lastApproval.current });
          } else if (s === "waiting_otp") {
            setStatus("waiting_otp");
          } else if (["planning", "running", "completed", "failed", "cancelled"].includes(s)) {
            setStatus(s as RunStatus);
          }
          break;
        }
        case "log": {
          const action = String(data.action || "");
          if (data.thought) push("thought", String(data.thought));
          if (data.next_goal) push("goal", String(data.next_goal));
          if (action) {
            const input = data.action_input
              ? ` ${typeof data.action_input === "string" ? data.action_input : JSON.stringify(data.action_input)}`
              : "";
            push("action", `${action}${input}`);
          }
          if (action === "ask_approval") {
            const ai = (data.action_input || {}) as Record<string, unknown>;
            lastApproval.current = {
              action: String(ai.action || data.next_goal || "a sensitive action"),
              reason: ai.reason ? String(ai.reason) : undefined,
            };
            setApproval({ waiting: true, ...lastApproval.current });
            setStatus("waiting_approval");
          }
          break;
        }
        case "otp_required":
          setOtp({ waiting: true, reason: data.reason ? String(data.reason) : undefined });
          push("approval", `OTP required: ${String(data.reason || "enter the verification code")}`);
          break;
        case "otp_submitted":
          setOtp({ waiting: false });
          push("system", "OTP submitted, resuming…");
          break;
        case "step_errors": {
          const errs = (data.errors as string[]) || [];
          errs.forEach((e) => push("error", e));
          break;
        }
        case "error_detail":
          push("error", JSON.stringify(data));
          break;
        case "completed":
          setResult(data.result ? String(data.result) : "Task completed.");
          push("observation", `✓ ${String(data.result || "Task completed.")}`);
          setStatus("completed");
          cleanup();
          break;
        case "failed":
          setError(data.reason ? String(data.reason) : "Task failed.");
          push("error", `✗ ${String(data.reason || "Task failed.")}`);
          setStatus("failed");
          cleanup();
          break;
        default:
          break;
      }
    },
    [push, cleanup],
  );

  const launch = useCallback(
    async (opts: LaunchOptions) => {
      // reset
      cleanup();
      setLines([]);
      setResult(null);
      setError(null);
      setOtp({ waiting: false });
      setApproval({ waiting: false });
      lastApproval.current = {};
      setStatus("creating");
      push("command", opts.goal);

      let id: string;
      try {
        const task = await api.createTask({
          goal: opts.goal,
          model: opts.model,
          max_steps: opts.maxSteps ?? 12,
        });
        id = task.id;
        setTaskId(id);
      } catch (e) {
        setError(`Could not create task: ${(e as Error).message}`);
        push("error", `Could not create task: ${(e as Error).message}`);
        setStatus("failed");
        return;
      }

      // Open the WS first so we don't miss early events, then start the run.
      const ws = new WebSocket(wsUrl(`/ws/tasks/${id}`));
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus("planning");
        api.runAgent(id, opts.apiKey).catch((e) => {
          setError(`Could not start agent: ${(e as Error).message}`);
          push("error", `Could not start agent: ${(e as Error).message}`);
          setStatus("failed");
        });
        pingRef.current = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "ping" }));
        }, 20000);
      };

      ws.onmessage = (evt) => {
        try {
          handleEvent(JSON.parse(evt.data));
        } catch {
          /* ignore malformed frames */
        }
      };

      ws.onerror = () => {
        push("error", "Lost connection to the backend. Is it running on :8000?");
      };
    },
    [cleanup, push, handleEvent],
  );

  const approve = useCallback(
    async (approved: boolean) => {
      if (!taskId) return;
      setApproval({ waiting: false });
      push("system", approved ? "Approved — continuing." : "Rejected — stopping the action.");
      try {
        await api.approve(taskId, approved);
      } catch (e) {
        push("error", `Approval failed: ${(e as Error).message}`);
      }
    },
    [taskId, push],
  );

  const submitOtp = useCallback(
    async (code: string) => {
      if (!taskId) return;
      try {
        const r = await api.submitOtp(taskId, code);
        if (!r.ok) push("error", r.error || "OTP not accepted.");
        else setOtp({ waiting: false });
      } catch (e) {
        push("error", `OTP submit failed: ${(e as Error).message}`);
      }
    },
    [taskId, push],
  );

  const stop = useCallback(async () => {
    if (!taskId) return;
    try {
      await api.stopAgent(taskId);
    } catch {
      /* ignore */
    }
    setStatus("cancelled");
    push("system", "Stopped.");
    cleanup();
  }, [taskId, push, cleanup]);

  const isRunning = ["creating", "planning", "running", "waiting_otp", "waiting_approval"].includes(
    status,
  );

  return {
    status,
    isRunning,
    lines,
    taskId,
    result,
    error,
    otp,
    approval,
    launch,
    approve,
    submitOtp,
    stop,
  };
}

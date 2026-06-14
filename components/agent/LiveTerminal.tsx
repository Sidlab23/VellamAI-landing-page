"use client";

import { useEffect, useRef } from "react";
import type { Line, LineType, RunStatus } from "@/hooks/useAgentRun";

const labelFor: Partial<Record<LineType, string>> = {
  thought: "Thought:",
  goal: "Next:",
  action: "Action:",
  observation: "Observation:",
};

function lineClasses(type: LineType): { label: string; body: string } {
  switch (type) {
    case "action":
      return { label: "text-primary font-semibold", body: "text-text-secondary" };
    case "thought":
      return { label: "text-text-muted", body: "text-text-tertiary" };
    case "goal":
      return { label: "text-text-muted", body: "text-text-tertiary" };
    case "observation":
      return { label: "text-text-muted", body: "text-text-secondary" };
    case "error":
      return { label: "", body: "text-primary-hover" };
    case "system":
      return { label: "", body: "text-text-muted" };
    default:
      return { label: "", body: "text-text-secondary" };
  }
}

interface LiveTerminalProps {
  lines: Line[];
  status: RunStatus;
  isRunning: boolean;
}

export function LiveTerminal({ lines, status, isRunning }: LiveTerminalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-md border border-border bg-[#161311] shadow-soft">
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-primary" />
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="h-3 w-3 rounded-full bg-text-muted" />
          <span className="ml-3 font-mono text-xs text-text-muted">flowwise — agent session</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${isRunning ? "bg-primary animate-pulseDot" : "bg-text-muted"}`}
          />
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-text">
            {status === "idle" ? "ready" : status.replace("_", " ")}
          </span>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed"
      >
        {lines.length === 0 && (
          <p className="text-text-muted">
            Waiting for a goal… type one below and hit <span className="text-accent-text">Launch agent</span>.
          </p>
        )}

        {lines.map((line) => {
          if (line.type === "command") {
            return (
              <div key={line.id} className="mb-3">
                <span className="text-primary">$</span>{" "}
                <span className="text-white">{line.text}</span>
              </div>
            );
          }
          if (line.type === "approval") {
            return (
              <div key={line.id} className="mb-2 mt-2">
                <span className="inline-flex items-start gap-2 rounded-md border border-accent bg-surface px-3 py-2 text-accent-text">
                  <span aria-hidden="true">⚠</span>
                  <span>{line.text}</span>
                </span>
              </div>
            );
          }
          const c = lineClasses(line.type);
          return (
            <div key={line.id} className="mb-1.5">
              {labelFor[line.type] && <span className={c.label}>{labelFor[line.type]} </span>}
              <span className={c.body}>{line.text}</span>
            </div>
          );
        })}

        {isRunning && (
          <span className="inline-block h-4 w-2 translate-y-0.5 bg-text-tertiary animate-blink" />
        )}
      </div>
    </div>
  );
}

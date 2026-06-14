"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type State = "checking" | "online" | "offline";

export function BackendStatus() {
  const [state, setState] = useState<State>("checking");

  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        await api.health();
        if (active) setState("online");
      } catch {
        if (active) setState("offline");
      }
    };
    check();
    const t = setInterval(check, 5000);
    return () => {
      active = false;
      clearInterval(t);
    };
  }, []);

  const config = {
    checking: { dot: "bg-text-muted", text: "Checking backend…", cls: "text-text-muted" },
    online: { dot: "bg-primary", text: "Backend online", cls: "text-text-tertiary" },
    offline: { dot: "bg-primary-hover", text: "Backend offline (:8000)", cls: "text-primary-hover" },
  }[state];

  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-xs">
      <span className={`h-2 w-2 rounded-full ${config.dot} ${state === "checking" ? "animate-pulseDot" : ""}`} />
      <span className={config.cls}>{config.text}</span>
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface ScreenshotPanelProps {
  taskId: string | null;
  active: boolean;
}

export function ScreenshotPanel({ taskId, active }: ScreenshotPanelProps) {
  const [shot, setShot] = useState<string | null>(null);

  useEffect(() => {
    if (!taskId || !active) return;
    let live = true;
    const poll = async () => {
      try {
        const r = await api.screenshot(taskId);
        if (live && r.screenshot) setShot(r.screenshot);
      } catch {
        /* ignore */
      }
    };
    poll();
    const t = setInterval(poll, 1500);
    return () => {
      live = false;
      clearInterval(t);
    };
  }, [taskId, active]);

  if (!shot) return null;

  return (
    <div className="overflow-hidden rounded-md border border-border bg-surface shadow-soft">
      <div className="border-b border-border px-4 py-2 font-mono text-xs text-text-muted">
        live browser
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shot.startsWith("data:") ? shot : `data:image/png;base64,${shot}`}
        alt="Live browser view"
        className="block w-full"
      />
    </div>
  );
}

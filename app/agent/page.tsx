"use client";

import { useState } from "react";
import Link from "next/link";
import { useAgentRun } from "@/hooks/useAgentRun";
import { ModelPicker, type ModelSelection } from "@/components/agent/ModelPicker";
import { LiveTerminal } from "@/components/agent/LiveTerminal";
import { ApprovalBar } from "@/components/agent/ApprovalBar";
import { OtpPrompt } from "@/components/agent/OtpPrompt";
import { BackendStatus } from "@/components/agent/BackendStatus";
import { ScreenshotPanel } from "@/components/agent/ScreenshotPanel";

const EXAMPLES = [
  "Find the cheapest 1TB NVMe SSD and add it to a cart",
  "Compare the price of the iPhone 16 across 3 retailers",
  "Find the top 5 AI papers on arXiv this week and summarize them",
];

export default function AgentPage() {
  const run = useAgentRun();
  const [goal, setGoal] = useState("");
  const [maxSteps, setMaxSteps] = useState(12);
  const [model, setModel] = useState<ModelSelection>({
    provider: "ollama",
    model: "",
    apiKey: "",
  });

  const canLaunch =
    goal.trim().length >= 5 &&
    !!model.model &&
    (model.provider === "ollama" || model.apiKey.trim().length > 0) &&
    !run.isRunning;

  const onLaunch = () => {
    if (!canLaunch) return;
    run.launch({
      goal: goal.trim(),
      model: model.model,
      apiKey: model.provider === "ollama" ? null : model.apiKey,
      maxSteps,
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-border px-5 py-3 sm:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight text-text-primary">
          Flow<span className="text-primary">Wise</span>AI
        </Link>
        <div className="flex items-center gap-3">
          <BackendStatus />
          <Link
            href="/"
            className="text-sm text-text-tertiary transition-colors hover:text-text-primary"
          >
            ← Back
          </Link>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[360px_1fr]">
        {/* Controls */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="goal" className="text-sm font-medium text-text-secondary">
              What should the agent do?
            </label>
            <textarea
              id="goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              disabled={run.isRunning}
              rows={4}
              placeholder="Describe your goal in plain English…"
              className="w-full resize-none rounded-md border border-border bg-elevated px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none disabled:opacity-60"
            />
            <div className="flex flex-wrap gap-1.5">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  disabled={run.isRunning}
                  onClick={() => setGoal(ex)}
                  className="rounded-md border border-border bg-surface px-2 py-1 text-left text-[11px] text-text-muted transition-colors hover:text-text-secondary disabled:opacity-50"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-text-secondary">Model</span>
            <ModelPicker value={model} onChange={setModel} disabled={run.isRunning} />
          </div>

          <div className="flex items-center justify-between gap-3">
            <label htmlFor="maxsteps" className="text-sm text-text-tertiary">
              Max steps
            </label>
            <input
              id="maxsteps"
              type="number"
              min={1}
              max={50}
              value={maxSteps}
              disabled={run.isRunning}
              onChange={(e) => setMaxSteps(Math.max(1, Math.min(50, Number(e.target.value) || 12)))}
              className="w-20 rounded-md border border-border bg-elevated px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none disabled:opacity-60"
            />
          </div>

          {run.isRunning ? (
            <button
              type="button"
              onClick={run.stop}
              className="rounded-md border border-border bg-transparent px-5 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-elevated"
            >
              Stop agent
            </button>
          ) : (
            <button
              type="button"
              onClick={onLaunch}
              disabled={!canLaunch}
              className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              Launch agent
            </button>
          )}

          {run.error && (
            <p className="rounded-md border border-border bg-surface px-3 py-2 text-xs text-primary-hover">
              {run.error}
            </p>
          )}
        </div>

        {/* Live view */}
        <div className="flex min-h-[420px] flex-col gap-4 lg:h-[calc(100vh-7rem)]">
          {run.approval.waiting && (
            <ApprovalBar
              action={run.approval.action}
              reason={run.approval.reason}
              onApprove={() => run.approve(true)}
              onReject={() => run.approve(false)}
            />
          )}
          {run.otp.waiting && <OtpPrompt reason={run.otp.reason} onSubmit={run.submitOtp} />}

          <div className="min-h-0 flex-1">
            <LiveTerminal lines={run.lines} status={run.status} isRunning={run.isRunning} />
          </div>

          <ScreenshotPanel taskId={run.taskId} active={run.isRunning} />
        </div>
      </main>
    </div>
  );
}

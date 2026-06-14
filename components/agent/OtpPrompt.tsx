"use client";

import { useState } from "react";

interface OtpPromptProps {
  reason?: string;
  onSubmit: (code: string) => void;
}

export function OtpPrompt({ reason, onSubmit }: OtpPromptProps) {
  const [code, setCode] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      onSubmit(code.trim());
      setCode("");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-3 rounded-md border border-accent bg-surface p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-2 text-sm">
        <span aria-hidden="true" className="text-accent-text">
          🔑
        </span>
        <div>
          <p className="font-medium text-accent-text">Verification code needed</p>
          <p className="text-text-tertiary">{reason || "A site requested a one-time code."}</p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Enter code"
          className="w-32 rounded-md border border-border bg-elevated px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Submit
        </button>
      </div>
    </form>
  );
}

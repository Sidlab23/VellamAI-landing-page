"use client";

interface ApprovalBarProps {
  action?: string;
  reason?: string;
  onApprove: () => void;
  onReject: () => void;
}

export function ApprovalBar({ action, reason, onApprove, onReject }: ApprovalBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-md border border-accent bg-surface p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-2 text-sm">
        <span aria-hidden="true" className="text-accent-text">
          ⚠
        </span>
        <div>
          <p className="font-medium text-accent-text">Approval required</p>
          <p className="text-text-tertiary">
            {action || "The agent wants to perform a sensitive action."}
            {reason ? ` — ${reason}` : ""}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={onApprove}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Approve
        </button>
        <button
          type="button"
          onClick={onReject}
          className="rounded-md border border-border bg-transparent px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-elevated"
        >
          Deny
        </button>
      </div>
    </div>
  );
}

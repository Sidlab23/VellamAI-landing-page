import type { ReactNode } from "react";

// The elaborate white-inset glass rim only reads on a dark surface, so it's
// applied dark-only. In light mode the panel uses a clean frosted card look.
// (Kept as a literal starting with `dark:shadow-[` so Tailwind's JIT detects it.)
const GLASS_RIM_DARK =
  "dark:shadow-[0_0_8px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)]";

/**
 * Liquid-glass panel. Uses a cheap, GPU-accelerated `backdrop-blur` for the
 * frost (smooth while scrolling) plus the glass rim in dark mode. Light mode
 * is a clean frosted card.
 */
export function GlassPanel({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-md border border-black/10 bg-black/[0.04] shadow-soft backdrop-blur-md transition-colors hover:border-black/20 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20 ${GLASS_RIM_DARK} ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

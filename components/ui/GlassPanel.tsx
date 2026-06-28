"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

// Peak tilt, in degrees, as the cursor reaches a card edge. Kept small so the
// effect reads as depth, not a gimmick.
const MAX_TILT = 6;

// The elaborate white-inset glass rim only reads on a dark surface, so it's
// applied dark-only. In light mode the panel uses a clean frosted card look.
// (Kept as a literal starting with `dark:shadow-[` so Tailwind's JIT detects it.)
const GLASS_RIM_DARK =
  "dark:shadow-[0_0_8px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)]";

/**
 * Liquid-glass panel. Uses a cheap, GPU-accelerated `backdrop-blur` for the
 * frost (smooth while scrolling) plus the glass rim in dark mode. Light mode
 * is a clean frosted card.
 *
 * Interactive touches (all hover-driven, all neutralised by the global
 * `prefers-reduced-motion` transition reset):
 *  - the card lifts on hover,
 *  - a red spotlight tracks the cursor across its surface,
 *  - a red gradient ring lights up the card edge and blooms a soft glow.
 *
 * The frosted card keeps `overflow-hidden` (to clip the spotlight + blur), so
 * the outward glow lives on a non-clipping outer wrapper around it.
 */
export function GlassPanel({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
    if (reduceMotion) return;
    // Cursor position as -0.5..0.5 from the card centre, mapped to a slight tilt.
    const ry = (x / rect.width - 0.5) * 2 * MAX_TILT;
    const rx = -(y / rect.height - 0.5) * 2 * MAX_TILT;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: "900px" }}
      className={`group relative z-0 rounded-md transition-transform duration-300 ease-out hover:z-10 hover:-translate-y-1 ${className}`}
    >
      {/* frosted card (clips the spotlight + backdrop blur). Tilts toward the
          cursor via the --rx/--ry vars set on the parent (they inherit down). */}
      <div
        style={{ transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))" }}
        className={`relative h-full overflow-hidden rounded-md border border-black/10 bg-black/[0.04] shadow-soft backdrop-blur-md transition-[transform,border-color,background-color] duration-300 ease-out group-hover:border-black/20 dark:border-white/10 dark:bg-white/[0.03] dark:group-hover:border-white/20 ${GLASS_RIM_DARK}`}
      >
        {/* cursor-following spotlight — fades in on hover, follows the pointer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(260px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(239,68,68,0.22), transparent 72%)",
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>

      {/* red gradient border-glow ring — lights up the edge + blooms on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-md opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          padding: "1.5px",
          background: "linear-gradient(135deg, #f87171, #b91c1c 45%, #ef4444)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          boxShadow:
            "0 0 26px 2px rgba(239,68,68,0.5), 0 0 10px rgba(248,113,113,0.55)",
        }}
      />
    </div>
  );
}

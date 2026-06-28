"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { security } from "@/lib/content";
import { Icon } from "./ui/Icon";
import { FallingPattern } from "./ui/FallingPattern";

// --- Tweakable palette (mirrors AgentWorkflow's NEON/MAG constant block) ---
const ACCENT = "#ef4444"; // active spoke / glow (site primary-hover)
const ACCENT_DEEP = "#b91c1c";
const IDLE = "rgba(255,255,255,0.14)"; // dim idle spokes
const BOARD = "#0b0810"; // dark chip background

// Diagram geometry in a 600x600 SVG space.
const C = 300; // centre
const R = 205; // orbit radius for the 6 nodes

// Polar position of node i: start at the top (-90°), step 60° clockwise.
function nodePos(i: number, count: number) {
  const angle = (-90 + (360 / count) * i) * (Math.PI / 180);
  const x = C + R * Math.cos(angle);
  const y = C + R * Math.sin(angle);
  return { x, y, leftPct: (x / 600) * 100, topPct: (y / 600) * 100 };
}

export function SecurityVault({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const idx = useRef(0);

  // Auto-advance through the layers; pause on hover or for reduced motion.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const t = setInterval(() => {
      idx.current = (idx.current + 1) % security.length;
      setActive(idx.current);
    }, 2600);
    return () => clearInterval(t);
  }, [paused, reduceMotion]);

  const pick = (i: number) => {
    idx.current = i;
    setActive(i);
  };

  const sel = security[active];

  return (
    <div
      className={`flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* LEFT — info readout, crossfades as the active layer changes */}
      <div className="w-full lg:w-[300px] lg:shrink-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 flex items-center gap-2.5 font-mono text-xs tracking-wider">
              <span className="font-bold text-primary-hover">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span
                className="h-px w-6"
                style={{ background: `linear-gradient(90deg, ${ACCENT_DEEP}, ${ACCENT})` }}
              />
              <span className="font-semibold text-text-muted">
                {String(security.length).padStart(2, "0")}
              </span>
            </div>
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary-hover">
              <Icon name={sel.icon} className="h-6 w-6" />
            </span>
            <h3 className="mb-4 text-2xl font-bold leading-tight tracking-tight text-text-primary">
              {sel.title}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {sel.points.map((point, j) => (
                <li
                  key={j}
                  className="flex gap-2.5 text-sm leading-relaxed text-text-tertiary"
                >
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary-hover" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* RIGHT — the radial diagram */}
      <div
        className="relative mx-auto aspect-square w-full max-w-[520px] flex-1 overflow-hidden rounded-2xl border border-white/10"
        style={{ background: BOARD, boxShadow: "0 10px 40px rgba(0,0,0,0.55)" }}
      >
        <div className="absolute inset-0 opacity-70">
          <FallingPattern color="#7f1d1d" backgroundColor={BOARD} />
        </div>

        {/* spokes + glows (SVG) */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 600 600"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="sv-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor={ACCENT} floodOpacity="0.85" />
            </filter>
            <radialGradient id="sv-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={ACCENT} stopOpacity="0.35" />
              <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* faint concentric guide ring */}
          <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {/* central vault glow */}
          <circle cx={C} cy={C} r={120} fill="url(#sv-core)" />

          {security.map((_, i) => {
            const { x, y } = nodePos(i, security.length);
            const on = i === active;
            const d = `M ${C} ${C} L ${x} ${y}`;
            return (
              <g key={i} filter={on ? "url(#sv-glow)" : undefined}>
                <path
                  d={d}
                  fill="none"
                  stroke={on ? ACCENT : IDLE}
                  strokeWidth={on ? 2.4 : 1.2}
                  strokeLinecap="round"
                />
                {/* energy travelling outward along the active spoke */}
                {on && !reduceMotion && (
                  <circle r="3.5" fill="#fff">
                    <animateMotion dur="1.2s" repeatCount="indefinite" calcMode="linear" path={d} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* central VAULT chip */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <div
            className="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-2xl border text-white"
            style={{
              borderColor: ACCENT,
              background: "linear-gradient(160deg, #2a0c0e, #140709)",
              boxShadow: `0 0 30px ${ACCENT}55, inset 0 0 14px rgba(239,68,68,0.18)`,
            }}
          >
            <Icon name="lock" className="h-7 w-7 text-primary-hover" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.25em] text-text-muted">
              VAULT
            </span>
          </div>
        </div>

        {/* orbiting node chips */}
        {security.map((group, i) => {
          const { leftPct, topPct } = nodePos(i, security.length);
          const on = i === active;
          return (
            <button
              key={group.title}
              type="button"
              aria-label={group.title}
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
              className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border transition-all duration-300 focus-visible:outline-none"
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                width: on ? 68 : 58,
                height: on ? 68 : 58,
                borderColor: on ? ACCENT : "rgba(255,255,255,0.16)",
                background: on
                  ? "linear-gradient(160deg, #2a0c0e, #140709)"
                  : "rgba(255,255,255,0.04)",
                boxShadow: on ? `0 0 24px ${ACCENT}66` : "none",
              }}
            >
              <Icon
                name={group.icon}
                className={`h-6 w-6 transition-colors duration-300 ${
                  on ? "text-primary-hover" : "text-text-muted group-hover:text-text-secondary"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

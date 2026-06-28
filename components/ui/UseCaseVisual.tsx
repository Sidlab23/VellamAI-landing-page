"use client";

import { useReducedMotion } from "framer-motion";
import type { IconName } from "@/lib/content";

const ACCENT = "#ef4444";

/**
 * A small, looping SVG illustration for each use case. Animation is SMIL
 * (gated off for reduced-motion users). Elements drawn with `currentColor`
 * tint to crimson when the surrounding card is hovered (the card sets the
 * Tailwind `group`), so the whole panel reacts on hover.
 */
export function UseCaseVisual({ icon }: { icon: IconName }) {
  const reduceMotion = useReducedMotion();
  const r = !!reduceMotion;

  return (
    <div className="relative h-28 w-full">
      <svg
        viewBox="0 0 220 120"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full text-text-muted transition-colors duration-300 group-hover:text-text-secondary"
        fill="none"
      >
        {icon === "search" && <Research r={r} />}
        {icon === "tag" && <PriceCompare r={r} />}
        {icon === "form" && <FormFill r={r} />}
        {icon === "database" && <Extract r={r} />}
      </svg>
    </div>
  );
}

/* 1 — Web research: a magnifier scans document lines. */
function Research({ r }: { r: boolean }) {
  return (
    <>
      <rect x="34" y="22" width="118" height="76" rx="9" stroke="currentColor" strokeWidth="2" opacity="0.4" />
      {[38, 54, 70, 86].map((y, i) => (
        <rect key={y} x="48" y={y} width={i % 2 ? 64 : 92} height="6" rx="3" fill="currentColor" opacity="0.45">
          {!r && (
            <animate
              attributeName="opacity"
              values="0.45;0.9;0.45"
              dur="2.6s"
              begin={`${i * 0.25}s`}
              repeatCount="indefinite"
            />
          )}
        </rect>
      ))}
      <g stroke={ACCENT} strokeWidth="3.5" strokeLinecap="round" transform="translate(150,70)">
        <circle r="16" />
        <line x1="12" y1="12" x2="24" y2="24" />
        {!r && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values="64,44; 150,90; 100,40; 64,44"
            keyTimes="0;0.4;0.75;1"
            dur="4s"
            calcMode="spline"
            keySplines="0.4 0 0.2 1; 0.4 0 0.2 1; 0.4 0 0.2 1"
            repeatCount="indefinite"
          />
        )}
      </g>
    </>
  );
}

/* 2 — Price comparison: bars grow; the cheapest is flagged. */
function PriceCompare({ r }: { r: boolean }) {
  const bars = [
    { x: 36, h: 50, best: false },
    { x: 80, h: 74, best: false },
    { x: 124, h: 34, best: true },
    { x: 168, h: 60, best: false },
  ];
  const base = 100;
  return (
    <>
      <line x1="28" y1={base} x2="200" y2={base} stroke="currentColor" strokeWidth="2" opacity="0.4" />
      {bars.map((b, i) => (
        <g key={b.x}>
          <rect
            x={b.x}
            y={base - b.h}
            width="26"
            height={b.h}
            rx="4"
            fill={b.best ? ACCENT : "currentColor"}
            opacity={b.best ? 1 : 0.45}
          >
            {!r && (
              <>
                <animate
                  attributeName="height"
                  values={`0;${b.h};${b.h};0`}
                  keyTimes="0;0.35;0.85;1"
                  dur="3s"
                  begin={`${i * 0.15}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y"
                  values={`${base};${base - b.h};${base - b.h};${base}`}
                  keyTimes="0;0.35;0.85;1"
                  dur="3s"
                  begin={`${i * 0.15}s`}
                  repeatCount="indefinite"
                />
              </>
            )}
          </rect>
          {b.best && (
            <path d={`M ${b.x + 13} ${base - b.h - 16} l 7 9 l -14 0 z`} fill={ACCENT}>
              {!r && (
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0,0; 0,-5; 0,0"
                  dur="1.4s"
                  repeatCount="indefinite"
                />
              )}
            </path>
          )}
        </g>
      ))}
    </>
  );
}

/* 3 — Automated form-filling: fields fill, checks draw, then it pauses. */
function FormFill({ r }: { r: boolean }) {
  const rows = [30, 56, 82];
  return (
    <>
      <rect x="30" y="16" width="120" height="88" rx="9" stroke="currentColor" strokeWidth="2" opacity="0.4" />
      {rows.map((y, i) => (
        <g key={y}>
          <rect x="42" y={y} width="78" height="9" rx="4.5" fill="currentColor" opacity="0.18" />
          <rect x="42" y={y} width="78" height="9" rx="4.5" fill={ACCENT} opacity="0.85">
            {!r ? (
              <animate
                attributeName="width"
                values="0;0;78;78;78"
                keyTimes="0;0.1;0.45;0.85;1"
                dur="3.4s"
                begin={`${i * 0.5}s`}
                repeatCount="indefinite"
              />
            ) : null}
          </rect>
          <path
            d={`M 128 ${y + 4} l 4 5 l 8 -10`}
            stroke={ACCENT}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="22"
            strokeDashoffset={r ? 0 : 22}
          >
            {!r && (
              <animate
                attributeName="stroke-dashoffset"
                values="22;22;0;0;22"
                keyTimes="0;0.35;0.55;0.9;1"
                dur="3.4s"
                begin={`${i * 0.5}s`}
                repeatCount="indefinite"
              />
            )}
          </path>
        </g>
      ))}
      {/* pause-before-submit badge */}
      <g transform="translate(178,60)">
        <circle r="16" stroke={ACCENT} strokeWidth="2" opacity="0.8" />
        <rect x="-6" y="-7" width="4.5" height="14" rx="1.5" fill={ACCENT} />
        <rect x="1.5" y="-7" width="4.5" height="14" rx="1.5" fill={ACCENT} />
      </g>
    </>
  );
}

/* 4 — Structured data extraction: messy cells fly into a tidy grid. */
function Extract({ r }: { r: boolean }) {
  const cells = [
    { x: 120, y: 40, dx: -78, dy: -18 },
    { x: 154, y: 40, dx: -44, dy: 20 },
    { x: 188, y: 40, dx: -96, dy: 8 },
    { x: 120, y: 64, dx: -60, dy: -26 },
    { x: 154, y: 64, dx: -30, dy: 24 },
    { x: 188, y: 64, dx: -88, dy: -8 },
  ];
  return (
    <>
      {/* messy source page */}
      <rect x="20" y="30" width="48" height="60" rx="6" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      {[38, 50, 62, 74].map((y, i) => (
        <rect key={y} x="27" y={y} width={i % 2 ? 24 : 34} height="5" rx="2.5" fill="currentColor" opacity="0.3" />
      ))}
      {/* tidy grid the cells assemble into */}
      <rect x="112" y="32" width="98" height="56" rx="6" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      {cells.map((c, i) => (
        <rect
          key={i}
          x={c.x}
          y={c.y}
          width="26"
          height="16"
          rx="3"
          fill={ACCENT}
          opacity="0.85"
          transform={r ? "translate(0,0)" : `translate(${c.dx},${c.dy})`}
        >
          {!r && (
            <animateTransform
              attributeName="transform"
              type="translate"
              values={`${c.dx},${c.dy}; 0,0; 0,0; ${c.dx},${c.dy}`}
              keyTimes="0;0.4;0.8;1"
              dur="3.2s"
              begin={`${i * 0.12}s`}
              calcMode="spline"
              keySplines="0.4 0 0.2 1; 0 0 1 1; 0.4 0 0.2 1"
              repeatCount="indefinite"
            />
          )}
        </rect>
      ))}
    </>
  );
}

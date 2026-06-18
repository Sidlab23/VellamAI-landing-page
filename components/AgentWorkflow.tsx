"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FallingPattern } from "./ui/FallingPattern";

type NodeId =
  | "planner"
  | "web"
  | "guardrails"
  | "orchestrator"
  | "llm"
  | "model"
  | "memory"
  | "tools";

interface FlowNode {
  id: NodeId;
  n: string;
  cx: number;
  cy: number;
  label: string;
  tag: string;
  headline: string;
  desc: string;
  labelPos?: "above" | "below";
}

const AMBER = "#b45309";
const AMBER_HI = "#f59e0b";
const GOLD = "#fef3c7";
const BOARD = "#15110d";
// Multi-colour palette for the flowing pulses (one distinct colour per edge).
const PULSE_COLORS = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#06b6d4", "#3b82f6", "#a855f7"];
const HALF = 38; // regular node half-size
const DIE = 62; // die half-size

// 1140 x 600 coordinate space. Nodes sit on a grid → every trace is a straight
// horizontal/vertical run. Numbers (n) follow the actual loop order.
const NODES: FlowNode[] = [
  { id: "planner", n: "01", cx: 570, cy: 96, label: "Planner", tag: "CLARIFY", labelPos: "above",
    headline: "It asks before it assumes.",
    desc: "Sharp clarifying questions narrow the task up front, so the result is precise — not a generic answer." },
  { id: "orchestrator", n: "02", cx: 570, cy: 300, label: "Agent Loop", tag: "REASONING",
    headline: "It thinks before it acts.",
    desc: "A Thought → Action → Observation loop picks the next move from what it actually sees on the page." },
  { id: "llm", n: "03", cx: 822, cy: 300, label: "LLM Runtime", tag: "INFERENCE",
    headline: "Local or cloud — your call.",
    desc: "Runs on a local model through Ollama, or Grok (xAI) in the cloud. Swap providers anytime." },
  { id: "model", n: "04", cx: 1000, cy: 300, label: "Model", tag: "BRAINS",
    headline: "Grok, or your own llama.",
    desc: "The reasoning model behind every decision the agent makes, end to end." },
  { id: "guardrails", n: "05", cx: 250, cy: 300, label: "Guardrails", tag: "ENFORCEMENT",
    headline: "Nothing sensitive happens unchecked.",
    desc: "Purchases, logins, and OTP entry pause for your explicit approval before the agent ever proceeds." },
  { id: "tools", n: "06", cx: 570, cy: 510, label: "Browser & Tools", tag: "ACTION",
    headline: "Navigate, click, type, extract.",
    desc: "A real Chromium browser plus the tools the agent drives to actually get things done." },
  { id: "web", n: "07", cx: 822, cy: 510, label: "Web Pages", tag: "SOURCE",
    headline: "Real, live websites.",
    desc: "The agent reads actual pages — search results, listings, dashboards — not a stale, cached index." },
  { id: "memory", n: "08", cx: 318, cy: 510, label: "Memory / State", tag: "CONTEXT",
    headline: "It remembers the run.",
    desc: "The goal, every step taken, and what it has learned so far stay in working memory." },
];

type Dir = "up" | "down" | "left" | "right";
interface Edge {
  from: NodeId;
  to: NodeId;
  verb: string;
  d: string;
  pads: [number, number][];
  end: [number, number];
  dir: Dir;
  vx: number; // verb label position
  vy: number;
}

// Directional flow that matches the real agent loop:
// plan → reason → infer → approve → act → browse → recall.
const EDGES: Edge[] = [
  { from: "planner", to: "orchestrator", verb: "PLAN", d: "M 570 134 L 570 238",
    pads: [[570, 134], [570, 238]], end: [570, 238], dir: "down", vx: 570, vy: 186 },
  { from: "orchestrator", to: "llm", verb: "REASON", d: "M 632 300 L 784 300",
    pads: [[632, 300], [784, 300]], end: [784, 300], dir: "right", vx: 708, vy: 300 },
  { from: "llm", to: "model", verb: "INFER", d: "M 860 300 L 962 300",
    pads: [[860, 300], [962, 300]], end: [962, 300], dir: "right", vx: 911, vy: 300 },
  { from: "orchestrator", to: "guardrails", verb: "APPROVE", d: "M 508 300 L 288 300",
    pads: [[508, 300], [288, 300]], end: [288, 300], dir: "left", vx: 398, vy: 300 },
  { from: "orchestrator", to: "tools", verb: "ACT", d: "M 570 362 L 570 472",
    pads: [[570, 362], [570, 472]], end: [570, 472], dir: "down", vx: 570, vy: 417 },
  { from: "tools", to: "web", verb: "BROWSE", d: "M 608 510 L 784 510",
    pads: [[608, 510], [784, 510]], end: [784, 510], dir: "right", vx: 696, vy: 510 },
  { from: "memory", to: "orchestrator", verb: "RECALL", d: "M 318 472 L 318 346 Q 318 332 332 332 L 508 332",
    pads: [[318, 472], [508, 332]], end: [508, 332], dir: "right", vx: 318, vy: 402 },
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<NodeId, FlowNode>;

function iconPaths(name: NodeId) {
  switch (name) {
    case "planner": return <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>;
    case "web": return <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>;
    case "guardrails": return <><path d="M12 2l8 3v6c0 5-3.4 8.3-8 11-4.6-2.7-8-6-8-11V5z" /><path d="M9 12l2 2 4-4" /></>;
    case "orchestrator": return <><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 3v5h-5" /></>;
    case "llm": return <><rect x="3" y="4" width="18" height="7" rx="1.5" /><rect x="3" y="13" width="18" height="7" rx="1.5" /><path d="M7 7.5h.01M7 16.5h.01" /></>;
    case "model": return <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 12l9 5 9-5" /></>;
    case "memory": return <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>;
    case "tools": return <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.7 2.7-2.3-2.3z" /></>;
    default: return null;
  }
}

function NodeIcon({ id, cx, cy, size, color }: { id: NodeId; cx: number; cy: number; size: number; color: string }) {
  return (
    <svg x={cx - size / 2} y={cy - size / 2} width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      {iconPaths(id)}
    </svg>
  );
}

function arrowHead([x, y]: [number, number], dir: Dir, color: string) {
  const s = 7;
  const pts =
    dir === "right" ? `${x},${y} ${x - s * 1.4},${y - s} ${x - s * 1.4},${y + s}`
    : dir === "left" ? `${x},${y} ${x + s * 1.4},${y - s} ${x + s * 1.4},${y + s}`
    : dir === "down" ? `${x},${y} ${x - s},${y - s * 1.4} ${x + s},${y - s * 1.4}`
    : `${x},${y} ${x - s},${y + s * 1.4} ${x + s},${y + s * 1.4}`;
  return <polygon points={pts} fill={color} />;
}

function diePins(cx: number, cy: number, on: boolean) {
  const ticks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  [-42, -16, 16, 42].forEach((o) => {
    ticks.push({ x1: cx + o, y1: cy - DIE, x2: cx + o, y2: cy - DIE - 7 });
    ticks.push({ x1: cx - DIE, y1: cy + o, x2: cx - DIE - 7, y2: cy + o });
    ticks.push({ x1: cx + DIE, y1: cy + o, x2: cx + DIE + 7, y2: cy + o });
  });
  [-42, 42].forEach((o) => ticks.push({ x1: cx + o, y1: cy + DIE, x2: cx + o, y2: cy + DIE + 7 }));
  return ticks.map((t, i) => (
    <line key={i} {...t} stroke={on ? AMBER_HI : AMBER} strokeWidth={2} strokeLinecap="round" opacity={on ? 0.9 : 0.45} />
  ));
}

export function AgentWorkflow() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<NodeId>("orchestrator");
  const [paused, setPaused] = useState(false);
  const idx = useRef(NODES.findIndex((n) => n.id === "orchestrator"));

  useEffect(() => {
    if (paused || reduceMotion) return;
    const t = setInterval(() => {
      idx.current = (idx.current + 1) % NODES.length;
      setActive(NODES[idx.current].id);
    }, 2600);
    return () => clearInterval(t);
  }, [paused, reduceMotion]);

  const pick = (id: NodeId) => {
    idx.current = NODES.findIndex((n) => n.id === id);
    setActive(id);
  };

  const sel = byId[active];
  const allPads = EDGES.flatMap((e) => e.pads);

  return (
    <div
      className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* LEFT — narrow info column */}
      <div key={sel.id} className="w-full lg:w-[270px] lg:shrink-0">
        <div className="mb-4 flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-wider">
          <span className="font-bold text-accent-text">{sel.n}</span>
          <span className="h-px w-6" style={{ backgroundColor: AMBER }} />
          <span className="font-semibold text-text-muted">{sel.label.toUpperCase()}</span>
        </div>
        <span
          className="mb-4 inline-block rounded-md px-2 py-1 font-mono text-[10px] font-semibold tracking-wider"
          style={{ border: `1px solid ${AMBER}`, color: GOLD, backgroundColor: "#b4530914" }}
        >
          {sel.tag}
        </span>
        <h3 className="mb-3 text-2xl font-bold leading-tight tracking-tight text-text-primary">
          {sel.headline}
        </h3>
        <p className="text-sm leading-relaxed text-text-tertiary">{sel.desc}</p>
      </div>

      {/* RIGHT — the chip (dominant) */}
      <div
        className="relative aspect-[1140/600] w-full flex-1 overflow-hidden rounded-md border border-white/10 bg-[#0b0a12]"
        style={{
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.45), inset 3px 3px 0.5px -3.5px rgba(255,255,255,0.09), inset -3px -3px 0.5px -3.5px rgba(255,255,255,0.7), inset 1px 1px 1px -0.5px rgba(255,255,255,0.5), inset -1px -1px 1px -0.5px rgba(255,255,255,0.5), inset 0 0 6px 6px rgba(255,255,255,0.08)",
        }}
      >
        <div className="absolute inset-0">
          <FallingPattern color="#22c55e" />
        </div>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1140 600"
          preserveAspectRatio="xMidYMid meet"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          <defs>
            <pattern id="fw-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            </pattern>
            {/* One gradient per pulse colour — fades the comet tail to transparent
                (objectBoundingBox so it rotates/moves with the drop). */}
            {PULSE_COLORS.map((c, gi) => (
              <linearGradient key={gi} id={`fw-pulse-${gi}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={c} stopOpacity="0" />
                <stop offset="0.45" stopColor={c} stopOpacity="0.45" />
                <stop offset="1" stopColor={c} stopOpacity="1" />
              </linearGradient>
            ))}
            {/* soft neon halo behind each drop for a silky, blur-smoothed trail */}
            <filter id="fw-pulse-soft" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="1.4" />
            </filter>
          </defs>

          {/* faint tech grid over the fluid-particle backdrop */}
          <rect x="0" y="0" width="1140" height="600" fill="url(#fw-grid)" />
          <rect x="16" y="16" width="1108" height="568" rx="14" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

          {[[28, 28], [1112, 28], [28, 572], [1112, 572]].map(([x, y], i) => (
            <g key={i} stroke={AMBER} strokeWidth="1.5" opacity="0.4" strokeLinecap="round">
              <line x1={x - 9} y1={y} x2={x + 9} y2={y} />
              <line x1={x} y1={y - 9} x2={x} y2={y + 9} />
            </g>
          ))}

          {/* traces + flowing water-drop pulse + arrowheads */}
          {EDGES.map((e, i) => {
            const on = e.from === active || e.to === active;
            const col = on ? AMBER_HI : AMBER;
            const dur = on ? 1.5 : 2.2 + (i % 3) * 0.35;
            return (
              <g key={e.from + e.to}>
                <path d={e.d} fill="none" stroke={on ? AMBER : "rgba(180,83,9,0.30)"} strokeWidth={on ? 2 : 1.4} strokeLinejoin="round" />
                {!reduceMotion && (
                  <g opacity={on ? 1 : 0.85}>
                    {/* sleek comet: round head leads (+x), long tail fades out via gradient.
                        A blurred copy underneath gives a soft, silky neon trail. */}
                    <path d="M 0 -1.7 A 1.7 1.7 0 1 1 0 1.7 L -30 0 Z" fill={`url(#fw-pulse-${i % PULSE_COLORS.length})`} filter="url(#fw-pulse-soft)" opacity="0.6" />
                    <path d="M 0 -1.7 A 1.7 1.7 0 1 1 0 1.7 L -28 0 Z" fill={`url(#fw-pulse-${i % PULSE_COLORS.length})`} />
                    <circle r="0.9" fill="#ffffff" opacity="0.55" />
                    <animateMotion dur={`${dur}s`} repeatCount="indefinite" calcMode="linear" rotate="auto" path={e.d} />
                  </g>
                )}
                {arrowHead(e.end, e.dir, on ? col : "rgba(180,83,9,0.55)")}
              </g>
            );
          })}

          {/* solder pads */}
          {allPads.map(([x, y], i) => (
            <rect key={i} x={x - 3.5} y={y - 3.5} width="7" height="7" rx="1.5" fill={BOARD} stroke={AMBER} strokeWidth="1.2" opacity="0.7" />
          ))}

          {/* verb labels on the traces */}
          {EDGES.map((e) => {
            const on = e.from === active || e.to === active;
            const w = e.verb.length * 7.2 + 12;
            return (
              <g key={"v" + e.from + e.to}>
                <rect x={e.vx - w / 2} y={e.vy - 9} width={w} height="18" rx="4" fill={BOARD} stroke={on ? AMBER : "rgba(180,83,9,0.35)"} strokeWidth="1" />
                <text x={e.vx} y={e.vy + 3.5} textAnchor="middle" fontSize="10.5" fontWeight="600"
                  letterSpacing="1" fill={on ? "#ffffff" : "rgba(255,255,255,0.78)"}
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>
                  {e.verb}
                </text>
              </g>
            );
          })}

          {/* nodes */}
          {NODES.map((node) => {
            const on = node.id === active;
            const isDie = node.id === "orchestrator";
            const half = isDie ? DIE : HALF;
            const x = node.cx - half;
            const y = node.cy - half;
            const w = half * 2;
            return (
              <g key={node.id} onClick={() => pick(node.id)} style={{ cursor: "pointer" }}>
                {on && (
                  <rect x={x - 6} y={y - 6} width={w + 12} height={w + 12} rx={isDie ? 16 : 12}
                    fill="none" stroke={AMBER} strokeWidth="1" opacity="0.55" />
                )}
                {isDie && diePins(node.cx, node.cy, on)}

                <rect x={x} y={y} width={w} height={w} rx={isDie ? 12 : 9}
                  fill={on ? "#241813" : isDie ? "#211b15" : "#211d18"}
                  stroke={on ? AMBER_HI : isDie ? AMBER : "rgba(180,83,9,0.35)"}
                  strokeWidth={on ? 2 : 1.2} />

                {isDie && (
                  <rect x={node.cx - 32} y={node.cy - 36} width="64" height="46" rx="6" fill="none"
                    stroke={on ? AMBER_HI : "rgba(180,83,9,0.45)"} strokeWidth="1" />
                )}
                {!isDie && (
                  <rect x={x + 6} y={y + 6} width={w - 12} height={w - 12} rx="6" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                )}

                <NodeIcon id={node.id} cx={node.cx} cy={isDie ? node.cy - 14 : node.cy}
                  size={isDie ? 32 : 26} color={on ? GOLD : isDie ? "#e7c9a0" : "#a7a4a0"} />

                {isDie ? (
                  <text x={node.cx} y={node.cy + 30} textAnchor="middle" fontSize="14" fontWeight="700" letterSpacing="0.5" fill={on ? "#ffffff" : "rgba(255,255,255,0.9)"}>
                    {node.label}
                  </text>
                ) : (
                  <text x={node.cx} y={node.labelPos === "above" ? node.cy - half - 14 : node.cy + half + 22}
                    textAnchor="middle" fontSize="16" fontWeight={on ? 600 : 400} fill={on ? "#ffffff" : "rgba(255,255,255,0.82)"}>
                    {node.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

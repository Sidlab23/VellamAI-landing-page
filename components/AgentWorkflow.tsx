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

// Synthwave / cyber-HUD palette.
const NEON = "#22d3ee"; // cyan — primary idle accent
const NEON_HI = "#a5f3fc"; // bright cyan highlight
const MAG = "#ff2d2d"; // neon red — active "locked-on" accent
const MAG_HI = "#ff7a7a";
const BOARD = "#0a0713"; // dark ink for chips / label plates
// Neon multi-colour palette for the flowing pulses (one distinct colour per edge).
const PULSE_COLORS = ["#ff2d2d", "#ff5252", "#e11d48", "#ff6b6b", "#ff2d2d", "#f87171", "#ff4d4d"];
const HALF = 46; // regular node half-size
const DIE = 72; // die half-size

// 1140 x 600 coordinate space. Nodes sit on a grid → every trace is a straight
// horizontal/vertical run. Numbers (n) follow the actual loop order.
const NODES: FlowNode[] = [
  { id: "planner", n: "01", cx: 570, cy: 96, label: "Planner", tag: "CLARIFY", labelPos: "above",
    headline: "It asks before it assumes.",
    desc: "Sharp clarifying questions narrow the task up front, so the result is precise, not a generic answer." },
  { id: "orchestrator", n: "02", cx: 570, cy: 300, label: "Agent Loop", tag: "REASONING",
    headline: "It thinks before it acts.",
    desc: "A Thought → Action → Observation loop picks the next move from what it actually sees on the page." },
  { id: "llm", n: "03", cx: 822, cy: 300, label: "LLM Runtime", tag: "INFERENCE",
    headline: "Local or cloud, your call.",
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
    desc: "The agent reads actual pages like search results, listings, and dashboards, not a stale, cached index." },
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
  { from: "planner", to: "orchestrator", verb: "PLAN", d: "M 570 142 L 570 228",
    pads: [[570, 142], [570, 228]], end: [570, 228], dir: "down", vx: 570, vy: 185 },
  { from: "orchestrator", to: "llm", verb: "REASON", d: "M 642 300 L 776 300",
    pads: [[642, 300], [776, 300]], end: [776, 300], dir: "right", vx: 709, vy: 300 },
  { from: "llm", to: "model", verb: "INFER", d: "M 868 300 L 954 300",
    pads: [[868, 300], [954, 300]], end: [954, 300], dir: "right", vx: 911, vy: 300 },
  { from: "orchestrator", to: "guardrails", verb: "APPROVE", d: "M 498 300 L 296 300",
    pads: [[498, 300], [296, 300]], end: [296, 300], dir: "left", vx: 397, vy: 300 },
  { from: "orchestrator", to: "tools", verb: "ACT", d: "M 570 372 L 570 464",
    pads: [[570, 372], [570, 464]], end: [570, 464], dir: "down", vx: 570, vy: 418 },
  { from: "tools", to: "web", verb: "BROWSE", d: "M 616 510 L 776 510",
    pads: [[616, 510], [776, 510]], end: [776, 510], dir: "right", vx: 696, vy: 510 },
  { from: "memory", to: "orchestrator", verb: "RECALL", d: "M 318 464 L 318 346 Q 318 332 332 332 L 498 332",
    pads: [[318, 464], [498, 332]], end: [498, 332], dir: "right", vx: 318, vy: 404 },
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
    <line key={i} {...t} stroke={on ? MAG : NEON} strokeWidth={2} strokeLinecap="round" opacity={on ? 0.95 : 0.4} />
  ));
}

// HUD "locked-on" corner brackets around the active node.
function lockOn(x: number, y: number, w: number, color: string) {
  const o = 8;
  const L = 16;
  const ax = x - o, ay = y - o, bx = x + w + o, by = y + w + o;
  const corners = [
    `M ${ax} ${ay + L} L ${ax} ${ay} L ${ax + L} ${ay}`, // top-left
    `M ${bx - L} ${ay} L ${bx} ${ay} L ${bx} ${ay + L}`, // top-right
    `M ${ax} ${by - L} L ${ax} ${by} L ${ax + L} ${by}`, // bottom-left
    `M ${bx - L} ${by} L ${bx} ${by} L ${bx} ${by - L}`, // bottom-right
  ];
  return corners.map((d, i) => (
    <path key={i} d={d} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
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
          <span className="font-bold" style={{ color: NEON }}>{sel.n}</span>
          <span className="h-px w-6" style={{ background: `linear-gradient(90deg, ${NEON}, ${MAG})` }} />
          <span className="font-semibold text-text-muted">{sel.label.toUpperCase()}</span>
        </div>
        <span
          className="mb-4 inline-block rounded-md px-2 py-1 font-mono text-[10px] font-semibold tracking-wider"
          style={{ border: `1px solid ${NEON}`, color: NEON_HI, backgroundColor: "rgba(34,211,238,0.08)", boxShadow: `0 0 12px rgba(34,211,238,0.35)` }}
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
        className="relative aspect-[1140/600] w-full flex-1 overflow-hidden rounded-lg border border-cyan-400/15 bg-[#070411]"
        style={{
          boxShadow:
            "0 0 0 1px rgba(34,211,238,0.12), 0 10px 40px rgba(0,0,0,0.6)",
        }}
      >
        <div className="absolute inset-0">
          <FallingPattern color="#39ff14" backgroundColor="#070411" />
        </div>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1140 600"
          preserveAspectRatio="xMidYMid meet"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          <defs>
            <pattern id="fw-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(34,211,238,0.07)" strokeWidth="1" />
            </pattern>
            {/* CRT scanlines */}
            <pattern id="fw-scan" width="3" height="3" patternUnits="userSpaceOnUse">
              <rect width="3" height="1" fill="rgba(255,255,255,0.5)" />
            </pattern>
            {/* moving scan-sweep band */}
            <linearGradient id="fw-sweep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={NEON} stopOpacity="0" />
              <stop offset="0.5" stopColor={NEON} stopOpacity="0.6" />
              <stop offset="1" stopColor={NEON} stopOpacity="0" />
            </linearGradient>
            {/* One gradient per pulse colour — fades the comet tail to transparent. */}
            {PULSE_COLORS.map((c, gi) => (
              <linearGradient key={gi} id={`fw-pulse-${gi}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={c} stopOpacity="0" />
                <stop offset="0.45" stopColor={c} stopOpacity="0.45" />
                <stop offset="1" stopColor={c} stopOpacity="1" />
              </linearGradient>
            ))}
            <filter id="fw-pulse-soft" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="1.6" />
            </filter>
            {/* glassy node fills — idle (indigo ink) vs. active (magenta-tinted) */}
            <linearGradient id="fw-node-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#161029" />
              <stop offset="1" stopColor="#0a0713" />
            </linearGradient>
            <linearGradient id="fw-node-fill-on" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a1014" />
              <stop offset="1" stopColor="#180a0c" />
            </linearGradient>
            {/* neon glows */}
            <filter id="fw-glow-cyan" x="-80%" y="-80%" width="260%" height="260%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor={NEON} floodOpacity="0.75" />
            </filter>
            <filter id="fw-glow-mag" x="-100%" y="-100%" width="300%" height="300%">
              <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor={MAG} floodOpacity="0.85" />
            </filter>
            <filter id="fw-node-glow" x="-90%" y="-90%" width="280%" height="280%">
              <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor={MAG} floodOpacity="0.6" />
            </filter>
          </defs>

          {/* grid + frame */}
          <rect x="0" y="0" width="1140" height="600" fill="url(#fw-grid)" />
          <rect x="16" y="16" width="1108" height="568" rx="14" fill="none" stroke="rgba(34,211,238,0.22)" strokeWidth="1" />

          {/* animated scan sweep */}
          {!reduceMotion && (
            <rect x="17" y="17" width="1106" height="90" fill="url(#fw-sweep)" opacity="0.12">
              <animate attributeName="y" values="17;494;17" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </rect>
          )}

          {/* neon HUD corner brackets */}
          {[[28, 28], [1112, 28], [28, 572], [1112, 572]].map(([x, y], i) => (
            <g key={i} stroke={NEON} strokeWidth="2" opacity="0.6" strokeLinecap="round" filter="url(#fw-glow-cyan)">
              <line x1={x - 11} y1={y} x2={x + 11} y2={y} />
              <line x1={x} y1={y - 11} x2={x} y2={y + 11} />
            </g>
          ))}

          {/* CRT scanline overlay */}
          <rect x="0" y="0" width="1140" height="600" fill="url(#fw-scan)" opacity="0.05" />

          {/* traces + flowing neon pulse + arrowheads */}
          {EDGES.map((e, i) => {
            const on = e.from === active || e.to === active;
            const dur = on ? 1.4 : 2.2 + (i % 3) * 0.35;
            return (
              <g key={e.from + e.to}>
                <g filter={on ? "url(#fw-glow-cyan)" : undefined}>
                  <path d={e.d} fill="none" stroke={on ? NEON : "rgba(34,211,238,0.22)"} strokeWidth={on ? 2.4 : 1.4} strokeLinejoin="round" />
                  {arrowHead(e.end, e.dir, on ? NEON_HI : "rgba(34,211,238,0.5)")}
                </g>
                {!reduceMotion && (
                  <g opacity={on ? 1 : 0.85}>
                    {/* sleek comet: round head leads, long tail fades via gradient,
                        with a blurred copy underneath for a silky neon trail. */}
                    <path d="M 0 -1.9 A 1.9 1.9 0 1 1 0 1.9 L -34 0 Z" fill={`url(#fw-pulse-${i % PULSE_COLORS.length})`} filter="url(#fw-pulse-soft)" opacity="0.7" />
                    <path d="M 0 -1.9 A 1.9 1.9 0 1 1 0 1.9 L -30 0 Z" fill={`url(#fw-pulse-${i % PULSE_COLORS.length})`} />
                    <circle r="1" fill="#ffffff" opacity="0.7" />
                    <animateMotion dur={`${dur}s`} repeatCount="indefinite" calcMode="linear" rotate="auto" path={e.d} />
                  </g>
                )}
              </g>
            );
          })}

          {/* solder pads */}
          {allPads.map(([x, y], i) => (
            <rect key={i} x={x - 3.5} y={y - 3.5} width="7" height="7" rx="1.5" fill={BOARD} stroke={NEON} strokeWidth="1.2" opacity="0.7" />
          ))}

          {/* verb labels on the traces */}
          {EDGES.map((e) => {
            const on = e.from === active || e.to === active;
            const w = e.verb.length * 7.2 + 12;
            return (
              <g key={"v" + e.from + e.to} filter={on ? "url(#fw-glow-mag)" : undefined}>
                <rect x={e.vx - w / 2} y={e.vy - 9} width={w} height="18" rx="4" fill={BOARD} stroke={on ? MAG : "rgba(34,211,238,0.35)"} strokeWidth="1" />
                <text x={e.vx} y={e.vy + 3.5} textAnchor="middle" fontSize="10.5" fontWeight="700"
                  letterSpacing="1.5" fill={on ? "#ffffff" : "rgba(165,243,252,0.8)"}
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
              <g key={node.id} className="fw-node" onClick={() => pick(node.id)} style={{ cursor: "pointer" }}>
                {/* active state: rotating reticle (die) + expanding ripple + pulsing lock-on brackets */}
                {on && (
                  <>
                    {isDie && !reduceMotion && (
                      <rect x={x - 16} y={y - 16} width={w + 32} height={w + 32} rx={22}
                        fill="none" stroke={MAG} strokeWidth="1.5" strokeDasharray="16 12" opacity="0.55">
                        <animateTransform attributeName="transform" type="rotate"
                          from={`0 ${node.cx} ${node.cy}`} to={`360 ${node.cx} ${node.cy}`}
                          dur="9s" repeatCount="indefinite" />
                      </rect>
                    )}
                    {!reduceMotion && (
                      <rect className="fw-node-ripple" x={x - 7} y={y - 7} width={w + 14} height={w + 14}
                        rx={isDie ? 18 : 14} fill="none" stroke={MAG_HI} strokeWidth="1.5" />
                    )}
                    <g className="fw-node-breathe" filter="url(#fw-glow-mag)">
                      {lockOn(x, y, w, MAG_HI)}
                    </g>
                  </>
                )}

                {/* box visuals scale on hover; the label below stays put */}
                <g className="fw-node-box">
                  {isDie && diePins(node.cx, node.cy, on)}

                  <rect x={x} y={y} width={w} height={w} rx={isDie ? 14 : 11}
                    fill={on ? "url(#fw-node-fill-on)" : "url(#fw-node-fill)"}
                    stroke={on ? MAG : isDie ? NEON : "rgba(34,211,238,0.45)"}
                    strokeWidth={on ? 2.5 : 1.4}
                    filter={on ? "url(#fw-node-glow)" : undefined} />

                  {isDie && (
                    <rect x={node.cx - 40} y={node.cy - 44} width="80" height="56" rx="7" fill="none"
                      stroke={on ? MAG_HI : "rgba(34,211,238,0.4)"} strokeWidth="1" />
                  )}
                  {!isDie && (
                    <rect x={x + 7} y={y + 7} width={w - 14} height={w - 14} rx="7" fill="none" stroke="rgba(34,211,238,0.10)" strokeWidth="1" />
                  )}

                  <NodeIcon id={node.id} cx={node.cx} cy={isDie ? node.cy - 16 : node.cy}
                    size={isDie ? 38 : 30} color={on ? "#ffffff" : isDie ? NEON_HI : "#7dd3fc"} />
                </g>

                {isDie ? (
                  <text x={node.cx} y={node.cy + 36} textAnchor="middle" fontSize="15" fontWeight="700" letterSpacing="0.5" fill={on ? "#ffffff" : "rgba(255,255,255,0.92)"}>
                    {node.label}
                  </text>
                ) : (
                  <text x={node.cx} y={node.labelPos === "above" ? node.cy - half - 16 : node.cy + half + 24}
                    textAnchor="middle" fontSize="16" fontWeight={on ? 700 : 400} fill={on ? "#ffffff" : "rgba(255,255,255,0.82)"}>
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

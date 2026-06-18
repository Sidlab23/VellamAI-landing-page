"use client";

import { useState, useEffect, useRef } from "react";

// FlowWise pixel mascot — self-contained inline SVG (no assets). A little red
// wizard with a brown triangular hat that bobs, blinks, and pops a speech
// bubble when clicked.

const BODY = "#e5392f";
const HAT = "#6f4a2a";
const EYE = "#fff2ee";
const PUPIL = "#3a0f0f";
const GLINT = "#ffffff";
const MOUTH = "#4a1010";

const GRID = [
  "................", "................", "................", "................",
  "................", "................", "................", "................",
  "................", "................",
  "..BBBBBBBBBBBB..",
  "..BBBBBBBBBBBB..",
  ".BBBBBBBBBBBBBB.",
  ".BBBBBBBBBBBBBB.",
  "..BBBBBBBBBBBB..",
  "..BBBBBBBBBBBB..",
  "...BBBBBBBBBB...",
  "....BBBBBBBB....",
  "...BB......BB...",
  "...SS......SS...",
];
const FILL: Record<string, string> = { B: BODY, S: HAT };

function bodyRects() {
  const r: React.ReactNode[] = [];
  GRID.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const f = FILL[row[x]];
      if (f) r.push(<rect key={`b${x}-${y}`} x={x} y={y} width="1" height="1" fill={f} />);
    }
  });
  return r;
}

function hat() {
  return (
    <g shapeRendering="geometricPrecision">
      <path d="M 7.5 0 L 13 9.1 L 2 9.1 Z" fill={HAT} />
      <ellipse cx="7.5" cy="9.3" rx="6.8" ry="1.1" fill={HAT} />
    </g>
  );
}

function smile() {
  return (
    <g shapeRendering="geometricPrecision" fill={MOUTH}>
      <rect x="6" y="14.3" width="1" height="1" rx="0.45" />
      <rect x="9" y="14.3" width="1" height="1" rx="0.45" />
      <rect x="6.8" y="15" width="2.4" height="0.95" rx="0.47" />
    </g>
  );
}

function eye(ox: number, oy: number, side: "left" | "right", state: string) {
  const r: React.ReactNode[] = [];
  const add = (x: number, y: number, fill: string) =>
    r.push(<rect key={`e${ox}-${r.length}`} x={x} y={y} width="1" height="1" fill={fill} />);
  if (state === "blink") {
    add(ox, oy + 1, PUPIL);
    add(ox + 1, oy + 1, PUPIL);
    add(ox + 2, oy + 1, PUPIL);
    return r;
  }
  for (let dx = 0; dx < 3; dx++) for (let dy = 0; dy < 3; dy++) add(ox + dx, oy + dy, EYE);
  const pcol = side === "left" ? ox + 1 : ox;
  add(pcol, oy + 1, PUPIL);
  add(pcol + 1, oy + 1, PUPIL);
  add(pcol, oy + 2, PUPIL);
  add(pcol + 1, oy + 2, PUPIL);
  add(pcol + 1, oy + 1, GLINT);
  return r;
}

const GREETINGS = [
  "Hi, I'm FlowWise",
  "Beep boop — ready when you are.",
  "Let's automate something.",
];

export function FlowMascot({ size = 64 }: { size?: number }) {
  const [bubble, setBubble] = useState<string | null>(null);
  const [eyeState, setEyeState] = useState("open");
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lineIdx = useRef(0);

  function say(text: string, ms = 3200) {
    setBubble(text);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setBubble(null), ms);
  }
  function handleClick() {
    say(GREETINGS[lineIdx.current % GREETINGS.length]);
    lineIdx.current += 1;
  }

  useEffect(() => {
    const id = setInterval(() => {
      setEyeState("blink");
      setTimeout(() => setEyeState("open"), 150);
    }, 4200);
    return () => {
      clearInterval(id);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const h = (size * 20) / 16;

  return (
    <div style={{ position: "relative", display: "inline-block", lineHeight: 0 }}>
      <style>{`
        @keyframes fw-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-2px) } }
        @keyframes fw-pop { from { opacity:0; transform: translateY(-50%) translateX(-5px) } to { opacity:1; transform: translateY(-50%) translateX(0) } }
      `}</style>

      <button
        onClick={handleClick}
        aria-label="FlowWise mascot"
        style={{
          border: "none",
          background: "none",
          padding: 0,
          cursor: "pointer",
          width: size,
          height: h,
          display: "block",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,.25))",
        }}
      >
        <svg
          viewBox="0 0 16 20"
          width={size}
          height={h}
          shapeRendering="crispEdges"
          aria-hidden="true"
          style={{
            display: "block",
            animation: "fw-bob 3.4s ease-in-out infinite",
            transformOrigin: "50% 100%",
          }}
        >
          {bodyRects()}
          {hat()}
          {eye(3, 11, "left", eyeState)}
          {eye(10, 11, "right", eyeState)}
          {smile()}
        </svg>
      </button>

      {bubble && (
        <div
          role="status"
          style={{
            position: "absolute",
            left: size + 14,
            top: "50%",
            transform: "translateY(-50%)",
            whiteSpace: "nowrap",
            padding: "10px 15px",
            background: "linear-gradient(180deg, #2d2838 0%, #211d2a 100%)",
            color: "#f6f3ef",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: 14,
            fontSize: 15,
            fontWeight: 500,
            lineHeight: 1.35,
            letterSpacing: "0.005em",
            fontFamily: "var(--font-poppins), system-ui, sans-serif",
            boxShadow: "0 10px 28px rgba(0,0,0,0.4)",
            animation: "fw-pop .2s ease-out",
            zIndex: 60,
          }}
        >
          {/* pointer tail aimed back at the mascot */}
          <span
            aria-hidden
            style={{
              position: "absolute",
              left: -6,
              top: "50%",
              width: 11,
              height: 11,
              transform: "translateY(-50%) rotate(45deg)",
              background: "#2c2737",
              borderLeft: "1px solid rgba(255,255,255,0.14)",
              borderBottom: "1px solid rgba(255,255,255,0.14)",
              borderBottomLeftRadius: 3,
            }}
          />
          {bubble}
        </div>
      )}
    </div>
  );
}

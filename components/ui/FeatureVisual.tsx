"use client";

import { useReducedMotion } from "framer-motion";
import type { IconName } from "@/lib/content";

const ACCENT = "#ef4444";

/**
 * Snappy, game-HUD style SVG loops for each feature card. Built with SMIL so
 * the motion is sharp and self-contained; gated off for reduced-motion users,
 * where each visual renders a clean static end-state. Strokes drawn with
 * `currentColor` brighten when the card (which sets Tailwind `group`) is hovered.
 */
export function FeatureVisual({ icon }: { icon: IconName }) {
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
        {icon === "browser" && <BrowserAnim r={r} />}
        {icon === "layers" && <LayersAnim r={r} />}
        {icon === "shield" && <ShieldAnim r={r} />}
        {icon === "activity" && <ActivityAnim r={r} />}
        {icon === "target" && <TargetAnim r={r} />}
        {icon === "lock" && <LockAnim r={r} />}
      </svg>
    </div>
  );
}

/* Real browser control — a cursor snaps to a button and clicks it. */
function BrowserAnim({ r }: { r: boolean }) {
  return (
    <>
      <rect x="26" y="20" width="168" height="82" rx="9" stroke="currentColor" strokeWidth="2" opacity="0.4" />
      <line x1="26" y1="37" x2="194" y2="37" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      {[38, 48, 58].map((cx) => (
        <circle key={cx} cx={cx} cy="28.5" r="2.6" fill="currentColor" opacity="0.5" />
      ))}
      <rect x="120" y="58" width="48" height="20" rx="5" stroke={ACCENT} strokeWidth="2" fill={ACCENT} fillOpacity="0.15">
        {!r && (
          <animate attributeName="fill-opacity" values="0.12;0.12;0.6;0.12" keyTimes="0;0.5;0.6;1" dur="1.8s" repeatCount="indefinite" />
        )}
      </rect>
      {!r && (
        <circle cx="144" cy="68" r="2" fill="none" stroke={ACCENT} strokeWidth="2">
          <animate attributeName="r" values="2;2;18" keyTimes="0;0.52;1" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0;0.8;0" keyTimes="0;0.52;0.6;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
      )}
      <g fill="#fff" stroke={ACCENT} strokeWidth="1" transform="translate(70,52)">
        <path d="M0 0 L0 15 L4.2 11 L7 17 L9.3 16 L6.5 10 L11 10 Z" />
        {!r && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values="70,50; 70,50; 140,62; 140,62"
            keyTimes="0;0.4;0.52;1"
            dur="1.8s"
            calcMode="spline"
            keySplines="0 0 1 1; 0.2 0.9 0.2 1; 0 0 1 1"
            repeatCount="indefinite"
          />
        )}
      </g>
    </>
  );
}

/* Multi-model — a highlight snaps between stacked layers. */
function LayersAnim({ r }: { r: boolean }) {
  const stack = [
    { x: 70, y: 58 },
    { x: 80, y: 46 },
    { x: 90, y: 34 },
  ];
  return (
    <>
      {stack.map((s) => (
        <rect key={s.y} x={s.x} y={s.y} width="60" height="40" rx="8" stroke="currentColor" strokeWidth="2" opacity="0.45" />
      ))}
      <rect x="0" y="0" width="60" height="40" rx="8" fill={ACCENT} fillOpacity="0.12" stroke={ACCENT} strokeWidth="2.5" transform="translate(90,34)">
        {!r && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values="90,34; 80,46; 70,58; 90,34"
            keyTimes="0;0.33;0.66;1"
            calcMode="discrete"
            dur="1.9s"
            repeatCount="indefinite"
          />
        )}
      </rect>
    </>
  );
}

/* Human-in-the-loop safety — a check snaps into the shield. */
function ShieldAnim({ r }: { r: boolean }) {
  return (
    <>
      <path
        d="M110 24 L84 35 V59 C84 78 96 89 110 95 C124 89 136 78 136 59 V35 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        opacity="0.5"
      >
        {!r && (
          <animate
            attributeName="stroke"
            values="rgba(160,160,160,0.5);#ef4444;#ef4444;rgba(160,160,160,0.5)"
            keyTimes="0;0.6;0.85;1"
            dur="1.6s"
            repeatCount="indefinite"
          />
        )}
      </path>
      <path
        d="M98 60 l9 9 l17 -20"
        fill="none"
        stroke={ACCENT}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="40"
        strokeDashoffset={r ? 0 : 40}
      >
        {!r && (
          <animate attributeName="stroke-dashoffset" values="40;40;0;0;40" keyTimes="0;0.45;0.62;0.9;1" dur="1.6s" repeatCount="indefinite" />
        )}
      </path>
    </>
  );
}

/* Live task streaming — a pulse races along an EKG trace. */
function ActivityAnim({ r }: { r: boolean }) {
  const d =
    "M28 60 H64 l8 -26 l10 46 l8 -34 l6 14 H130 l8 -26 l10 46 l8 -34 l6 14 H192";
  return (
    <>
      <path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
      <path d={d} stroke={ACCENT} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="16 360">
        {!r && <animate attributeName="stroke-dashoffset" values="376;0" dur="1.1s" calcMode="linear" repeatCount="indefinite" />}
      </path>
      {!r && (
        <circle r="3.5" fill="#fff">
          <animateMotion dur="1.1s" repeatCount="indefinite" path={d} />
        </circle>
      )}
    </>
  );
}

/* Goal-driven — a reticle locks on with contracting brackets. */
function TargetAnim({ r }: { r: boolean }) {
  return (
    <g transform="translate(110,60)" fill="none" stroke={ACCENT}>
      <circle r="28" strokeWidth="1.5" opacity="0.35" />
      <circle r="15" strokeWidth="2.5" />
      <g strokeWidth="2.5" strokeLinecap="round">
        <line x1="0" y1="-34" x2="0" y2="-22" />
        <line x1="0" y1="34" x2="0" y2="22" />
        <line x1="-34" y1="0" x2="-22" y2="0" />
        <line x1="34" y1="0" x2="22" y2="0" />
      </g>
      <circle r="3.5" fill={ACCENT} stroke="none">
        {!r && <animate attributeName="r" values="2;5;2" dur="0.9s" repeatCount="indefinite" />}
      </circle>
      {!r && (
        <g strokeWidth="2.5" strokeLinecap="round">
          <path d="M-30 -22 v-8 h8 M30 -22 v-8 h-8 M-30 22 v8 h8 M30 22 v8 h-8" />
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1.5;1;1;1.5"
            keyTimes="0;0.3;0.8;1"
            dur="1.4s"
            calcMode="spline"
            keySplines="0.2 0.8 0.2 1; 0 0 1 1; 0.8 0 1 1"
            repeatCount="indefinite"
          />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.3;0.8;1" dur="1.4s" repeatCount="indefinite" />
        </g>
      )}
    </g>
  );
}

/* Encrypted & local — a padlock slams shut while bits scramble. */
function LockAnim({ r }: { r: boolean }) {
  return (
    <>
      {[[80, 40], [100, 34], [122, 38], [140, 44]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="6" height="6" rx="1.5" fill={ACCENT} opacity="0.5">
          {!r && <animate attributeName="opacity" values="0.2;0.9;0.2" dur={`${0.6 + i * 0.15}s`} repeatCount="indefinite" />}
        </rect>
      ))}
      <g transform="translate(0,8)">
        <rect x="92" y="56" width="36" height="30" rx="5" stroke="currentColor" strokeWidth="2.5" opacity="0.55" />
        <circle cx="110" cy="68" r="3" fill={ACCENT} />
        <rect x="108.5" y="68" width="3" height="9" fill={ACCENT} />
        <rect x="92" y="56" width="36" height="30" rx="5" fill={ACCENT} fillOpacity="0">
          {!r && <animate attributeName="fill-opacity" values="0;0;0.35;0" keyTimes="0;0.5;0.56;0.78" dur="1.6s" repeatCount="indefinite" />}
        </rect>
        <path d="M99 56 V46 a11 11 0 0 1 22 0 V56" fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" transform="translate(0,-12)">
          {!r && (
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,-12; 0,-12; 0,0; 0,0"
              keyTimes="0;0.35;0.5;1"
              dur="1.6s"
              calcMode="spline"
              keySplines="0 0 1 1; 0.7 0 0.1 1; 0 0 1 1"
              repeatCount="indefinite"
            />
          )}
        </path>
      </g>
    </>
  );
}

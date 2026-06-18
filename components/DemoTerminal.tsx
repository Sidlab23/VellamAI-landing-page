"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { terminalScript, type TerminalLineType } from "@/lib/content";

// Per-line dwell time before the next line appears.
const delayFor = (type: TerminalLineType): number => {
  switch (type) {
    case "command":
      return 750;
    case "thought":
      return 900;
    case "action":
      return 700;
    case "observation":
      return 850;
    case "approval":
      return 1100;
    default:
      return 800;
  }
};

const labelFor: Partial<Record<TerminalLineType, string>> = {
  thought: "Thought:",
  action: "Action:",
  observation: "Observation:",
};

export function DemoTerminal() {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) {
      setCount(terminalScript.length);
      return;
    }

    let active = true;
    let timer: ReturnType<typeof setTimeout>;

    const run = (i: number) => {
      if (!active) return;
      setCount(i);
      if (i >= terminalScript.length) {
        // Hold the full transcript, then restart the loop.
        timer = setTimeout(() => run(0), 4000);
        return;
      }
      const delay = i === 0 ? 500 : delayFor(terminalScript[i - 1].type);
      timer = setTimeout(() => run(i + 1), delay);
    };

    run(0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [reduceMotion]);

  // Keep the latest line in view as the transcript grows.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [count]);

  const visible = terminalScript.slice(0, count);
  const isComplete = count >= terminalScript.length;

  return (
    <div className="dark overflow-hidden rounded-md border border-border bg-[#161311] shadow-soft-lg">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-primary" />
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="h-3 w-3 rounded-full bg-text-muted" />
          <span className="ml-3 font-mono text-xs text-text-muted">
            flowwise — agent session
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulseDot" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-text">
            Live
          </span>
        </div>
      </div>

      {/* Transcript */}
      <div
        ref={scrollRef}
        className="scrollbar-thin h-[360px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:h-[400px] sm:text-sm"
      >
        {visible.map((line, i) => {
          const Wrapper = reduceMotion ? "div" : motion.div;
          const motionProps = reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 6 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.3, ease: "easeOut" as const },
              };

          if (line.type === "command") {
            return (
              <Wrapper key={i} {...motionProps} className="mb-3">
                <span className="text-primary">$</span>{" "}
                <span className="text-white">{line.text}</span>
              </Wrapper>
            );
          }

          if (line.type === "approval") {
            return (
              <Wrapper key={i} {...motionProps} className="mb-2 mt-3">
                <span className="inline-flex items-start gap-2 rounded-md border border-accent bg-surface px-3 py-2 text-accent-text">
                  <span aria-hidden="true">⚠</span>
                  <span>{line.text}</span>
                </span>
              </Wrapper>
            );
          }

          const labelClass =
            line.type === "action"
              ? "text-primary font-semibold"
              : "text-text-muted";
          const bodyClass =
            line.type === "thought" ? "text-text-tertiary" : "text-text-secondary";

          return (
            <Wrapper key={i} {...motionProps} className="mb-1.5">
              <span className={labelClass}>{labelFor[line.type]} </span>
              <span className={bodyClass}>{line.text}</span>
            </Wrapper>
          );
        })}

        {/* Blinking cursor while the session is running */}
        {!reduceMotion && !isComplete && (
          <span className="inline-block h-4 w-2 translate-y-0.5 bg-text-tertiary animate-blink" />
        )}
      </div>
    </div>
  );
}

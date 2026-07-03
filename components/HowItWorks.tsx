"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { steps } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { GlassPanel } from "./ui/GlassPanel";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Apple-style pinned narrative: the section sticks to the viewport while the
 * page scrolls past it, and the active step advances with scroll. A vertical
 * rail fills to show progress. On small screens (and for reduced-motion users)
 * it degrades to a plain stacked grid of the same content — no scroll-jacking.
 */
export function HowItWorks() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Map overall scroll progress → which step is "current".
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(steps.length - 1, Math.floor(v * steps.length));
    setActive(next);
  });

  // The rail fills from top to bottom as you scroll through the pinned region.
  const railFill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="how-it-works">
      <SectionHeader
        title="From prompts to done."
        subtitle="Three steps. You set the goal and stay in control; the agent handles the busywork in a real browser."
      />

      {/* ---- Desktop: pinned scroll narrative ---- */}
      {!reduceMotion && (
        <div
          ref={ref}
          className="relative mt-8 hidden md:block"
          style={{ height: `${steps.length * 100}vh` }}
        >
          <div className="sticky top-0 flex h-screen items-center">
            <div className="grid w-full grid-cols-[auto_1fr] gap-12 lg:gap-20">
              {/* Progress rail */}
              <div className="relative flex flex-col justify-center">
                <div className="relative ml-3 h-64 w-px bg-border">
                  <motion.div
                    className="absolute inset-x-0 top-0 w-px bg-primary"
                    style={{ height: railFill }}
                  />
                  {steps.map((step, i) => {
                    const reached = i <= active;
                    return (
                      <div
                        key={step.number}
                        className="absolute -left-3 flex items-center gap-4"
                        style={{ top: `${(i / (steps.length - 1)) * 100}%`, transform: "translateY(-50%)" }}
                      >
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-xs transition-all duration-500 ${
                            reached
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-bg text-text-muted"
                          }`}
                        >
                          {step.number}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active step content — crossfades as you scroll */}
              <div className="relative min-h-[18rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex flex-col gap-5"
                  >
                    <span className="font-mono text-sm uppercase tracking-[0.3em] text-accent-text">
                      Step {steps[active].number}
                    </span>
                    <h3 className="max-w-2xl text-4xl font-extrabold tracking-tight text-text-primary lg:text-5xl">
                      {steps[active].title}
                    </h3>
                    <p className="max-w-xl text-lg leading-relaxed text-text-tertiary">
                      {steps[active].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---- Mobile / reduced-motion fallback: stacked cards ---- */}
      <div
        className={`mt-12 grid grid-cols-1 gap-5 ${
          reduceMotion ? "md:grid-cols-3" : "md:hidden"
        }`}
      >
        {steps.map((step, i) => (
          <Reveal key={step.number} delay={i * 0.1} as="div" className="h-full">
            <GlassPanel className="h-full">
              <div className="flex h-full flex-col gap-4 p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-accent bg-black/[0.05] font-mono text-lg font-semibold text-accent transition-transform duration-300 ease-out group-hover:scale-110 dark:bg-white/[0.06] dark:text-accent-text">
                  {step.number}
                </span>
                <h3 className="text-xl font-semibold text-text-primary">{step.title}</h3>
                <p className="text-sm leading-relaxed text-text-tertiary">{step.description}</p>
              </div>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

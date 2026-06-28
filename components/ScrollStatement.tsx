"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { Section } from "./ui/Section";

// One line that brightens word-by-word as it scrolls through the viewport.
const TEXT =
  "VellamAI doesn't just answer questions. It opens a real browser, does the work, and pauses for your approval before anything that matters.";

// Words that stay crimson for emphasis (matched case-insensitively, punctuation-trimmed).
const HILITE = new Set(["browser,", "approval", "matters."]);

export function ScrollStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });
  const words = TEXT.split(" ");

  return (
    <Section>
      <div ref={ref} className="mx-auto max-w-4xl">
        <p className="flex flex-wrap justify-center gap-x-[0.28em] gap-y-1 text-center text-2xl font-bold leading-snug tracking-tight sm:text-3xl md:text-4xl">
          {words.map((w, i) => (
            <Word
              key={i}
              word={w}
              index={i}
              total={words.length}
              progress={scrollYProgress}
              reduceMotion={!!reduceMotion}
              hilite={HILITE.has(w.toLowerCase())}
            />
          ))}
        </p>
      </div>
    </Section>
  );
}

function Word({
  word,
  index,
  total,
  progress,
  reduceMotion,
  hilite,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
  hilite: boolean;
}) {
  const start = index / total;
  const end = Math.min(1, (index + 1.5) / total);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span
      style={{ opacity: reduceMotion ? 1 : opacity }}
      className={hilite ? "text-primary-hover" : "text-text-primary"}
    >
      {word}
    </motion.span>
  );
}

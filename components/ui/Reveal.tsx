"use client";

import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  /** Stagger offset in seconds (e.g. index * 0.08). */
  delay?: number;
  /** Distance to travel on the Y axis before settling. */
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  // With reduced motion, render content immediately with no transform.
  const initial = reduceMotion ? { opacity: 0 } : { opacity: 0, y };
  const animate = { opacity: 1, y: 0 };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}

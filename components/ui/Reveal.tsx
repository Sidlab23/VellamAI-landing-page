"use client";

import { motion, useReducedMotion } from "framer-motion";

type RevealVariant = "up" | "scale" | "blur";

interface RevealProps {
  children: React.ReactNode;
  /** Stagger offset in seconds (e.g. index * 0.08). */
  delay?: number;
  /** Distance to travel on the Y axis before settling (variant "up" only). */
  y?: number;
  /** Entrance style: rise (default), scale-in, or blur-in. */
  variant?: RevealVariant;
  className?: string;
  as?: "div" | "li" | "section" | "span";
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  variant = "up",
  className,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  // With reduced motion, render content immediately with no transform.
  const hidden = reduceMotion
    ? { opacity: 0 }
    : variant === "scale"
      ? { opacity: 0, scale: 0.92 }
      : variant === "blur"
        ? { opacity: 0, filter: "blur(12px)" }
        : { opacity: 0, y };
  const shown =
    variant === "scale"
      ? { opacity: 1, scale: 1 }
      : variant === "blur"
        ? { opacity: 1, filter: "blur(0px)" }
        : { opacity: 1, y: 0 };

  const initial = hidden;
  const animate = shown;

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

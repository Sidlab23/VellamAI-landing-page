"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "./ui/Section";
import { CountUp } from "./ui/CountUp";

const EASE = [0.22, 1, 0.36, 1] as const;

// Defaults are grounded in the product (3 providers, local-first, Fernet/AES-128,
// 6 security groups, 4 use cases). Tweak freely — `to` drives the count-up.
type Stat = { to: number; prefix?: string; suffix?: string; label: string };

const stats: Stat[] = [
  { to: 3, label: "Model providers — run local or in the cloud" },
  { to: 100, suffix: "%", label: "Local-first — your data stays on your device" },
  { to: 128, suffix: "-bit", label: "AES-encrypted credential vault" },
  { to: 6, label: "Layers of security, end to end" },
  { to: 4, label: "Ready-made use cases out of the box" },
  { to: 0, label: "Secrets ever sent to our servers" },
];

export function Stats() {
  const reduceMotion = useReducedMotion();

  return (
    <Section>
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={reduceMotion ? undefined : { scale: 1.08 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
            className="cursor-default px-1 text-center"
          >
            <div className="whitespace-nowrap bg-gradient-to-br from-[#f87171] via-[#ef4444] to-[#b91c1c] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent drop-shadow-[0_2px_18px_rgba(239,68,68,0.25)] sm:text-5xl lg:text-6xl">
              <CountUp to={stat.to} prefix={stat.prefix} suffix={stat.suffix} />
            </div>
            <p className="mx-auto mt-3 max-w-[12rem] text-sm leading-relaxed text-text-tertiary">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

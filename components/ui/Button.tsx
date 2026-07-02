"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary";
type Size = "md" | "lg";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  /** Gently pull the button toward the cursor (external links only). */
  magnetic?: boolean;
  className?: string;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md font-medium transition duration-200 active:scale-[0.98] focus-visible:outline-none";

const variants: Record<Variant, string> = {
  // Solid crimson fill, white text, darken to #ef4444 on hover. No gradient.
  primary: "bg-primary text-white hover:bg-primary-hover shadow-soft",
  // Transparent with a subtle 1px border.
  secondary:
    "bg-transparent text-text-secondary border border-border hover:bg-elevated hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  magnetic = false,
  className = "",
}: ButtonProps) {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(my, { stiffness: 200, damping: 15, mass: 0.3 });

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {withArrow && (
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.3);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // External links (e.g. the .exe download) use a plain anchor; in-page
  // anchors (#features, …) use next/link for smooth client navigation.
  const isExternal = /^https?:\/\//.test(href);

  // Magnetic treatment is only applied to external anchors (where the primary
  // CTAs live) and is disabled for reduced-motion users.
  if (isExternal && magnetic && !reduceMotion) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        style={{ x, y }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        {content}
      </motion.a>
    );
  }

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

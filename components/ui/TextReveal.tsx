"use client";

import React, { useMemo, useState, type ElementType, type CSSProperties } from "react";

export interface TextRevealProps {
  text: string;
  as?: ElementType;
  href?: string;
  target?: string;
  className?: string;
  style?: CSSProperties;
  fontSize?: string;
  staggerDelay?: number;
  duration?: number;
  easing?: string;
  color?: string; // resting text color
  revealColor?: string; // colour of the rolled-in copy
  revealGradient?: string; // CSS gradient for the rolled-in copy (overrides revealColor)
  direction?: "up" | "down";
  lineHeight?: number;
  onClick?: (e: React.MouseEvent) => void;
}

function splitGraphemes(s: string): string[] {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const seg = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(seg.segment(s), (x) => x.segment);
  }
  return Array.from(s);
}

/**
 * Per-character "roll up" reveal on hover. Two identical copies are stacked in a
 * column and the clip is exactly one line tall, so nothing peeks out at rest.
 * Wraps per word and is descender-safe. The revealed (second) copy can have its
 * own colour via `revealColor`.
 */
const TextReveal = React.memo(function TextReveal({
  text,
  as: Component = "span",
  href,
  target,
  className = "",
  style,
  fontSize,
  staggerDelay = 18,
  duration = 320,
  easing = "ease-in-out",
  color = "inherit",
  revealColor,
  revealGradient,
  direction = "up",
  lineHeight = 1.4,
  onClick,
}: TextRevealProps) {
  const [hovered, setHovered] = useState(false);
  const sign = direction === "up" ? 1 : -1;

  const words = useMemo(() => text.split(" ").map(splitGraphemes), [text]);
  const interactive = Component === "a" || !!onClick;

  const rootProps: Record<string, unknown> = {
    className: `relative select-none no-underline ${interactive ? "cursor-pointer" : ""} ${className}`.trim(),
    style: { ...(fontSize ? { fontSize } : null), ...style },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onClick,
    "aria-label": text,
  };

  if (Component === "a") {
    rootProps.href = href ?? "#";
    if (target) {
      rootProps.target = target;
      if (target === "_blank") rootProps.rel = "noopener noreferrer";
    }
  }

  // Clip is exactly one line tall; each copy is exactly one line tall.
  const clipStyle: CSSProperties = {
    display: "inline-block",
    overflow: "hidden",
    verticalAlign: "bottom",
    height: `${lineHeight}em`,
    lineHeight,
  };
  const copyStyle: CSSProperties = { display: "block", height: `${lineHeight}em` };
  const revealStyle: CSSProperties = revealGradient
    ? {
        ...copyStyle,
        backgroundImage: revealGradient,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        WebkitTextFillColor: "transparent",
      }
    : { ...copyStyle, color: revealColor ?? color };

  let n = 0;
  return (
    <Component {...rootProps}>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <React.Fragment key={wi}>
            <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {word.map((char, ci) => {
                const delay = n++ * staggerDelay;
                return (
                  <span key={ci} style={clipStyle}>
                    <span
                      style={{
                        display: "block",
                        transition: `transform ${duration}ms ${easing}`,
                        transitionDelay: `${delay}ms`,
                        transform: hovered ? `translateY(${-sign * lineHeight}em)` : "translateY(0)",
                        willChange: "transform",
                      }}
                    >
                      <span style={{ ...copyStyle, color }}>{char}</span>
                      <span style={revealStyle}>{char}</span>
                    </span>
                  </span>
                );
              })}
            </span>
            {wi < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </Component>
  );
});

TextReveal.displayName = "TextReveal";
export { TextReveal };

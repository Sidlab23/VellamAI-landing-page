"use client";

import React, { useRef } from "react";
import {
  useScroll,
  useSpring,
  useTransform,
  motion,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

export function ContainerScroll({
  titleComponent,
  children,
}: {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Tilt completes by the time the section is centered in the viewport, so the
  // title above the panel stays visible in the same frame as the flat panel.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });
  // Spring-smooth the scroll value so the motion isn't jerky.
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.0005,
  });

  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const rotate = useTransform(progress, [0, 1], [45, 0]);
  // Keep scale <= 1 so the panel never overflows horizontally.
  const scale = useTransform(progress, [0, 1], isMobile ? [0.9, 1] : [0.95, 1]);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[42rem] items-center justify-center px-2 py-12 md:min-h-[50rem] md:py-20"
    >
      <div className="w-full" style={{ perspective: "1000px" }}>
        <div className="mx-auto mb-10 max-w-3xl px-5 text-center">{titleComponent}</div>
        <Card rotate={reduceMotion ? undefined : rotate} scale={reduceMotion ? undefined : scale}>
          {children}
        </Card>
      </div>
    </div>
  );
}

function Card({
  rotate,
  scale,
  children,
}: {
  rotate?: MotionValue<number>;
  scale?: MotionValue<number>;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, inset 3px 3px 0.5px -3.5px rgba(255,255,255,0.09), inset -3px -3px 0.5px -3.5px rgba(255,255,255,0.85), inset 1px 1px 1px -0.5px rgba(255,255,255,0.6), inset -1px -1px 1px -0.5px rgba(255,255,255,0.6), inset 0 0 6px 6px rgba(255,255,255,0.12), inset 0 0 2px 2px rgba(255,255,255,0.06)",
      }}
      className="dark mx-auto w-full max-w-[1480px] rounded-[26px] border border-white/10 bg-surface/75 p-2 md:p-3"
    >
      <div className="h-full w-full overflow-hidden rounded-[18px] p-3 md:p-6">
        {children}
      </div>
    </motion.div>
  );
}

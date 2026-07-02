"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useCases } from "@/lib/content";
import { UseCaseVisual } from "./ui/UseCaseVisual";

/**
 * Zoom-parallax (adapted from the image version): the section pins for 300vh
 * while the whole composition scales up around the centre statement — cards at
 * different depths zoom past the edges, the heading zooms in to fill the frame.
 * Text and cards instead of images; desktop-only (UseCases renders the grid
 * fallback elsewhere).
 */
export function UseCaseZoom() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  // Spring-smooth the raw scroll value so the zoom glides instead of tracking
  // every wheel tick.
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const scaleCenter = useTransform(progress, [0, 1], [1, 4]);
  const scaleTop = useTransform(progress, [0, 1], [1, 5]);
  const scaleBottom = useTransform(progress, [0, 1], [1, 6]);

  // Symmetric composition: four equal cards, one per corner around the centre
  // statement. Top pair and bottom pair share a depth so the zoom stays even.
  const TILE = "h-[26vh] w-[26vw]";
  const tiles = [
    { pos: `-top-[27vh] -left-[20vw] ${TILE}`, scale: scaleTop },
    { pos: `-top-[27vh] left-[20vw] ${TILE}`, scale: scaleTop },
    { pos: `top-[27vh] -left-[20vw] ${TILE}`, scale: scaleBottom },
    { pos: `top-[27vh] left-[20vw] ${TILE}`, scale: scaleBottom },
  ];

  return (
    <div ref={container} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Centre statement — the tile the scroll zooms into */}
        <motion.div
          style={{ scale: scaleCenter }}
          className="absolute top-0 flex h-full w-full items-center justify-center"
        >
          <div className="relative flex h-[25vh] w-[32vw] flex-col items-center justify-center gap-3 text-center">
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-text-primary xl:text-3xl">
              Point it at the tedious stuff.
            </h2>
            <p className="max-w-[26vw] text-sm leading-relaxed text-text-tertiary">
              Anywhere you&rsquo;d otherwise click through tabs by hand, VellamAI can
              take the wheel.
            </p>
          </div>
        </motion.div>

        {/* Satellite use-case cards at varying depths */}
        {useCases.slice(0, tiles.length).map((useCase, i) => (
          <motion.div
            key={useCase.title}
            style={{ scale: tiles[i].scale }}
            className="absolute top-0 flex h-full w-full items-center justify-center"
          >
            <div className={`relative ${tiles[i].pos}`}>
              {/* `dark` pins theme tokens to dark values — card bg is navy in both themes. */}
              <div className="dark flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141a33] shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                <div className="flex min-h-0 flex-1 items-center justify-center border-b border-white/5 px-3">
                  <UseCaseVisual icon={useCase.icon} />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-text-primary">{useCase.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-tertiary">
                    {useCase.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

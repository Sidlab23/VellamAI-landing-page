"use client";

import { useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { features } from "@/lib/content";
import { FeatureVisual } from "./ui/FeatureVisual";

// macOS-style folder: hover peeks the card stack, click fans the six feature
// cards into a row, drag any card (drag down to close). Desktop-only — the
// Features section renders the bento grid on smaller screens instead.
// Folder chrome is tinted to the site's deep-navy theme.

const SPRING = { type: "spring", stiffness: 350, damping: 30 } as const;

export function FeatureFolder() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const mid = (features.length - 1) / 2;

  const close = () => {
    setOpen(false);
    setHover(false);
  };

  return (
    <div className="relative flex min-h-[540px] w-full flex-col items-center justify-center">
      <div className="relative flex h-[480px] w-[420px] justify-center">
        {/* Folder back */}
        <motion.div
          className="pointer-events-none absolute bottom-6 z-0 h-56 w-80 drop-shadow-2xl"
          animate={{ opacity: open ? 0 : 1, scale: open ? 0.9 : 1 }}
          transition={SPRING}
        >
          <div className="absolute left-0 top-0 h-10 w-32 rounded-t-xl border-l border-r border-t border-white/10 bg-gradient-to-t from-[#1b2136] to-[#242c4a]" />
          <div className="absolute bottom-0 left-0 right-0 top-8 rounded-b-xl rounded-tr-xl border border-white/10 bg-gradient-to-b from-[#1b2136] to-[#0b0f1f] shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]" />
          <div className="absolute bottom-2 left-2 right-2 top-10 rounded-lg bg-[#060913] shadow-inner" />
        </motion.div>

        {/* Feature cards */}
        <div className="absolute bottom-10 z-10 flex justify-center">
          {features.map((feature, i) => {
            const offset = i - mid;

            const stackY = hover ? offset * -8 - 40 : offset * -4;
            const stackX = hover ? offset * 26 : offset * 3;
            const stackRotate = hover ? offset * 7 : offset * 3;
            const stackScale = 1 - Math.abs(offset) * 0.03;

            const openY = -120;
            const openX = offset * 132;

            return (
              <motion.div
                key={feature.title}
                drag={open}
                dragSnapToOrigin
                onDragEnd={(_e, info: PanInfo) => {
                  if (info.offset.y > 100 && open) close();
                }}
                className={`absolute bottom-0 h-72 w-56 origin-bottom overflow-hidden rounded-xl border border-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.5)] ${
                  open
                    ? "pointer-events-auto cursor-grab active:cursor-grabbing"
                    : "pointer-events-none"
                }`}
                animate={
                  open
                    ? { y: openY, x: openX, rotate: 0, scale: 1.05, zIndex: 50 }
                    : { y: stackY, x: stackX, rotate: stackRotate, scale: stackScale, zIndex: i + 10 }
                }
                whileHover={open ? { scale: 1.1, zIndex: 100 } : {}}
                whileDrag={open ? { scale: 1.15, rotate: 5, zIndex: 150 } : {}}
                transition={SPRING}
              >
                {/* `dark` pins the theme tokens to their dark values — the card
                    is dark navy in both themes, so its text must stay light. */}
                <div className="dark flex h-full w-full flex-col bg-[#141a33]">
                  <div className="border-b border-white/5 px-3 pt-3">
                    <FeatureVisual icon={feature.icon} />
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <h3 className="text-sm font-semibold text-text-primary">{feature.title}</h3>
                    <p className="text-xs leading-relaxed text-text-tertiary">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Folder front — hover tilts it open, click releases the cards */}
        <motion.div
          className="absolute bottom-0 z-20 h-44 w-[340px] cursor-pointer drop-shadow-[0_-20px_40px_rgba(0,0,0,0.8)]"
          style={{ transformOrigin: "bottom" }}
          animate={{
            opacity: open ? 0 : 1,
            rotateX: hover ? -25 : 0,
            y: hover ? 10 : 0,
            pointerEvents: open ? "none" : "auto",
          }}
          transition={SPRING}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={() => setOpen(true)}
          role="button"
          aria-label="Open the features folder"
        >
          <div className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#242c4a] to-[#10152b] pb-8 shadow-[inset_0_2px_10px_rgba(255,255,255,0.08)]">
            <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="flex items-center justify-center rounded-lg border border-black/80 bg-[#060913] px-5 py-2.5 shadow-inner">
              <span className="font-mono text-sm font-medium tracking-wide text-white/90">
                VellamAI.features
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hint shown while the folder is open */}
      <motion.div
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : 50 }}
        transition={SPRING}
        className="pointer-events-none absolute bottom-6 rounded-full border border-black/10 bg-black/5 px-6 py-3 font-mono text-xs font-medium uppercase tracking-widest text-black/50 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-white/50"
      >
        Drag any card down to close
      </motion.div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import type { Application } from "@splinetool/runtime";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { hero } from "@/lib/content";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { TextReveal } from "./ui/TextReveal";
import { SplineScene } from "./ui/SplineScene";

// Public Spline scene (interactive robot that follows the cursor). Swap this
// URL for your own scene from spline.design → Export → "Code (Web)".
const ROBOT_SCENE_URL =
  "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

// The robot's materials are baked into the remote scene, but the Spline runtime
// lets us recolour individual objects. Turn the body parts red while leaving the
// head/face (and lights/ground) untouched. Every object name is logged once so
// the keep-original list can be tightened to this exact scene if the heuristic
// misses (e.g. the body uses a generic name, or part of the face turns red).
function tintRobotBody(spline: Application) {
  const objects = spline.getAllObjects();
  // eslint-disable-next-line no-console
  console.log("[Spline objects]", objects.map((o) => o.name));
  const KEEP_ORIGINAL =
    /head|face|eye|visor|lens|screen|glass|mouth|ear|cam|light|spot|sun|floor|ground|plane|platform|shadow|back(drop|ground)|env/i;
  const BLOOD_RED = "#7f1212";
  objects.forEach((o) => {
    if (o.name && !KEEP_ORIGINAL.test(o.name)) {
      try {
        o.color = BLOOD_RED;
      } catch {
        /* object has no colourable material — skip it */
      }
    }
  });
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Scroll progress across the hero: 0 at the top of the page, 1 once the hero
  // has fully scrolled past the top of the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Copy drifts up gently and fades; the 3D robot travels further (deeper
  // parallax) and scales in, so the two layers separate as you scroll.
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  // Stay fully visible through the first stretch, then fade gently — only
  // near-gone by the time the copy is actually leaving the viewport.
  const copyOpacity = useTransform(scrollYProgress, [0.35, 0.95], [1, 0]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const sceneOpacity = useTransform(scrollYProgress, [0.2, 0.95], [1, 0.55]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  const copyStyle = reduceMotion ? undefined : { y: copyY, opacity: copyOpacity };
  const sceneStyle = reduceMotion
    ? undefined
    : { y: sceneY, scale: sceneScale, opacity: sceneOpacity };

  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20"
    >
      <motion.div style={copyStyle} className="mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <Reveal delay={0.08}>
          <TextReveal
            as="h1"
            text={hero.headline}
            className="mt-6 block text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl"
            revealGradient="linear-gradient(180deg, #ff6b6b 0%, #b30000 100%)"
            lineHeight={1.4}
            staggerDelay={16}
            duration={350}
          />
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-lg italic text-text-tertiary sm:text-xl">
            {hero.accentLine}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-tertiary sm:text-lg">
            {hero.subheadline}
          </p>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} variant="primary" size="lg" withArrow magnetic className="w-full sm:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg" className="w-full sm:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Runs on
            </span>
            {hero.modelTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-text-tertiary"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </motion.div>

      <motion.div style={sceneStyle} className="mx-auto w-full max-w-4xl px-5 sm:px-8">
        <Reveal delay={0.48}>
          <div className="relative mt-10 h-[600px] w-full overflow-hidden rounded-xl sm:h-[620px]">
            {/* Per-object recolour via the Spline runtime (see tintRobotBody):
                the body turns red, the head/face keep their original colour. */}
            <SplineScene
              scene={ROBOT_SCENE_URL}
              className="h-full w-full"
              onLoad={tintRobotBody}
            />
            {/* Mask only the bottom-right corner, where the baked-in "Built with
                Spline" watermark sits, so the robot's legs (centre-bottom) stay
                visible. Colour tracks the page backdrop (--horizon). */}
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 h-20 w-56 bg-gradient-to-tl from-[var(--horizon)] via-[var(--horizon)] to-transparent"
            />
          </div>
        </Reveal>
      </motion.div>

      {/* Animated scroll hint — a "mouse" with a drifting dot, fading out as
          soon as the user starts scrolling. */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block"
        >
          <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-text-muted/50 p-1.5">
            <motion.span
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-text-muted"
            />
          </div>
        </motion.div>
      )}
    </section>
  );
}

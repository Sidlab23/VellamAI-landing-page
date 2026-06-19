"use client";

import type { Application } from "@splinetool/runtime";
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
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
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
            <Button href={hero.primaryCta.href} variant="primary" size="lg" withArrow className="w-full sm:w-auto">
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

        <Reveal delay={0.48}>
          <div className="relative mt-10 h-[480px] w-full overflow-hidden rounded-xl sm:h-[620px]">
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
      </div>
    </section>
  );
}

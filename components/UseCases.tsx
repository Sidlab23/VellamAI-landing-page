"use client";

import { useReducedMotion } from "framer-motion";
import { useCases } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { GlassPanel } from "./ui/GlassPanel";
import { UseCaseVisual } from "./ui/UseCaseVisual";
import { UseCaseZoom } from "./UseCaseZoom";

export function UseCases() {
  const reduceMotion = useReducedMotion();

  return (
    // Single anchor target for both variants so #use-cases always resolves.
    <div id="use-cases">
      {/* Desktop: pinned zoom-parallax (carries its own heading in the centre tile) */}
      {!reduceMotion && (
        <div className="hidden lg:block">
          <UseCaseZoom />
        </div>
      )}

      {/* Tablet / mobile / reduced-motion: header + static grid */}
      <div className={reduceMotion ? "" : "lg:hidden"}>
        <Section>
          <SectionHeader
            title="Point it at the tedious stuff."
            subtitle="Anywhere you'd otherwise click through tabs by hand, VellamAI can take the wheel."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((useCase, i) => (
              <Reveal
                key={useCase.title}
                delay={i * 0.08}
                variant="scale"
                as="div"
                className="h-full"
              >
                <GlassPanel className="h-full">
                  <div className="flex h-full flex-col">
                    <div className="border-b border-black/5 px-4 pt-4 dark:border-white/5">
                      <UseCaseVisual icon={useCase.icon} />
                    </div>
                    <div className="flex flex-col gap-2 p-6">
                      <h3 className="text-base font-semibold text-text-primary">
                        {useCase.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-tertiary">
                        {useCase.description}
                      </p>
                    </div>
                  </div>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

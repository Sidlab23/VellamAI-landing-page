"use client";

import { useReducedMotion } from "framer-motion";
import { features } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { GlassPanel } from "./ui/GlassPanel";
import { FeatureVisual } from "./ui/FeatureVisual";
import { FeatureFolder } from "./FeatureFolder";

// Bento layout for the grid fallback: first and last cards stretch to double
// width with their visual beside the copy.
const WIDE = new Set([0, features.length - 1]);

export function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="features">
      <SectionHeader
        title="Built to do real work on the web."
        subtitle="Not a chatbot with browsing bolted on — an agent designed from the ground up to operate a browser safely and transparently."
      />

      {/* Desktop: interactive folder — hover to peek, click to fan the cards out */}
      {!reduceMotion && (
        <div className="mt-6 hidden lg:block">
          <FeatureFolder />
        </div>
      )}

      {/* Tablet / mobile / reduced-motion: bento grid */}
      <div
        className={`mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
          reduceMotion ? "lg:grid-cols-4" : "lg:hidden"
        }`}
      >
        {features.map((feature, i) => {
          const wide = WIDE.has(i);
          return (
            <Reveal
              key={feature.title}
              delay={i * 0.07}
              variant="scale"
              as="div"
              className={`h-full ${wide ? "lg:col-span-2" : ""}`}
            >
              <GlassPanel className="h-full">
                <div className={`flex h-full flex-col ${wide ? "lg:flex-row" : ""}`}>
                  {/* snappy SVG animation — brightens on card hover */}
                  <div
                    className={`border-b border-black/5 px-4 pt-4 dark:border-white/5 ${
                      wide
                        ? "lg:flex lg:w-1/2 lg:items-center lg:border-b-0 lg:px-6 lg:py-4"
                        : ""
                    }`}
                  >
                    <FeatureVisual icon={feature.icon} />
                  </div>
                  <div
                    className={`flex flex-col gap-2 p-6 ${
                      wide ? "lg:w-1/2 lg:justify-center" : ""
                    }`}
                  >
                    <h3 className="text-lg font-semibold text-text-primary">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-text-tertiary">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </GlassPanel>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

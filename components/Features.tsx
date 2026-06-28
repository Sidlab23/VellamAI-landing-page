import { features } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { GlassPanel } from "./ui/GlassPanel";
import { FeatureVisual } from "./ui/FeatureVisual";

export function Features() {
  return (
    <Section id="features">
      <SectionHeader
        title="Built to do real work on the web."
        subtitle="Not a chatbot with browsing bolted on — an agent designed from the ground up to operate a browser safely and transparently."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 0.07} variant="scale" as="div" className="h-full">
            <GlassPanel className="h-full">
              <div className="flex h-full flex-col">
                {/* snappy SVG animation — brightens on card hover */}
                <div className="border-b border-black/5 px-4 pt-4 dark:border-white/5">
                  <FeatureVisual icon={feature.icon} />
                </div>
                <div className="flex flex-col gap-2 p-6">
                  <h3 className="text-lg font-semibold text-text-primary">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-text-tertiary">{feature.description}</p>
                </div>
              </div>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

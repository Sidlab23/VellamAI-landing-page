import { features } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./ui/Icon";
import { GlassPanel } from "./ui/GlassPanel";

export function Features() {
  return (
    <Section id="features">
      <SectionHeader
        title="Built to do real work on the web."
        subtitle="Not a chatbot with browsing bolted on — an agent designed from the ground up to operate a browser safely and transparently."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 0.07} as="div" className="h-full">
            <GlassPanel className="h-full">
              <div className="flex h-full flex-col gap-4 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-black/10 bg-black/[0.05] text-primary transition-transform duration-300 ease-out group-hover:scale-110 dark:border-white/10 dark:bg-white/[0.06]">
                  <Icon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-text-primary">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-text-tertiary">{feature.description}</p>
              </div>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

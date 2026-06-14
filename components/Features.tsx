import { features } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./ui/Icon";

export function Features() {
  return (
    <Section id="features">
      <SectionHeader
        eyebrow="Features"
        title="Built to do real work on the web."
        subtitle="Not a chatbot with browsing bolted on — an agent designed from the ground up to operate a browser safely and transparently."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal
            key={feature.title}
            delay={i * 0.07}
            as="div"
            className="group flex flex-col gap-4 rounded-md border border-border bg-surface p-6 shadow-soft transition-colors hover:border-text-muted/40"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-elevated text-primary">
              <Icon name={feature.icon} className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold text-text-primary">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-tertiary">
              {feature.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

import { useCases } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./ui/Icon";
import { GlassPanel } from "./ui/GlassPanel";

export function UseCases() {
  return (
    <Section id="use-cases">
      <SectionHeader
        title="Point it at the tedious stuff."
        subtitle="Anywhere you'd otherwise click through tabs by hand, FlowWiseAI can take the wheel."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {useCases.map((useCase, i) => (
          <Reveal key={useCase.title} delay={i * 0.08} as="div" className="h-full">
            <GlassPanel className="h-full">
              <div className="flex h-full flex-col gap-4 p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/10 bg-black/[0.05] text-accent transition-transform duration-300 ease-out group-hover:scale-110 dark:border-white/10 dark:bg-white/[0.06] dark:text-accent-text">
                  <Icon name={useCase.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold text-text-primary">{useCase.title}</h3>
                <p className="text-sm leading-relaxed text-text-tertiary">{useCase.description}</p>
              </div>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

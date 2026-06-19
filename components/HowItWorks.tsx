import { steps } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { GlassPanel } from "./ui/GlassPanel";

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeader
        title="From plain English to done."
        subtitle="Three steps. You set the goal and stay in control; the agent handles the busywork in a real browser."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal key={step.number} delay={i * 0.1} as="div" className="h-full">
            <GlassPanel className="h-full">
              <div className="flex h-full flex-col gap-4 p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-accent bg-black/[0.05] font-mono text-lg font-semibold text-accent transition-transform duration-300 ease-out group-hover:scale-110 dark:bg-white/[0.06] dark:text-accent-text">
                  {step.number}
                </span>
                <h3 className="text-xl font-semibold text-text-primary">{step.title}</h3>
                <p className="text-sm leading-relaxed text-text-tertiary">{step.description}</p>
              </div>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

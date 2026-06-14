import { steps } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-surface/40">
      <SectionHeader
        eyebrow="How it works"
        title="From plain English to done."
        subtitle="Three steps. You set the goal and stay in control; the agent handles the busywork in a real browser."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal
            key={step.number}
            delay={i * 0.1}
            as="div"
            className="relative flex flex-col gap-4 rounded-md border border-border bg-surface p-7 shadow-soft"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-accent bg-elevated font-mono text-lg font-semibold text-accent-text">
              {step.number}
            </span>
            <h3 className="text-xl font-semibold text-text-primary">
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-text-tertiary">
              {step.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

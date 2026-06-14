import { finalCta } from "@/lib/content";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";

export function FinalCTA() {
  return (
    <Section id="cta">
      <Reveal className="flex flex-col items-center gap-6 rounded-md border border-border bg-surface px-6 py-14 text-center shadow-soft-lg sm:px-12 sm:py-20">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-text-primary sm:text-4xl">
          {finalCta.heading}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-text-tertiary sm:text-lg">
          {finalCta.subheading}
        </p>
        <div className="mt-2 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={finalCta.primaryCta.href}
            variant="primary"
            size="lg"
            withArrow
            className="w-full sm:w-auto"
          >
            {finalCta.primaryCta.label}
          </Button>
          <Button
            href={finalCta.secondaryCta.href}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            {finalCta.secondaryCta.label}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}

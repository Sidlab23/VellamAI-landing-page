import { finalCta } from "@/lib/content";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";

export function FinalCTA() {
  return (
    <Section id="cta">
      <Reveal className="flex flex-col items-center gap-6 px-4 py-10 text-center sm:py-16">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-text-primary sm:text-4xl">
          {finalCta.heading}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-text-tertiary sm:text-lg">
          {finalCta.subheading}
        </p>
        <div className="mt-2 flex justify-center">
          <Button
            href={finalCta.primaryCta.href}
            variant="primary"
            size="lg"
            withArrow
            magnetic
            className="w-full sm:w-auto"
          >
            {finalCta.primaryCta.label}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}

import { hero } from "@/lib/content";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { TextReveal } from "./ui/TextReveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-accent-text">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <TextReveal
            as="h1"
            text={hero.headline}
            className="mt-6 block text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl"
            revealGradient="linear-gradient(180deg, #ff6b6b 0%, #b30000 100%)"
            lineHeight={1.4}
            staggerDelay={16}
            duration={350}
          />
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-lg italic text-text-tertiary sm:text-xl">
            {hero.accentLine}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-tertiary sm:text-lg">
            {hero.subheadline}
          </p>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} variant="primary" size="lg" withArrow className="w-full sm:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg" className="w-full sm:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Runs on
            </span>
            {hero.modelTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-text-tertiary"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

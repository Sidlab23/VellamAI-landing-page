import { security } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./ui/Icon";
import { GlassPanel } from "./ui/GlassPanel";
import { SecurityVault } from "./SecurityVault";

export function Security() {
  return (
    <Section id="security">
      <SectionHeader
        title="Your secrets stay yours."
        subtitle="Encrypted at rest, hidden from the model, scoped to each site, and gated behind your approval — security is built into every layer."
      />

      {/* Desktop: interactive radial vault diagram */}
      <Reveal className="mt-14 hidden md:block">
        <SecurityVault />
      </Reveal>

      {/* Mobile fallback: the original stacked cards */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:hidden">
        {security.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.07} variant="blur" as="div" className="h-full">
            <GlassPanel className="h-full">
              <div className="flex h-full flex-col gap-4 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-black/10 bg-black/[0.05] text-primary transition-transform duration-300 ease-out group-hover:scale-110 dark:border-white/10 dark:bg-white/[0.06]">
                  <Icon name={group.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-text-primary">{group.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {group.points.map((point, j) => (
                    <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-text-tertiary">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

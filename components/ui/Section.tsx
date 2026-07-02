import { Reveal } from "./Reveal";
import { AnimatedHeading } from "./AnimatedHeading";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

// Consistent max-width container + vertical rhythm + anchor target.
export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignment} max-w-2xl`}>
      <AnimatedHeading
        text={title}
        className="text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl"
      />
      {subtitle && (
        <Reveal delay={0.15}>
          <p className="text-base leading-relaxed text-text-tertiary sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

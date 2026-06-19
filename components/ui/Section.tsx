import { Reveal } from "./Reveal";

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
    <Reveal className={`flex flex-col gap-4 ${alignment} max-w-2xl`}>
      <h2 className="text-3xl font-bold leading-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-text-tertiary sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

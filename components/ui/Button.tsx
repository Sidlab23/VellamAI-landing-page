import Link from "next/link";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary";
type Size = "md" | "lg";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none";

const variants: Record<Variant, string> = {
  // Solid crimson fill, white text, darken to #ef4444 on hover. No gradient.
  primary: "bg-primary text-white hover:bg-primary-hover shadow-soft",
  // Transparent with a subtle 1px border.
  secondary:
    "bg-transparent text-text-secondary border border-border hover:bg-elevated hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {withArrow && <Icon name="arrowRight" className="h-4 w-4" />}
    </Link>
  );
}

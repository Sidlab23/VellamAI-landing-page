// Lightweight className joiner (shadcn-style `cn`), dependency-free.
// Filters out falsy values and joins the rest with spaces.
export type ClassValue = string | number | null | false | undefined;

export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}

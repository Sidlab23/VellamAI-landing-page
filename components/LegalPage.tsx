import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

// Shared shell for the /privacy, /terms and /security pages: site chrome plus a
// readable, narrow text column. Child markup is plain semantic HTML — the
// arbitrary variants below style descendant h2/p/ul/a so each page stays terse.
export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-text-muted">Last updated: {updated}</p>

        {intro && (
          <p className="mt-6 text-base leading-relaxed text-text-tertiary">
            {intro}
          </p>
        )}

        <div className="mt-6 space-y-4 text-sm text-text-tertiary [&_a]:text-accent-text [&_a]:underline [&_h2]:mb-2 [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-text-primary [&_li]:leading-relaxed [&_p]:leading-relaxed [&_strong]:text-text-secondary [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>

        <p className="mt-12 rounded-md border border-border bg-surface p-4 text-xs leading-relaxed text-text-muted">
          This document is a general template provided for informational purposes
          only and does not constitute legal advice.
        </p>
      </main>
      <Footer />
    </>
  );
}

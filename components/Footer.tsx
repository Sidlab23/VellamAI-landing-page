import Link from "next/link";
import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="text-lg font-bold tracking-tight text-text-primary">
              Flow<span className="text-primary">Wise</span>AI
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
              {footer.tagline}
            </p>
          </div>

          {footer.columns.map((column) => (
            <div key={column.heading} className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-tertiary transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} {footer.wordmark}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-text-muted">
            Built for the autonomous web.
          </p>
        </div>
      </div>
    </footer>
  );
}

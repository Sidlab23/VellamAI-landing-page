"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { nav } from "@/lib/content";
import { Icon } from "./ui/Icon";
import { ThemeToggle } from "./ui/ThemeToggle";
import { FlowMascot } from "./ui/FlowMascot";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Transparent over the hero; frost + condense once the user starts scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: track which section sits in the upper-middle band of the
  // viewport so the nav can highlight it. Cleared when none (e.g. the hero).
  useEffect(() => {
    const sections = nav.links
      .map((l) => document.getElementById(l.href.replace("#", "")))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          else setActive((prev) => (prev === id ? "" : prev));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // The pill sits under the hovered link, falling back to the active section.
  const lit = hovered ?? (active || null);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-border bg-white/80 backdrop-blur-md dark:bg-black/70"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className={`mx-auto flex w-full max-w-6xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        {/* Left: agent name + mascot (mascot on the right so its bubble clears the name) */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-text-primary"
          >
            VellamAI
          </Link>
          <FlowMascot size={34} />
        </div>

        {/* Right: section links (gliding highlight) + download + theme toggle */}
        <div className="flex items-center gap-3 md:gap-4">
          <div
            className="hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {nav.links.map((link) => {
              const id = link.href.replace("#", "");
              const isLit = lit === id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHovered(id)}
                  className={`relative isolate rounded-full px-3 py-1.5 text-sm transition-colors ${
                    isLit
                      ? "text-text-primary"
                      : "text-text-tertiary hover:text-text-primary"
                  }`}
                >
                  {isLit && (
                    <motion.span
                      aria-hidden
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-black/[0.06] dark:bg-white/[0.08]"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Compact download CTA slides into the bar once the hero's own CTAs
              have scrolled away — the Apple local-nav "buy button" move. */}
          <AnimatePresence>
            {scrolled && (
              <motion.a
                key="nav-cta"
                href={nav.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.9 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="hidden h-8 items-center rounded-full bg-primary px-4 text-xs font-semibold text-white transition-colors hover:bg-primary-hover md:inline-flex"
              >
                {nav.cta.label}
              </motion.a>
            )}
          </AnimatePresence>

          <ThemeToggle />

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-text-secondary transition-colors hover:bg-elevated md:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-white dark:bg-black md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {nav.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-base text-text-secondary transition-colors hover:bg-elevated hover:text-text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={nav.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-md bg-primary px-3 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                {nav.cta.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

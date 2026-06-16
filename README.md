# FlowWiseAI — Landing Page

Marketing landing page for **FlowWiseAI**, an autonomous AI agent that drives a real
web browser on your behalf. The page's CTAs are a **Download** button that links to the
desktop app's `.exe` (built and published from a separate repo).

> The desktop app itself lives in its own repo (`FlowWiseAI-Desktop`). This repo is
> **only the marketing site**.

## Stack

- **Next.js 14** (App Router, static export) + **TypeScript**
- **Tailwind CSS** (design tokens in `tailwind.config.ts`)
- **Framer Motion** (scroll-reveal + the animated terminal mock)
- Google Fonts via `next/font`: **Poppins**, **IBM Plex Mono**, **Libre Baskerville**

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

Or double-click **`Run FlowWiseAI.bat`**.

```bash
npm run build        # static export to out/  (deploy anywhere: Vercel, Netlify, Pages…)
npm run lint
```

## The Download button

The "Download" CTAs point at `DOWNLOAD_URL` in [lib/content.ts](lib/content.ts). It's a
**placeholder** right now:

```
https://github.com/your-username/FlowWiseAI-Desktop/releases/latest/download/FlowWiseAI-Setup.exe
```

Swap it for the real GitHub Releases asset URL once the desktop app's first release is
published.

## Project structure

```
app/
  layout.tsx        # fonts, metadata, root layout
  page.tsx          # the landing page (assembles all sections)
  globals.css       # Tailwind + base styles + reduced-motion
components/
  Navbar.tsx · Hero.tsx · LiveDemo.tsx · DemoTerminal.tsx
  Features.tsx · HowItWorks.tsx · UseCases.tsx · FinalCTA.tsx · Footer.tsx
  ui/               # Button, Reveal, Section, Icon primitives
lib/
  content.ts        # all copy/data + DOWNLOAD_URL — edit text here
```

## Design system

Dark stone theme, **flat solid colors only — no gradients anywhere**.

| Token             | Value                          |
| ----------------- | ------------------------------ |
| Background        | `#1c1917`                      |
| Card / surface    | `#292524`                      |
| Elevated / input  | `#44403c`                      |
| Border            | `#44403c` (1px)                |
| Primary (crimson) | `#b91c1c` → hover `#ef4444`    |
| Accent (amber)    | `#b45309`, gold text `#fef3c7` |
| Text              | `#ffffff` / `#ededec` / `#cfcdca` / `#a7a4a0` |

- Border radius: `0.375rem` (tight). Soft neutral drop shadows only.
- Respects `prefers-reduced-motion`. Crimson keyboard focus rings throughout.

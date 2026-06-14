# FlowWiseAI — Landing Page

Marketing landing page for **FlowWiseAI**, an autonomous AI agent that drives a real
web browser on your behalf. Give it a goal in plain English; it reasons step-by-step
(Thought → Action → Observation), navigates sites, clicks, types, and extracts data —
streaming everything live and pausing for your approval before sensitive actions.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (design tokens in `tailwind.config.ts`)
- **Framer Motion** (scroll-reveal + animated terminal)
- Google Fonts via `next/font`: **Poppins**, **IBM Plex Mono**, **Libre Baskerville**

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build                    # static export to out/
npm run lint                     # lint
```

> Note: `next.config.mjs` uses `output: "export"`, so `npm run build` produces a
> static site in `out/` (there is no `next start`). The desktop app serves `out/`.

## Run as a desktop app (Electron)

This repo is the **UI** (marketing site + agent console) and its Electron shell. The
**agent backend is a separate project** — run it on `http://localhost:8000` and the
app connects to it.

### One click (recommended)

Double-click **`START FlowWiseAI.bat`**. It frees the UI port, installs UI deps on
first run, checks whether your backend is up on `:8000`, then opens the desktop app.
(Start your backend separately for "Launch agent" to work.)

### Manual

```bash
npm run electron:dev     # Next dev + Electron (connects to your backend on :8000)
```

By default the app does **not** spawn the backend. To have Electron launch it for you
in dev, point it at your backend folder before running:

```bash
set FLOWWISE_BACKEND_DIR=C:\path\to\your\backend
set FLOWWISE_PYTHON=C:\path\to\your\backend\.venv\Scripts\python.exe
```

### Build a standalone installer (to give to other people)

```bash
set FLOWWISE_BACKEND_DIR=C:\path\to\your\backend
Build Installer.bat       # 1) freezes that backend  2) packages the installer
```

This runs `packaging/build-backend.bat` (PyInstaller → `dist-backend/backend.exe`,
Chromium bundled) then `npm run dist` (electron-builder → `dist-installer/`).
electron-builder copies the frozen backend in via `extraResources`, so the result is
a single installer that needs **no Python** on the target machine. Users still supply
their own Ollama and/or API keys. See [ELECTRON_PLAN.md](ELECTRON_PLAN.md).

- Prod: `electron/main.js` runs the frozen `backend.exe` from app resources.
- Backend writable files (DB, logs, uploads) are redirected to Electron's per-user
  `userData` dir via env vars the backend supports.

## The agent backend (required for "Launch agent" to work)

The **"Launch agent"** button opens the `/agent` console, which talks to the Python
FastAPI backend (default `http://localhost:8000`) over REST + WebSocket:

- `POST /tasks` → `POST /agent/run` → WebSocket `/ws/tasks/{id}` streams
  `status_update` / `log` (Thought·Action·Observation) / `otp_required` / `completed`.
- Approve sensitive steps: `POST /tasks/{id}/approve`. Submit OTP: `POST /agent/otp/{id}`.
- Model routing by name: `grok-*` → xAI (key), `gpt/o1/o3/o4` → OpenAI (key), else → Ollama.

Backend setup (one time, from the backend folder):

```bash
pip install -r requirements.txt
playwright install chromium
# Local models: install Ollama (https://ollama.com) and:  ollama pull llama3.2
python run.py            # starts the API on :8000
```

If the backend isn't running, the console shows **"Backend offline"** and the rest of
the UI still works. Cloud models (Grok / OpenAI) need only an API key — no Ollama.

Override the backend URL at build time with `NEXT_PUBLIC_BACKEND_URL`.

## Project structure

```
app/
  layout.tsx        # fonts, metadata, root layout
  page.tsx          # marketing landing page
  globals.css       # Tailwind + base styles + reduced-motion
  agent/page.tsx    # the live agent console (Launch agent → here)
components/
  Navbar.tsx · Hero.tsx · LiveDemo.tsx · DemoTerminal.tsx
  Features.tsx · HowItWorks.tsx · UseCases.tsx · FinalCTA.tsx · Footer.tsx
  ui/               # Button, Reveal, Section, Icon primitives
  agent/            # console: LiveTerminal, ModelPicker, ApprovalBar,
                    #          OtpPrompt, BackendStatus, ScreenshotPanel
hooks/
  useAgentRun.ts    # create task → run → stream events → approve/otp/stop
lib/
  content.ts        # all copy/data — edit text here
  api.ts            # typed client for the Python backend
  backend.ts        # backend URL + websocket helpers
electron/
  main.js           # spawns backend, opens window, lifecycle
  preload.js        # safe contextBridge surface
  static-server.js  # serves the out/ export in production
```

## Design system

Dark stone theme, **flat solid colors only — no gradients anywhere**.

| Token            | Value                          |
| ---------------- | ------------------------------ |
| Background       | `#1c1917`                      |
| Card / surface   | `#292524`                      |
| Elevated / input | `#44403c`                      |
| Border           | `#44403c` (1px)                |
| Primary (crimson)| `#b91c1c` → hover `#ef4444`    |
| Accent (amber)   | `#b45309`, gold text `#fef3c7` |
| Text             | `#ffffff` / `#ededec` / `#cfcdca` / `#a7a4a0` |

- Border radius: `0.375rem` (tight).
- Soft neutral drop shadows only.
- Editing copy: change `lib/content.ts`.
- Editing colors/tokens: change `tailwind.config.ts`.

## Accessibility

- Respects `prefers-reduced-motion` (animations disabled; terminal shows the full
  transcript statically).
- Visible crimson keyboard focus rings on all interactive elements.

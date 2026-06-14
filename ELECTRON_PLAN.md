# FlowWiseAI — Desktop App (Electron) Plan & Research

Goal: package the FlowWiseAI landing page + agent console + Python backend as a
single installable **desktop app** (like Discord/Slack/VS Code, which are all
Electron). This also solves the "deploy for others" problem: instead of hosting a
shared browser-agent on a server, each user installs the app and runs the whole
stack **locally** with their own browser sessions, Ollama, and API keys.

---

## 1. Why Electron is the right call here

- Electron = **Chromium (UI) + Node.js (system access)** bundled into a native app.
- A browser agent that logs into accounts and enters OTPs is dangerous to host
  multi-user (shared browser, cross-user session leakage, secrets on your server).
- As a **desktop app**, that danger disappears: everything runs on the user's own
  machine. "Deployment" = distributing an installer + auto-updates.

**Alternative considered:** Tauri (Rust + OS webview). ~10 MB vs Electron's ~150 MB,
and the same Python-sidecar pattern works. Lighter, but a different toolchain. You
asked for Electron (Discord's stack), so this plan uses Electron; Tauri remains a
drop-in alternative if size becomes a concern.

---

## 2. Target architecture

```
FlowWiseAI (Electron app)
├─ Main process (Node)
│   ├─ on launch: spawn Python backend  → http://127.0.0.1:8000
│   │     dev:  python backend/run.py
│   │     prod: bundled backend.exe (PyInstaller)
│   ├─ poll GET /health until ready, then create the window
│   ├─ pass writable data dir + config via env vars
│   └─ on quit: terminate backend child + any Playwright Chromium
├─ Preload (contextBridge) → safe IPC: app version, backend status, file picker
├─ Renderer = this Next.js app (static export of landing + /agent console)
│   └─ REST + WebSocket to localhost:8000 (the API already mapped below)
└─ External: Ollama (detected, optional) / Grok / OpenAI (API keys)
```

### Backend API the renderer uses (already verified)
- `POST /tasks` `{ goal, model, max_steps }` → `{ id }`
- `POST /agent/run` `{ task_id, api_key? }` (background loop)
- WS `ws://localhost:8000/ws/tasks/{id}` → events: `status_update`, `log`
  `{ step, thought, next_goal, action, action_input }`, `otp_required`,
  `completed`, `failed`
- `POST /tasks/{id}/approve`, `POST /agent/otp/{id}`, `POST /agent/stop/{id}`
- `GET /agent/screenshot/{id}` (live browser frame)
- Model routing by name: `grok-*` → xAI (key), `gpt/o1/o3/o4` → OpenAI (key),
  else → local Ollama. Lists via `POST /agent/{xai,openai}/models`.

---

## 3. Hard parts and how we solve them

### 3.1 Bundling the Python backend
- Freeze with **PyInstaller**: `pyinstaller --onedir --name backend run.py`
  (`--onedir` starts faster than `--onefile`; `--onefile` is one file but unpacks
  to temp on every launch).
- Needs hidden imports / collect-data for `uvicorn`, `pydantic`, `sqlalchemy`,
  `browser_use`, etc. — captured in a `.spec` file.
- Result: a `backend/` folder with `backend.exe` — **no Python required** on the
  user's machine.

### 3.2 Playwright Chromium
- Bundle the browser so the agent works offline-of-install:
  `PLAYWRIGHT_BROWSERS_PATH=0 && playwright install chromium` **before** running
  PyInstaller so the browser lands inside the package.
- At runtime set `PLAYWRIGHT_BROWSERS_PATH` to the packaged location.
- Cost: ~150–300 MB added to the app. The agent opens a **visible** Chromium
  window — expected and fine on desktop.

### 3.3 Writable paths (critical)
- Installed apps live in read-only dirs (e.g. `C:\Program Files`). The backend
  writes `flowwiseai.db`, `logs/`, `uploads/`.
- Solution: Electron passes its `app.getPath('userData')` to the backend via the
  env overrides the backend already supports:
  - `FLOWWISEAI_DATABASE_URL=sqlite+aiosqlite:///<userData>/flowwiseai.db`
  - `FLOWWISEAI_LOG_FILE=<userData>/logs/app.log`
  - `FLOWWISEAI_UPLOAD_DIR=<userData>/uploads`

### 3.4 Ollama (don't bundle)
- Ollama is a large, GPU-aware separate install — impractical to bundle.
- App behavior: probe `http://localhost:11434/api/tags`.
  - Present → populate local model list.
  - Absent → show "Install Ollama" prompt **or** steer the user to Grok/OpenAI
    (just needs an API key). The switchable-model requirement makes Ollama
    optional, which keeps first-run friction low.

### 3.5 Next.js renderer in Electron
- `next.config`: `output: 'export'` (App Router static export is supported on
  Next 13.4+, and our pages have no server actions/route handlers).
- `images.unoptimized: true` (no Image Optimization server in a static export).
- Load `out/` in Electron via a tiny in-process static server or a custom
  protocol (more robust than raw `file://` for client-side routing to `/agent`).

### 3.6 Distribution
- **Packager:** electron-builder (NSIS installer on Windows, dmg on macOS).
- **Code signing** (needed so "others" don't see scary warnings):
  - Windows: Authenticode cert (OV/EV) — paid.
  - macOS: Apple Developer ID + notarization ($99/yr).
- **Auto-update:** electron-updater pointed at GitHub Releases (or S3).
- **Size:** realistically 300–500 MB installed (Electron + Python + Chromium).

---

## 4. Phased plan

**Phase 1 — Agent console (web, local).** Build the `/agent` route in this Next.js
app: goal input, model picker (Ollama/Grok/OpenAI), live streaming terminal,
Approve/Deny bar, OTP input, stop. Runs against `python run.py` on :8000. *(This is
useful on its own and is the renderer the desktop app will wrap.)*

**Phase 2 — Electron dev shell.** Add Electron that, in dev, spawns `python run.py`,
waits for `/health`, and loads `next dev`. Wire preload/IPC, lifecycle, menus.

**Phase 3 — Freeze the backend.** PyInstaller `.spec` for the backend + bundled
Playwright Chromium. Switch Electron to launch `backend.exe` in prod.

**Phase 4 — Package & ship.** electron-builder config, static-export the renderer,
writable-path wiring, one-click installer. Test on a clean machine.

**Phase 5 — Polish for "others".** Code signing, auto-update, Ollama-missing UX,
first-run onboarding, crash logging.

---

## 5. Open decisions
- **Ship as one app, or keep the marketing landing page on the web** and make the
  desktop app open straight into the console? (Common pattern: website markets it,
  desktop app *is* the console with a lightweight home screen.)
- **PyInstaller `--onedir` vs `--onefile`** (startup speed vs single file).
- **Bundle Chromium vs download on first run** (installer size vs first-run wait).
- **Code-signing budget** for Windows/macOS (affects how clean install is for others).

---

## 6. Sources
- Nextron (Next.js + Electron): https://github.com/saltyshiomix/nextron
- Electron + Next.js without Nextron: https://prishusoft.com/blog/electron-nextjs-without-nextron
- Building an Electron app with Next.js (DoltHub): https://www.dolthub.com/blog/2024-09-11-building-an-electron-app-with-nextjs/
- Publishing Electron + Next.js: https://stronglytyped.uk/articles/building-publishing-desktop-applications-electron-nextjs
- Python sidecar pattern (FastAPI + desktop): https://medium.com/@tejanshsachdeva/from-works-on-my-machine-to-a-real-product-3800a3f5c59a
- FastAPI + Electron example: https://github.com/gnoviawan/fast-api-electron-js
- Playwright Python — bundling browsers: https://playwright.dev/python/docs/browsers
- Playwright + PyInstaller (PLAYWRIGHT_BROWSERS_PATH=0): https://github.com/microsoft/playwright-python/issues/1001

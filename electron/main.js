// Electron main process.
// Responsibilities:
//   1. Launch the local Python backend (FastAPI on :8000).
//   2. Open the window with the Next.js UI (dev: localhost:3000, prod: static export).
//   3. Tear the backend down cleanly on quit.
//
// Everything runs on the user's own machine: their backend, their browser
// sessions, their Ollama / API keys.

const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const http = require("http");
const fs = require("fs");
const { spawn, execSync } = require("child_process");
const { startStaticServer } = require("./static-server");

const isDev = !app.isPackaged || process.env.ELECTRON_DEV === "1";

const BACKEND_HOST = process.env.FLOWWISEAI_HOST || "127.0.0.1";
const BACKEND_PORT = Number(process.env.FLOWWISEAI_PORT || 8000);
const HEALTH_URL = `http://${BACKEND_HOST}:${BACKEND_PORT}/health`;

let mainWindow = null;
let backendProc = null;
let staticServer = null;

// ── Backend lifecycle ──────────────────────────────────────────────────────

function backendEnv() {
  // Point the backend's writable files at Electron's per-user data dir, since
  // an installed app's own folder is read-only.
  const dataDir = app.getPath("userData");
  fs.mkdirSync(path.join(dataDir, "logs"), { recursive: true });
  fs.mkdirSync(path.join(dataDir, "uploads"), { recursive: true });
  const env = {
    ...process.env,
    FLOWWISEAI_HOST: BACKEND_HOST,
    FLOWWISEAI_PORT: String(BACKEND_PORT),
    FLOWWISEAI_DEBUG: "false",
    FLOWWISEAI_DATABASE_URL: `sqlite+aiosqlite:///${path
      .join(dataDir, "flowwiseai.db")
      .replace(/\\/g, "/")}`,
    FLOWWISEAI_LOG_FILE: path.join(dataDir, "logs", "app.log"),
    FLOWWISEAI_UPLOAD_DIR: path.join(dataDir, "uploads"),
  };
  if (!isDev) {
    // The frozen backend ships Chromium inside the playwright package
    // (built with PLAYWRIGHT_BROWSERS_PATH=0), so point Playwright there.
    env.PLAYWRIGHT_BROWSERS_PATH = "0";
  }
  return env;
}

function startBackend() {
  const env = backendEnv();

  if (isDev) {
    // Dev: the agent backend runs as a separate project. By default we DON'T
    // spawn it — the app just connects to whatever is on :8000. To have Electron
    // launch it for you, point FLOWWISE_BACKEND_DIR at your backend folder
    // (and optionally FLOWWISE_PYTHON at its venv python).
    const backendDir = process.env.FLOWWISE_BACKEND_DIR;
    if (!backendDir || !fs.existsSync(backendDir)) {
      console.log(
        `[backend] dev: not spawning — expecting your backend on :${BACKEND_PORT}. ` +
          `(set FLOWWISE_BACKEND_DIR to auto-launch it)`,
      );
      return;
    }
    const python = process.env.FLOWWISE_PYTHON || "python";
    console.log(`[backend] dev spawn: ${python} run.py  (cwd=${backendDir})`);
    backendProc = spawn(python, ["run.py"], { cwd: backendDir, env });
  } else {
    // Prod: run the PyInstaller-frozen backend bundled under resources/.
    const exe = path.join(
      process.resourcesPath,
      "backend",
      process.platform === "win32" ? "backend.exe" : "backend",
    );
    if (!fs.existsSync(exe)) {
      console.warn(`[backend] bundled exe not found: ${exe} — UI will show offline`);
      return;
    }
    console.log(`[backend] prod spawn: ${exe}`);
    backendProc = spawn(exe, [], { cwd: path.dirname(exe), env });
  }

  backendProc.stdout?.on("data", (d) => console.log(`[backend] ${d.toString().trim()}`));
  backendProc.stderr?.on("data", (d) => console.error(`[backend] ${d.toString().trim()}`));
  backendProc.on("error", (err) => console.error(`[backend] spawn failed: ${err.message}`));
  backendProc.on("exit", (code) => console.log(`[backend] exited (${code})`));
}

function stopBackend() {
  if (!backendProc || backendProc.killed) return;
  const pid = backendProc.pid;
  try {
    if (process.platform === "win32") {
      // Kill the whole tree (uvicorn + Playwright Chromium children).
      execSync(`taskkill /pid ${pid} /T /F`, { stdio: "ignore" });
    } else {
      process.kill(-pid, "SIGTERM");
    }
  } catch {
    try {
      backendProc.kill("SIGKILL");
    } catch {
      /* ignore */
    }
  }
  backendProc = null;
}

function waitForBackend(timeoutMs = 40000) {
  const start = Date.now();
  return new Promise((resolve) => {
    const tick = () => {
      const req = http.get(HEALTH_URL, (res) => {
        res.destroy();
        resolve(res.statusCode === 200);
      });
      req.on("error", () => {
        if (Date.now() - start > timeoutMs) resolve(false);
        else setTimeout(tick, 700);
      });
    };
    tick();
  });
}

// ── Window ─────────────────────────────────────────────────────────────────

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: "#1c1917",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // Open external links in the system browser, not inside the app.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("http")) shell.openExternal(url);
    return { action: "deny" };
  });

  if (isDev) {
    await mainWindow.loadURL("http://localhost:3000");
    // Only auto-open DevTools when explicitly requested (FLOWWISE_DEVTOOLS=1).
    // You can always open it manually with F12 / Ctrl+Shift+I.
    if (process.env.FLOWWISE_DEVTOOLS === "1") {
      mainWindow.webContents.openDevTools({ mode: "detach" });
    }
  } else {
    staticServer = await startStaticServer(path.join(app.getAppPath(), "out"));
    await mainWindow.loadURL(staticServer.url);
  }

  mainWindow.once("ready-to-show", () => mainWindow.show());
}

// ── App lifecycle ──────────────────────────────────────────────────────────

app.whenReady().then(async () => {
  startBackend();
  // Don't block the window on the backend; the UI shows its own status and
  // degrades gracefully if the backend isn't up yet.
  waitForBackend().then((ok) =>
    console.log(ok ? "[backend] healthy" : "[backend] not reachable within timeout"),
  );
  await createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  stopBackend();
  if (staticServer?.server) staticServer.server.close();
  if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", stopBackend);
process.on("exit", stopBackend);

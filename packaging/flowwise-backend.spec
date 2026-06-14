# -*- mode: python ; coding: utf-8 -*-
#
# PyInstaller spec for the FlowWiseAI Python backend
# (FastAPI + uvicorn + browser-use + Playwright).
#
# Build via:  packaging/build-backend.bat
# Output:     dist-backend/backend/backend.exe   (onedir)
#
# NOTE: Freezing FastAPI/uvicorn/browser-use/Playwright is fiddly. This spec
# uses collect_all() for the tricky packages and collect_submodules('app') for
# the local application package (uvicorn loads it via the "app.main:app" string,
# which static analysis can't follow). Expect to add a hiddenimport or two on the
# first real build if you hit a ModuleNotFoundError at runtime.

import os
import sys
from PyInstaller.utils.hooks import collect_all, collect_submodules

# The backend lives in a separate project. Point FLOWWISE_BACKEND_DIR at its
# folder before building (build-backend.bat does this for you).
BACKEND_DIR = os.environ.get("FLOWWISE_BACKEND_DIR")
if not BACKEND_DIR:
    raise SystemExit(
        "Set FLOWWISE_BACKEND_DIR to your backend folder before building, e.g.\n"
        '    set "FLOWWISE_BACKEND_DIR=C:\\path\\to\\your\\backend"'
    )
BACKEND_DIR = os.path.normpath(BACKEND_DIR)
# Make the local `app` package importable so collect_submodules can find it.
sys.path.insert(0, BACKEND_DIR)

datas, binaries, hiddenimports = [], [], []

# Packages that ship data files / dynamic submodules and need full collection.
for pkg in [
    "uvicorn",
    "fastapi",
    "starlette",
    "pydantic",
    "pydantic_settings",
    "sqlalchemy",
    "aiosqlite",
    "structlog",
    "httpx",
    "anyio",
    "websockets",
    "multipart",          # python-multipart
    "aiofiles",
    "dotenv",             # python-dotenv
    "browser_use",
    "playwright",         # includes the driver + bundled browsers (with PLAYWRIGHT_BROWSERS_PATH=0)
]:
    try:
        d, b, h = collect_all(pkg)
        datas += d
        binaries += b
        hiddenimports += h
    except Exception as exc:  # keep going; a missing optional package isn't fatal here
        print(f"[spec] collect_all({pkg!r}) skipped: {exc}")

# The local application package, plus uvicorn's dynamically-imported workers.
hiddenimports += collect_submodules("app")
hiddenimports += [
    "uvicorn.loops.asyncio",
    "uvicorn.protocols.http.h11_impl",
    "uvicorn.protocols.websockets.websockets_impl",
    "uvicorn.lifespan.on",
    "uvicorn.lifespan.off",
    "aiosqlite",
    "sqlalchemy.dialects.sqlite",
]

a = Analysis(
    [os.path.join(BACKEND_DIR, "run.py")],
    pathex=[BACKEND_DIR],
    binaries=binaries,
    datas=datas,
    hiddenimports=hiddenimports,
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
)

pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name="backend",
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    console=True,            # keep a console so backend errors are visible during early testing
    disable_windowed_traceback=False,
)

coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=False,
    upx_exclude=[],
    name="backend",
)

@echo off
setlocal
title FlowWiseAI
cd /d "%~dp0"

rem ===================================================================
rem  FlowWiseAI - launcher (desktop UI)
rem
rem  Double-click to open the FlowWiseAI desktop app. The agent backend
rem  runs as a SEPARATE project on http://localhost:8000 - start that
rem  first if you want "Launch agent" to work. (Cloud + local models are
rem  all handled by that backend.)
rem
rem  Tip: to have this app auto-launch your backend too, set before running:
rem     set "FLOWWISE_BACKEND_DIR=C:\path\to\your\backend"
rem     set "FLOWWISE_PYTHON=C:\path\to\your\backend\.venv\Scripts\python.exe"
rem ===================================================================

echo.
echo   FlowWiseAI - starting
echo   =====================

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js not found. Install from https://nodejs.org/ and retry.
    pause
    exit /b 1
)

rem -- Free the UI dev port if a stale server is holding it --
for /f "tokens=5" %%a in ('netstat -aon ^| findstr /C:":3000 " ^| findstr "LISTENING"') do (
    echo   Freeing port 3000 (PID %%a)
    taskkill /F /PID %%a >nul 2>&1
)

rem -- Install UI dependencies the first time only --
if not exist "node_modules" (
    echo   Installing UI dependencies - one-time, can take a few minutes...
    call npm install
    if errorlevel 1 ( echo [ERROR] npm install failed. & pause & exit /b 1 )
) else (
    echo   UI dependencies ready.
)

rem -- Friendly check: is the agent backend up? --
curl -s -o nul -m 3 http://localhost:8000/health
if errorlevel 1 (
    echo   [note] Agent backend not detected on :8000. The app will open and show
    echo          "Backend offline" - start your backend to use "Launch agent".
) else (
    echo   Agent backend detected on :8000.
)

echo.
echo   Opening FlowWiseAI... close the app window to stop it.
echo.
call npm run electron:dev

echo.
echo   FlowWiseAI closed.
pause

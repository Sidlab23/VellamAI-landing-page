@echo off
setlocal
title FlowWiseAI - Build backend (PyInstaller)
cd /d "%~dp0.."
set "ROOT=%CD%"

echo ==================================================
echo    Freezing the FlowWiseAI backend into an .exe
echo ==================================================
echo.

if "%FLOWWISE_BACKEND_DIR%"=="" (
    echo [ERROR] FLOWWISE_BACKEND_DIR is not set.
    echo Point it at your backend folder first, e.g.:
    echo     set "FLOWWISE_BACKEND_DIR=C:\path\to\your\backend"
    echo then re-run this file.
    pause
    exit /b 1
)

set "BACKEND=%FLOWWISE_BACKEND_DIR%"
set "VENV_PY=%BACKEND%\.venv\Scripts\python.exe"

if not exist "%VENV_PY%" (
    echo [ERROR] Backend virtual environment not found:
    echo         %VENV_PY%
    echo Create it in your backend folder first:
    echo     python -m venv .venv ^&^& .venv\Scripts\python -m pip install -r requirements.txt
    pause
    exit /b 1
)

echo [1/3] Installing PyInstaller into the backend venv...
"%VENV_PY%" -m pip install pyinstaller
if errorlevel 1 ( echo [ERROR] Could not install PyInstaller. & pause & exit /b 1 )

echo.
echo [2/3] Installing Chromium INTO the package so it ships with the app...
rem PLAYWRIGHT_BROWSERS_PATH=0 puts the browser inside the playwright package,
rem which collect_all('playwright') then bundles into the frozen output.
set "PLAYWRIGHT_BROWSERS_PATH=0"
"%VENV_PY%" -m playwright install chromium
if errorlevel 1 ( echo [WARN] Chromium install reported an error - continuing. )

echo.
echo [3/3] Running PyInstaller...
"%VENV_PY%" -m PyInstaller --noconfirm --clean ^
    --distpath "%ROOT%\dist-backend" ^
    --workpath "%ROOT%\build-backend-tmp" ^
    "%ROOT%\packaging\flowwise-backend.spec"
if errorlevel 1 ( echo [ERROR] PyInstaller build failed. & pause & exit /b 1 )

echo.
echo Done. Frozen backend at:  dist-backend\backend\backend.exe
echo You can now build the installer with "Build Installer.bat".
echo.

@echo off
setlocal
title FlowWiseAI - Build Installer
cd /d "%~dp0"

echo ==================================================
echo    Building the FlowWiseAI desktop installer
echo ==================================================
echo.
echo This produces a standalone installer you can give to other people.
echo Each person installs it and runs everything locally (their own Ollama /
echo API keys / browser sessions). No server required.
echo.
echo Requires FLOWWISE_BACKEND_DIR to point at your backend folder, e.g.:
echo     set "FLOWWISE_BACKEND_DIR=C:\path\to\your\backend"
echo.

echo [Step 1/2] Freezing the Python backend (PyInstaller)...
call "%~dp0packaging\build-backend.bat"
if errorlevel 1 (
    echo.
    echo [ERROR] Backend build failed - see messages above.
    pause
    exit /b 1
)

echo.
echo [Step 2/2] Building the desktop app + installer (electron-builder)...
call npm run dist
if errorlevel 1 (
    echo.
    echo [ERROR] Installer build failed - see messages above.
    pause
    exit /b 1
)

echo.
echo Done. Find the installer in:  dist-installer\
echo.
pause

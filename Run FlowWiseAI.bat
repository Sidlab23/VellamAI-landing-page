@echo off
setlocal
title FlowWiseAI Landing Page
cd /d "%~dp0"

echo ==================================================
echo    FlowWiseAI Landing Page - Dev Server
echo ==================================================
echo.

REM --- Make sure Node.js is available ---
where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js was not found on your PATH.
  echo Install it from https://nodejs.org/ then run this file again.
  echo.
  pause
  exit /b 1
)

REM --- Install dependencies the first time only ---
if not exist "node_modules" (
  echo Installing dependencies for the first time. This can take a minute...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] npm install failed. See the messages above.
    pause
    exit /b 1
  )
  echo.
)

echo Starting the dev server at http://localhost:3000
echo Your browser will open automatically in a few seconds.
echo Keep this window open while you work; close it to stop the server.
echo.

REM --- Open the browser after a short delay, then run the server ---
start "" cmd /c "timeout /t 5 >nul & start "" http://localhost:3000"
call npm run dev

echo.
echo Server stopped.
pause

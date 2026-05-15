@echo off
title PrintCraft 3D - Development Server
color 0A

echo.
echo ========================================
echo    PrintCraft 3D E-commerce Website
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo [2/3] Installing dependencies (if needed)...
if not exist "node_modules" (
    echo Installing packages...
    call npm install
) else (
    echo Dependencies already installed.
)

echo.
echo [3/3] Starting development server...
echo.
echo URL: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

start http://localhost:3000

npm run dev

pause
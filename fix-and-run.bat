@echo off
title Fix PrintCraft - Next.js SWC
color 0A

echo ========================================
echo    Fixing Next.js SWC Binary
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Removing broken SWC binary...
rd /s /q "node_modules\@next\swc-win32-x64-msvc" 2>nul
echo Done.

echo.
echo [2/3] Installing fresh SWC binary...
npm install @next/swc-win32-x64-msvc --force

echo.
echo [3/3] Starting dev server...
echo.
echo URL: http://localhost:3000
echo.

start http://localhost:3000
npm run dev

pause
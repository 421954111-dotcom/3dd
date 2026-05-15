@echo off
title Fix PrintCraft Build - Next.js SWC
color 0A

cd /d "%~dp0"

echo ========================================
echo    Fixing Next.js SWC + Rebuild
echo ========================================
echo.

echo [1/4] Removing broken SWC binary...
rd /s /q "node_modules\@next\swc-win32-x64-msvc" 2>nul
echo Done.

echo.
echo [2/4] Installing fresh SWC binary...
npm install @next/swc-win32-x64-msvc --force

echo.
echo [3/4] Cleaning .next folder...
rd /s /q ".next" 2>nul
echo Done.

echo.
echo [4/4] Running production build...
echo.
npm run build

echo.
echo Build complete. Press any key to exit...
pause >nul
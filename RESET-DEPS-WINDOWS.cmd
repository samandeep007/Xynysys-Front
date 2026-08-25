@echo off
setlocal
cd /d "%~dp0"
echo [Xynysys] Removing stale dependency and Vite caches...
if exist node_modules rmdir /s /q node_modules
if exist apps\web\node_modules rmdir /s /q apps\web\node_modules
if exist apps\web\node_modules\.vite rmdir /s /q apps\web\node_modules\.vite
if exist node_modules\.vite rmdir /s /q node_modules\.vite
if exist package-lock.json del /f /q package-lock.json

echo [Xynysys] Installing the exact dependency graph...
call npm install
if errorlevel 1 goto :fail

echo [Xynysys] Starting Vite...
call npm run dev
exit /b %errorlevel%

:fail
echo.
echo Installation failed. Check the npm error above.
exit /b 1

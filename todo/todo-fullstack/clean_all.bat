@echo off
setlocal

set "ROOT=%~dp0"
set "SERVER=%ROOT%server"
set "CLIENT=%ROOT%client"

echo ==========================================
echo Cleaning all Node/Vite runtimes...
echo ROOT: %ROOT%
echo ==========================================

REM (Optional) stop node first to avoid locked files
echo Killing node processes (to avoid file locks)...
taskkill /F /IM node.exe >nul 2>&1

REM ---- SERVER CLEAN ----
if exist "%SERVER%\node_modules" (
  echo Removing server\node_modules...
  rmdir /s /q "%SERVER%\node_modules"
)

if exist "%SERVER%\package-lock.json" (
  echo Removing server\package-lock.json...
  del /f /q "%SERVER%\package-lock.json"
)

REM ---- CLIENT CLEAN ----
if exist "%CLIENT%\node_modules" (
  echo Removing client\node_modules...
  rmdir /s /q "%CLIENT%\node_modules"
)

if exist "%CLIENT%\package-lock.json" (
  echo Removing client\package-lock.json...
  del /f /q "%CLIENT%\package-lock.json"
)

if exist "%CLIENT%\.vite" (
  echo Removing client\.vite cache...
  rmdir /s /q "%CLIENT%\.vite"
)

echo ==========================================
echo Cleanup complete.
echo ==========================================
pause
endlocal

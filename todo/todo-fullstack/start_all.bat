@echo off
setlocal

REM Normalize root folder (no weird trailing issues)
set "ROOT=%~dp0"
for %%I in ("%ROOT%.") do set "ROOT=%%~fI"

set "SERVER=%ROOT%\server"
set "CLIENT=%ROOT%\client"

echo ==========================================
echo Starting To-Do Fullstack App
echo ROOT  : %ROOT%
echo SERVER: %SERVER%
echo CLIENT: %CLIENT%
echo ==========================================

REM Safety checks
if not exist "%SERVER%\package.json" (
  echo ERROR: server\package.json not found at "%SERVER%"
  pause
  exit /b 1
)

if not exist "%CLIENT%\package.json" (
  echo ERROR: client\package.json not found at "%CLIENT%"
  pause
  exit /b 1
)

REM Start SERVER
start "Todo Server" cmd /k "cd /d ""%SERVER%"" && echo [SERVER] Installing deps if needed... && if not exist node_modules npm install && echo [SERVER] Starting... && npm run dev"

REM Small delay
timeout /t 2 >nul

REM Start CLIENT
start "Todo Client" cmd /k "cd /d ""%CLIENT%"" && echo [CLIENT] Installing deps if needed... && if not exist node_modules npm install && echo [CLIENT] Starting... && npm run dev"


REM Wait a bit, then open browser to frontend
timeout /t 5 >nul
start "" "http://localhost:5173/"

echo ==========================================
echo Server: http://localhost:4000
echo Client: http://localhost:5173
echo ==========================================
endlocal

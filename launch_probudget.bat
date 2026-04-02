@echo off
echo Starting ProBudget Premium...
echo.
if not exist node_modules (
    echo [1/2] Installing dependencies (this may take a minute)...
    call npm install
)
echo [2/3] Starting Backend Server...
start /b node server/app.js
echo.
echo [3/3] Launching React Dev Server...
echo.
echo IMPORTANT: Keep this window open while using the app!
echo.
call npm run dev
pause

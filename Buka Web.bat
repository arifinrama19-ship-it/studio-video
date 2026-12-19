@echo off
title Studio Video
cd /d "%~dp0"
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:8801/"
python -m http.server 8801 --bind 127.0.0.1
if errorlevel 1 (
  echo.
  echo Tidak bisa jalan. Pastikan Python terpasang, atau buka index.html langsung.
  pause
)

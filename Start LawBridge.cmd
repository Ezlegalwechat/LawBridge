@echo off
cd /d "%~dp0"
echo Open http://127.0.0.1:8077 in your browser. Keep this window open.
runtime\python.exe app.py
pause

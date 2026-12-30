@echo off
setlocal
cd /d "%~dp0"
if exist "runtime\python.exe" (
  "runtime\python.exe" local_ai.py
) else (
  ".venv\Scripts\python.exe" local_ai.py
)
pause

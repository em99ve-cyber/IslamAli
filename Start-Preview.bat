@echo off
cd /d "%~dp0"
echo Keep this window open. Open the Portfolio preview address printed below.
where node >nul 2>nul
if %errorlevel% equ 0 (
  node preview.cjs
) else (
  "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" preview.cjs
)
pause

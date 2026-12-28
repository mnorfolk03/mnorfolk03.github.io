@echo off
cd /d "%~dp0.."
if exist ".tools\hugo.exe" (
    ".tools\hugo.exe" %*
) else (
    hugo %*
)
exit /b %errorlevel%

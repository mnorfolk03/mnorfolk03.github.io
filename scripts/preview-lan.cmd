@echo off
setlocal
cd /d "%~dp0.."
set "previewIP="
for /f "delims=" %%i in ('powershell.exe -NoProfile -Command "Get-NetIPConfiguration | Where-Object { $_.NetAdapter.HardwareInterface -and $_.IPv4DefaultGateway } | Sort-Object { $_.NetIPv4Interface.InterfaceMetric } | Select-Object -First 1 -ExpandProperty IPv4Address | Select-Object -First 1 -ExpandProperty IPAddress"') do set "previewIP=%%i"
if not defined previewIP (
    echo No active Ethernet or Wi-Fi connection found.
    exit /b 1
)
echo Open http://%previewIP%:1314/ on the same network. Drafts are visible while this preview runs.
call scripts\hugo.cmd server --buildDrafts --bind %previewIP% --port 1314 --baseURL http://%previewIP%:1314/ --renderToMemory

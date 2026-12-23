@echo off
setlocal
title Menna Ismail - translation tools (localhost:8080)
cd /d "%~dp0"

echo.
echo   Menna Ismail - translation tools, on this computer only
echo   =====================================================
echo.

set "PY="
where python >nul 2>nul
if not errorlevel 1 set "PY=python"
if not defined PY (
  where py >nul 2>nul
  if not errorlevel 1 set "PY=py"
)
if not defined PY goto nopython

"%PY%" -c "import sys; raise SystemExit(0 if sys.version_info[0] == 3 else 1)" >nul 2>nul
if errorlevel 1 goto nopython

rem Is something already using port 8080?
"%PY%" -c "import socket,sys; s=socket.socket(); r=s.connect_ex(('127.0.0.1',8080)); s.close(); sys.exit(0 if r else 1)" >nul 2>nul
if errorlevel 1 goto portbusy

echo   CAT tools:  http://localhost:8080/cat/
echo   Subtitles:  http://localhost:8080/subtitles/
echo.
echo   Keep this black window open while you work.
echo   Closing it stops the server. Your work is already saved in the
echo   browser, so nothing is lost; run start.bat again to come back.
echo.
start "" /min cmd /c "timeout /t 3 >nul & explorer http://localhost:8080/cat/"
"%PY%" -m http.server 8080 --bind 127.0.0.1
echo.
echo   Server stopped. You can close this window.
pause
exit /b 0

:portbusy
echo   The server could not start: something is already using port 8080.
echo.
echo   Close the other program or the other black window using it, then run
echo   start.bat again.
echo.
echo   Do NOT change the port number. The browser keeps your work for
echo   http://localhost:8080 exactly, including the number after the colon;
echo   at another number the tools would open looking empty.
echo.
pause
exit /b 1

:nopython
echo   Python is not installed on this computer, or Windows cannot find it.
echo.
echo   To install it:
echo     1. Open https://www.python.org/downloads/ in your browser.
echo     2. Download Python for Windows and run the installer.
echo     3. On the first screen tick Add python.exe to PATH, then Install Now.
echo     4. Run start.bat again.
echo.
echo   If you already use Visual Studio Code, you can skip Python:
echo     1. Install the Live Server extension by Ritwick Dey.
echo     2. Open this folder in VS Code.
echo     3. In Settings, set Live Server - Port to 8080.
echo     4. Start Live Server, then open http://localhost:8080/cat/
echo        Use localhost, not 127.0.0.1: the browser treats them as two
echo        different addresses, and your saved work would not be at the other.
echo.
pause
exit /b 1

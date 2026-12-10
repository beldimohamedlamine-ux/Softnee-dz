@echo off
setlocal
title Softneer - Serveur Local
cd /d "%~dp0"

set "NODE_BIN=node"
where node >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\nodejs\node.exe" (
    set "NODE_BIN=C:\Program Files\nodejs\node.exe"
  ) else (
    echo [ERREUR] Node.js n'est pas detecte dans le PATH.
    echo Installez Node.js depuis https://nodejs.org puis relancez ce script.
    pause
    exit /b 1
  )
)

echo ============================================================
echo   SOFTNEER - Serveur local en cours d'execution
echo   URL : http://127.0.0.1:4173/
echo   Appuyez sur Ctrl+C ou fermez cette fenetre pour arreter.
echo ============================================================
echo.

if not defined SOFTNEER_NO_BROWSER (
  start "" /b cmd /c "ping 127.0.0.1 -n 2 >nul & start http://127.0.0.1:4173/"
)

"%NODE_BIN%" "scripts\dev-server.mjs"

if errorlevel 1 (
  echo.
  echo [ERREUR] Le serveur s'est arrete avec une erreur.
  pause
)

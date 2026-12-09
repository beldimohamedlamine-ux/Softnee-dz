@echo off
chcp 65001 >nul
title Softneer — Serveur Local
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo [ERREUR] Node.js n'est pas detecte dans le PATH.
  echo Installez Node.js depuis https://nodejs.org puis relancez ce script.
  pause
  exit /b 1
)

echo ============================================================
echo   SOFTNEER — Demarrage du serveur local
echo   URL : http://127.0.0.1:4173/
echo   Appuyez sur Ctrl+C pour arreter le serveur.
echo ============================================================
echo.

start "" /b cmd /c "timeout /t 1 /nobreak >nul & start http://127.0.0.1:4173/"
node "scripts\dev-server.mjs"

if errorlevel 1 (
  echo.
  echo [ERREUR] Le serveur s'est arrete de maniere inattendue.
  pause
)

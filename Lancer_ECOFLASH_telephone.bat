@echo off
chcp 65001 >nul
cd /d "%~dp0"
title EcoFlash - serveur telephone
node serve.mjs
pause

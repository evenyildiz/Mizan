@echo off
rem Keto: cift tikla, uygulama tarayicida acilir. Kapatmak icin bu pencereyi kapat.
cd /d "%~dp0app"
if not exist node_modules call npm install
call npm run dev -- --open

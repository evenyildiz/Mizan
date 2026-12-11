@echo off
rem Keto: cift tikla, uygulama tarayicida acilir. Kapatmak icin bu pencereyi kapat.
title Keto
cd /d "%~dp0app"

rem Keto zaten aciksa sadece tarayicida goster.
netstat -ano | findstr /r /c:":5173 .*LISTENING" >nul
if %errorlevel%==0 (
  echo Keto zaten acik, tarayicida gosteriliyor...
  start "" http://localhost:5173
  timeout /t 3 >nul
  exit /b 0
)

if not exist node_modules (
  echo Ilk acilis: gerekli dosyalar kuruluyor, biraz surebilir...
  call npm install
  if errorlevel 1 goto hata
)

echo Keto aciliyor... Bu pencere acik kaldikca Keto calisir.
call npm run dev -- --port 5173 --strictPort --open
if errorlevel 1 goto hata
exit /b 0

:hata
echo.
echo Bir sorun cikti. Bu pencerenin ekran goruntusunu Claude'a gonder.
pause

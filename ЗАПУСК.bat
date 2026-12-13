@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Hollygraf — запуск
echo.
echo  Hollygraf: запускаю сервер для телефону (Expo Go)...
echo  Не закривайте це вікно, поки користуєтесь додатком.
echo.
call npx expo start --port 8082
pause
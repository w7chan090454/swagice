@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo   Nongice profile site
echo   เปิด http://localhost:8000
echo   ปิดหน้าต่างนี้เพื่อหยุดเซิร์ฟเวอร์
echo.
start "" http://localhost:8000
py -3.14 -m http.server 8000 2>nul
if errorlevel 1 python -m http.server 8000
pause

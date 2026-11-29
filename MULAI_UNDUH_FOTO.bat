@echo off
chcp 65001 >nul
title Animal Explorer - Pencarian Foto Satwa
cd /d "%~dp0"

echo ================================================
echo   ANIMAL EXPLORER INDONESIA - PENCARIAN FOTO
echo ================================================
echo.
echo Pastikan komputer terhubung ke internet.
echo Foto dicari dari Wikimedia Commons.
echo.

where py >nul 2>&1
if %errorlevel%==0 (
    py -3 -u download_photos.py
) else (
    where python >nul 2>&1
    if %errorlevel%==0 (
        python -u download_photos.py
    ) else (
        echo Python 3 belum terpasang atau belum masuk PATH.
        echo Unduh Python dari https://www.python.org/downloads/
        echo Saat instalasi, centang "Add Python to PATH".
    )
)

echo.
echo Proses selesai. Periksa photo_credits.csv untuk sumber dan lisensi foto.
pause

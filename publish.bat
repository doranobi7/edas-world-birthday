@echo off
title Publishing Eda's World to GitHub
echo ======================================================
echo    Publishing Eda's World to GitHub...
echo ======================================================
echo.
cd /d "C:\Users\Utsav Raj\.gemini\antigravity\scratch\edas-world"
"C:\Users\Utsav Raj\AppData\Local\github-copilot-git-2.56.1-ed288e8bd0f6c2e5457ed05af4539e7a89ddc665f1099f69fb1db652f442b5c7\cmd\git.exe" push -u origin main
echo.
echo ======================================================
echo    Finished! You can close this window now.
echo ======================================================
pause

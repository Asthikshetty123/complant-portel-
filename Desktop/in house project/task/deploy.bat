@echo off
REM Deployment script for Sensokart Ecommerce Platform
REM This script helps you deploy updates to your GitHub Pages site

echo Starting deployment of Sensokart Ecommerce Platform...

REM Add all changes
git add .

REM Commit with timestamp
echo Enter commit message (or press Enter for default):
set /p commit_message=""

if "%commit_message%"=="" (
    for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
    set "YY=%dt:~0,4%" & set "MM=%dt:~4,2%" & set "DD=%dt:~6,2%"
    set "HR=%dt:~8,2%" & set "MN=%dt:~10,2%" & set "SC=%dt:~12,2%"
    set "commit_message=Update site - %YY%-%MM%-%DD% %HR%:%MN%:%SC%"
)

git commit -m "%commit_message%"

REM Push to GitHub
echo Pushing to GitHub...
git push origin main

echo Deployment complete!
echo Your site will be available at: https://Asthikshetty123.github.io/tesk/
echo Note: It may take a few minutes for changes to appear live.
pause
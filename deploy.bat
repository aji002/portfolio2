@echo off
echo ========================================
echo Portfolio Deployment Helper
echo ========================================
echo.

echo Step 1: Building the project...
call npm run build

if %errorlevel% neq 0 (
    echo Build failed! Please check the errors above.
    pause
    exit /b 1
)

echo.
echo Build successful! ✓
echo.
echo ========================================
echo Deployment Options:
echo ========================================
echo.
echo 1. Vercel (Recommended - Easiest)
echo    - Install: npm install -g vercel
echo    - Deploy: vercel
echo.
echo 2. Netlify
echo    - Install: npm install -g netlify-cli
echo    - Deploy: netlify deploy --prod
echo.
echo 3. GitHub Pages
echo    - Follow instructions in DEPLOYMENT.md
echo.
echo ========================================
echo.
echo Your build is ready in the 'dist' folder!
echo You can upload the 'dist' folder contents to any static hosting service.
echo.
pause


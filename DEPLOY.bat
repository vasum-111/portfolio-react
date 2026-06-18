@echo off
echo ========================================
echo  Vasu Mekala Portfolio — React Build
echo ========================================

echo.
echo [1/3] Installing dependencies...
call npm install --legacy-peer-deps
if errorlevel 1 (echo ERROR: npm install failed && pause && exit /b 1)

echo.
echo [2/3] Building...
call node build.mjs
if errorlevel 1 (echo ERROR: build failed && pause && exit /b 1)

echo.
echo [3/3] Deploying to Vercel...
echo  - Make sure you have: npm install -g vercel
echo  - Run: vercel --prod  (from this folder)
echo.
echo ========================================
echo  Build complete! dist\ folder is ready.
echo  To deploy: cd to this folder, run: vercel --prod
echo ========================================
pause

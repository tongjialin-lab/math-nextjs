@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==========================================
echo   数学学习网站 - 一键更新部署
echo ==========================================
echo.

echo [1/3] 构建网站...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo 构建失败，请检查错误信息
    pause
    exit /b 1
)
echo 构建完成！

echo.
echo [2/3] 提交并推送源码到 GitHub...
git add src/data/ .github/workflows/deploy.yml deploy.bat package.json
git commit -m "update: site content update" 2>nul
git push origin main

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo 推送失败，重试中...
    git push origin main
)

echo.
echo [3/3] GitHub Actions 将自动部署...
echo.

echo ==========================================
echo 推送完成！GitHub Actions 会自动构建部署
echo 约 1-2 分钟后生效：
echo https://tongjialin-lab.github.io/math-nextjs/
echo.
echo 也可手动查看 Actions 状态：
echo https://github.com/tongjialin-lab/math-nextjs/actions
echo ==========================================
pause

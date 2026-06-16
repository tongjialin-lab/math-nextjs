@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==========================================
echo   数学学习网站 - 一键部署到 GitHub Pages
echo ==========================================
echo.

echo [1/4] 构建网站...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo 构建失败，请检查错误信息
    pause
    exit /b 1
)
echo 构建完成！

echo.
echo [2/4] 准备部署文件...
git add -f out
git commit -m "build: output static files" 2>nul

echo [3/4] 推送到 gh-pages 分支...
git subtree push --prefix=out origin gh-pages

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ==========================================
    echo 推送失败，可能是网络问题。重试中...
    echo ==========================================
    git subtree push --prefix=out origin gh-pages
)

echo.
echo [4/4] 清理并推送 main 分支更新...
git reset HEAD~1 --soft 2>nul
git reset HEAD out 2>nul

echo.
echo ==========================================
echo 部署完成！
echo.
echo 如果还没设置 GitHub Pages：
echo 1. 打开 https://github.com/tongjialin-lab/math-nextjs/settings/pages
echo 2. Source 选 "Deploy from a branch"
echo 3. Branch 选 "gh-pages"，目录 "/ (root)"
echo 4. 点 Save
echo.
echo 网站地址：https://tongjialin-lab.github.io/math-nextjs/
echo ==========================================
pause

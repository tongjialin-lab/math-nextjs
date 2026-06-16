@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================
echo   数学学习网站 - 推送代码到 GitHub
echo ========================================
echo.
echo 请确保已在 GitHub 创建仓库：
echo   https://github.com/tongjialin-lab/math-nextjs
echo.
echo [1/2] 设置远程仓库...
git remote remove origin 2>nul
git remote add origin https://github.com/tongjialin-lab/math-nextjs.git
echo [2/2] 推送代码...
echo 提示：如果弹出登录窗口，请登录后继续。
git push -u origin main
echo.
echo ========================================
echo 推送完成！接下来手动操作：
echo 1. 打开 https://github.com/tongjialin-lab/math-nextjs/settings/pages
echo 2. Source 选 GitHub Actions
echo 3. 创建 .github/workflows/deploy.yml (已在项目中)
echo.
echo 网站将部署到：
echo   https://tongjialin-lab.github.io/math-nextjs/
echo ========================================
pause

@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================
echo   数学学习网站 - 部署到 GitHub Pages
echo ========================================
echo.
echo 即将推送代码（包含 GitHub Actions 部署配置）
echo.
echo [1/2] 提交更新...
git add -A
git commit -m "update: deploy workflow" 2>nul
echo [2/2] 推送代码到 GitHub...
echo 提示：如果弹出登录窗口，请登录后继续。
echo.
git push origin main
echo.
echo ========================================
echo 推送完成！
echo.
echo 接下来需要手动操作（仅需一次）：
echo.
echo 1. 打开：
echo    https://github.com/tongjialin-lab/math-nextjs/settings/pages
echo.
echo 2. 在 Build and deployment 区域：
echo    - Source 选择 "GitHub Actions"
echo    （不是 Deploy from a branch！）
echo.
echo 3. 保存后，GitHub Actions 会自动构建并部署 out/ 目录
echo    等待约 1-2 分钟后访问：
echo.
echo    https://tongjialin-lab.github.io/math-nextjs/
echo ========================================
pause

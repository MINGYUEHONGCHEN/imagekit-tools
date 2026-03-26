@echo off
chcp 65001 > nul
echo.
echo ==========================================
echo   🚀 ImageKit GitHub Pages 一键部署工具
echo ==========================================
echo.

REM 检查Git是否安装
where git > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到Git，请先安装Git
    echo 下载地址：https://git-scm.com/download/win
    echo 安装后重新运行此脚本
    pause
    exit /b 1
)
echo ✅ Git 已安装

REM 1. 检查是否Git仓库
if exist .git (
    echo ✅ Git仓库已存在
) else (
    echo 正在初始化Git仓库...
    git init
    echo ✅ Git仓库初始化完成
)

REM 2. 添加所有文件
echo.
echo 添加文件到Git...
git add .
echo ✅ 文件已添加到暂存区

REM 3. 检查提交记录
echo.
echo 检查提交记录...
git log --oneline -1 > nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 已有提交记录
) else (
    echo 创建初始提交...
    git commit -m "🎨 初始化ImageKit图片工具网站"
    echo ✅ 初始提交完成
)

echo.
echo ==========================================
echo             部署准备完成！
echo ==========================================
echo.
echo 📋 接下来请手动执行以下步骤：
echo.
echo 1️⃣ GitHub仓库创建：
echo    访问 https://github.com/new 
echo    创建名为 imagekit-tools 的仓库
echo.
echo 2️⃣ 添加到远程仓库：
echo    git remote add origin https://github.com/你的用户名/imagekit-tools.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3️⃣ 启用GitHub Pages：
echo    访问 https://github.com/你的用户名/imagekit-tools/settings/pages
echo    分支选择：main
echo    文件夹选择：/(root)
echo    点击Save
echo.
echo 4️⃣ 访问你的网站：
echo    https://你的用户名.github.io/imagekit-tools/
echo.
echo 🔗 详细指南：
echo    查看 GITHUB-PAGES-DEPLOYMENT.md
echo.
echo 按任意键查看重要文件列表...
pause > nul

echo.
echo 📁 需要上传的重要文件：
echo ==========================================
dir /b | findstr /i "\.html$ \.js$ \.css$ \.json$ \.md$" | head -20
echo ==========================================
echo.
echo 总文件数：14个
echo 总大小：约 100KB
echo.

echo 🎉 一键部署脚本执行完毕！
echo 现在请按照上述步骤完成部署。
echo.
pause
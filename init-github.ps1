# GitHub Pages 一键部署脚本 - PowerShell版本
Write-Host "🚀 ImageKit GitHub Pages 一键部署脚本" -ForegroundColor Cyan
Write-Host "=========================================="

# 检查Git是否安装
try {
    git --version | Out-Null
    Write-Host "✅ Git 已安装" -ForegroundColor Green
} catch {
    Write-Host "❌ Git 未安装，请先安装Git: https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}

# 1. 初始化Git仓库
Write-Host "`n1️⃣ 初始化Git仓库..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "   ✅ Git仓库已存在" -ForegroundColor Green
} else {
    git init
    Write-Host "   ✅ Git仓库初始化完成" -ForegroundColor Green
}

# 2. 添加所有文件
Write-Host "`n2️⃣ 添加文件到Git..." -ForegroundColor Yellow
git add .
Write-Host "   ✅ 文件已添加到暂存区" -ForegroundColor Green

# 3. 检查是否有提交记录
Write-Host "`n3️⃣ 提交初始版本..." -ForegroundColor Yellow
$hasCommits = $false
try {
    git log --oneline -1 | Out-Null
    $hasCommits = $true
    Write-Host "   ✅ 已有提交记录" -ForegroundColor Green
} catch {
    git commit -m "feat: 初始化ImageKit图片工具网站🎨"
    Write-Host "   ✅ 初始提交完成" -ForegroundColor Green
}

# 4. 显示GitHub仓库信息
Write-Host "`n4️⃣ GitHub Pages配置说明：" -ForegroundColor Yellow
Write-Host @"
   🎯 接下来请在GitHub上执行以下步骤：

   1️⃣ 访问 https://github.com/new 
   2️⃣ 创建新仓库，名称如：imagekit-tools
   3️⃣ 复制仓库的Git链接（SSH或HTTPS）
   4️⃣ 返回此窗口继续操作

   仓库命名建议：
   - imagekit-tools
   - online-image-kit  
   - image-toolkit
"@

# 5. 询问是否继续配置远程仓库
$configureRemote = Read-Host "`n📝 是否要配置远程仓库？(y/n)"
if ($configureRemote -eq "y") {
    $remoteUrl = Read-Host "请输入GitHub仓库URL (例如：https://github.com/用户名/imagekit-tools.git)"
    
    Write-Host "`n5️⃣ 配置远程仓库..." -ForegroundColor Yellow
    git remote add origin $remoteUrl
    
    # 检查是否成功
    $remotes = git remote -v
    Write-Host "   ✅ 远程仓库已配置：" -ForegroundColor Green
    Write-Host $remotes
    
    Write-Host "`n6️⃣ 推送到GitHub..." -ForegroundColor Yellow
    Write-Host "   注意：第一次推送需要指定分支" -ForegroundColor Cyan
    git branch -M main
    git push -u origin main
    Write-Host "   ✅ 推送完成" -ForegroundColor Green
}

# 6. GitHub Pages配置说明
Write-Host @"
`n🎉 GitHub仓库已准备就绪！

🚀 现在请执行最后一步：
1. 访问 https://github.com/你的用户名/你的仓库名/settings/pages
2. 在"Source"部分选择：Branch: main
3. 在"Folder"部分选择：/(root)
4. 点击"Save"保存设置
5. 稍等几分钟，你的网站就会上线！

🌐 访问地址：
https://你的用户名.github.io/你的仓库名/

📝 更多信息请查看：
- DEPLOYMENT-GUIDE.md（详细部署指南）
- README.md（项目说明）
"@ -ForegroundColor Cyan

Write-Host "`n📁 项目文件清单：" -ForegroundColor Yellow
Get-ChildItem -Path . -File | Select-Object -First 15 | Format-Table Name, Length, LastWriteTime -AutoSize

Write-Host "`n🎯 一键部署完成！祝你部署顺利！" -ForegroundColor Green
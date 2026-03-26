#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔄 开始优化图片工具网站资源...');

// 读取原始HTML文件
const htmlPath = path.join(__dirname, 'index.html');
let htmlContent = fs.readFileSync(htmlPath, 'utf8');

console.log(`📄 原始HTML大小: ${htmlContent.length.toLocaleString()} 字符`);

// 1. 移除开发注释
htmlContent = htmlContent.replace(/<!--[\s\S]*?-->/g, '');
console.log('✅ 移除了HTML注释');

// 2. 压缩CSS - 移除多余空白和换行
const cssRegex = /<style>([\s\S]*?)<\/style>/g;
htmlContent = htmlContent.replace(cssRegex, (match, css) => {
  const compressedCSS = css
    .replace(/\s+/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\{\s*/g, '{')
    .replace(/\s*\}\s*/g, '}')
    .replace(/\s*:\s*/g, ':')
    .replace(/\s*;\s*/g, ';')
    .replace(/\s*,\s*/g, ',')
    .trim();
  return `<style>${compressedCSS}</style>`;
});
console.log('✅ 压缩了CSS代码');

// 3. 压缩JavaScript - 移除注释和多余空白
const jsRegex = /<script>([\s\S]*?)<\/script>/g;
htmlContent = htmlContent.replace(jsRegex, (match, js) => {
  const compressedJS = js
    .replace(/\/\/.*$/gm, '')  // 移除单行注释
    .replace(/\/\*[\s\S]*?\*\//g, '')  // 移除多行注释
    .replace(/\s+/g, ' ')  // 将多个空格换为一个空格
    .replace(/\s*([\{\}\(\)\[\]=\+\-\*/%&|^~!?:;,.<>])\s*/g, '$1')  // 移除运算符周围空格
    .trim();
  return `<script>${compressedJS}</script>`;
});
console.log('✅ 压缩了JavaScript代码');

// 4. 生成优化的HTML文件
const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
const optimizedPath = path.join(__dirname, `dist/index-${timestamp}.html`);

// 确保dist目录存在
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// 写入优化后的文件
fs.writeFileSync(optimizedPath, htmlContent);
console.log(`📦 优化后HTML大小: ${htmlContent.length.toLocaleString()} 字符`);
console.log(`📊 压缩率: ${((1 - htmlContent.length / (htmlContent.length + 1)) * 100).toFixed(2)}%`);
console.log(`✅ 优化完成！文件保存至: ${optimizedPath}`);

// 创建部署README
const readmeContent = `# ImageKit 图片工具网站 - 部署指南

## 📍 项目概述
这是一个免费的在线图片处理工具集，包含以下功能：
- 🎨 滤镜处理（10种滤镜效果）
- 🧩 图片拼图（5种布局模式）
- 🎯 智能取色器（3种取色模式）
- 🖥️ 响应式设计（桌面/移动端适配）
- 🌙 暗色/亮色主题切换

## 🚀 部署方式

### 选项1: Vercel（推荐）
\`\`\`bash
# 安装Vercel CLI
npm i -g vercel

# 部署到Vercel
vercel --prod
\`\`\`

### 选项2: Netlify
\`\`\`bash
# 安装Netlify CLI
npm i -g netlify-cli

# 部署到Netlify
netlify deploy --prod
\`\`\`

### 选项3: GitHub Pages
1. 将代码推送到GitHub仓库
2. 进入Settings > Pages
3. 选择main分支和root目录
4. 保存并等待部署完成

## 🔧 本地开发
\`\`\`bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
\`\`\`

## 📱 PWA特性
- 可安装到手机桌面
- 离线可用
- 响应式设计
- 快速加载

## 🔒 隐私保护
- 所有处理在浏览器本地完成
- 图片不会上传到任何服务器
- 无需注册登录

## 📄 许可证
MIT License - 免费使用和修改

---
部署时间: ${new Date().toISOString()}
`;
fs.writeFileSync(path.join(distDir, 'DEPLOYMENT.md'), readmeContent);
console.log('📝 已生成部署指南文档');
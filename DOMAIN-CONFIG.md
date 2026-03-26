# 🌐 ImageKit 自定义域名配置指南

## 🎯 为什么需要自定义域名？

✅ **专业形象**：`yourname.com` 比 `yourproject.vercel.app` 更专业  
✅ **品牌建设**：建立自己的品牌标识  
✅ **SEO优势**：顶级域名在搜索引擎中权重更高  
✅ **易于记忆**：用户更容易记住和分享  
✅ **所有权控制**：完全控制自己的数字资产  

## 🔍 域名选择建议

### 推荐域名
1. **主域名**：
   - `imagekit.tools` (推荐)
   - `image-editor.online`
   - `pictoolkit.com`
   - `canvaseditor.pro`

2. **备选**：
   - `photowizard.app`
   - `imagepro.ai`
   - `editphotos.io`
   - `graphicstudio.dev`

### 域名注册商推荐
| 平台 | 价格范围 | 特点 |
|------|---------|------|
| **Namecheap** | $8-12/年 | 性价比高，界面友好 |
| **GoDaddy** | $10-15/年 | 全球最大，促销多 |
| **阿里云** | ¥45-60/年 | 中文界面，备案方便 |
| **腾讯云** | ¥48-65/年 | 稳定可靠，中文客服 |
| **Google Domains** | $12/年 | 简洁，集成Google服务 |

## 🚀 配置步骤

### Vercel域名配置
1. **进入项目**：Vercel Dashboard > Your Project > Settings > Domains
2. **添加域名**：输入你的自定义域名（如 `imagekit.tools`）
3. **DNS配置**：
   - 类型: `A` 记录
   - 名称: `@` (根域名)
   - 值: 使用Vercel提供的IP地址
   - TTL: 自动（约1小时）
4. **等待生效**：DNS变更通常需要几分钟到几小时

### Netlify域名配置
1. **进入项目**：Netlify Dashboard > Site > Domain management
2. **添加域名**：输入你的自定义域名
3. **配置DNS**：
   - 添加CNAME记录：`yourdomain.com` -> `yourproject.netlify.app`
   - 或添加A记录：使用Netlify提供的IP
4. **SSL自动开启**：Netlify会自动申请Let's Encrypt证书

## 📝 DNS记录配置示例

### 如果你的域名在Namecheap：
```
记录类型：A 记录
主机：@
目标：76.76.21.21 (Vercel IP)
TTL：自动

记录类型：CNAME 记录
主机：www
目标：yourproject.vercel.app
TTL：自动
```

### 如果你的域名在阿里云：
```
记录类型：A
主机记录：@
记录值：76.76.21.21
TTL：10分钟

记录类型：CNAME
主机记录：www
记录值：yourproject.netlify.app
TTL：10分钟
```

## 🔒 HTTPS/SSL证书

### 自动配置（推荐）
Vercel和Netlify都提供：
- ✅ **免费SSL证书**：自动申请Let's Encrypt
- ✅ **自动续期**：证书过期前自动更新
- ✅ **支持通配符**：`*.yourdomain.com`
- ✅ **HTTP/2支持**：提升加载速度
- ✅ **HSTS启用**：强制HTTPS连接

### 手动配置（如果需要）
1. **购买商业证书**：DigiCert、GeoTrust、Comodo
2. **上传证书**：平台后台 > SSL/TLS设置
3. **配置重定向**：
   ```nginx
   # 强制HTTPS
   server {
       listen 80;
       server_name yourdomain.com;
       return 301 https://$server_name$request_uri;
   }
   ```

## 🌍 子域名设置

### 常用子域名
1. **开发环境**：`dev.imagekit.tools` -> 指向开发分支部署
2. **预览环境**：`preview.imagekit.tools` -> 指向PR预览
3. **API服务**：`api.imagekit.tools` -> 预留API接口
4. **文档站**：`docs.imagekit.tools` -> 技术文档

### 配置方法
```
记录类型：CNAME
主机：dev
目标：dev-branch.vercel.app
TTL：自动
```

## 🛡️ 安全最佳实践

### 1. DNSSEC配置
- 防止DNS劫持攻击
- 添加数字签名验证
- 在域名注册商处启用

### 2. SPF/DKIM/DMARC
保护邮件安全（如果需要邮件功能）

### 3. 安全头配置
已自动配置：
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block

## 📊 监控与维护

### DNS监控工具
- **DNSPerf**: 监控DNS解析速度
- **UptimeRobot**: 监控服务可用性
- **Google Search Console**: 监控索引状态

### 定期检查清单
- [ ] SSL证书有效（自动处理）
- [ ] DNS解析正常
- [ ] 网站加载速度
- [ ] 搜索引擎索引状态
- [ ] 备份域名解析配置

## 🚨 故障排除

### 常见问题
**Q: 域名配置后无法访问？**
A: DNS传播需要时间（2-48小时），请耐心等待

**Q: SSL证书不生效？**
A: 检查DNS配置是否正确，确保域名解析到正确IP

**Q: 如何强制HTTPS？**
A: Vercel/Netlify默认强制HTTPS，无需额外配置

**Q: 如何更改域名？**
A: 在平台后台添加新域名，然后更新DNS记录

## 💰 成本估算

| 项目 | 费用 | 备注 |
|------|------|------|
| 域名注册 | $8-15/年 | 不同后缀价格不同 |
| Vercel托管 | 免费 | 个人项目完全免费 |
| Netlify托管 | 免费 | 个人项目完全免费 |
| SSL证书 | 免费 | Let's Encrypt提供 |
| CDN加速 | 免费 | 平台自带 |
| 总计 | $8-15/年 | 极低成本 |

## 🎉 完成配置
完成以上步骤后，你的图片工具网站将拥有：
- ✅ 专业自定义域名
- ✅ 免费HTTPS加密
- ✅ 全球CDN加速
- ✅ 99.9%可用性保证
- ✅ 随时可分享给全世界！

**下一步建议**：
1. 提交域名到Google Search Console
2. 设置网站分析（Google Analytics）
3. 创建社交媒体分享卡片
4. 开始推广你的网站！

---
**配置时间**: 2026-03-26  
**技术支持**: ImageKit 部署团队
# 🚀 从这里开始

## 欢迎使用 Sora Prompt Generator！

---

## ⚠️ 你有 GitHub 账号吗？

### 没有 GitHub？

**→ 查看这个指南：** [不使用 GitHub 的部署方案](./DEPLOY_WITHOUT_GITHUB.md)

**或直接使用：**
- **Docker 本地部署** - 完整功能
- **开发模式** - 快速启动
- **Netlify Drop** - 拖拽部署

**最简单的方式：** [EASIEST_DEPLOY.md](./EASIEST_DEPLOY.md)

---

### 有 GitHub？

继续往下看，选择最适合你的部署方式 👇

---

## 🎯 我想要...

### 1. 最快速度（0 分钟）

**直接使用，无需部署**

访问 Prompt Builder 页面：
```
https://your-deployed-app.vercel.app/prompt-builder
```

这个页面完全独立，不需要后端！

**功能：**
- ✅ Prompt 生成器
- ✅ 历史记录（本地）
- ✅ 导出功能

---

### 2. 一键全栈部署（5 分钟）

**完全免费 + 包含数据库**

#### 点击按钮部署：

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

**包含：**
- ✅ 前端 + 后端
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存
- ✅ 自动 HTTPS
- ✅ 完全免费

**步骤：**
1. Fork 这个仓库
2. 点击上面的按钮
3. 连接 GitHub
4. 等待 5-10 分钟
5. 完成！

**详细指南：** [ONE_CLICK_FREE_DEPLOY.md](./ONE_CLICK_FREE_DEPLOY.md)

---

### 3. 手动部署（10 分钟）

**更多控制和自定义**

#### Render 手动部署

**步骤：**
1. 创建 PostgreSQL 数据库
2. 创建 Redis 缓存
3. 部署后端
4. 部署前端
5. 完成！

**详细指南：** [ONE_CLICK_FREE_DEPLOY.md](./ONE_CLICK_FREE_DEPLOY.md#-方案-2-render-手动部署10-分钟)

---

### 4. 本地开发（1 分钟）

**在本地运行和测试**

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 访问
# 前端: http://localhost:5173
# 后端: http://localhost:3001
```

**详细指南：** [QUICK_START.md](./QUICK_START.md)

---

## 📊 方案对比

| 方案 | 时间 | 成本 | 功能 | 难度 | 推荐度 |
|------|------|------|------|------|--------|
| **直接使用** | 0分钟 | 免费 | 基础 | ⭐ | ⭐⭐⭐⭐ |
| **一键部署** | 5分钟 | 免费 | 完整 | ⭐ | ⭐⭐⭐⭐⭐ |
| **手动部署** | 10分钟 | 免费 | 完整 | ⭐⭐ | ⭐⭐⭐⭐ |
| **本地开发** | 1分钟 | 免费 | 完整 | ⭐ | ⭐⭐⭐ |

---

## 🎯 推荐路径

### 如果你想快速体验

**→ 直接使用**
- 访问 `/prompt-builder` 页面
- 立即开始使用

### 如果你想要完整功能

**→ 一键部署到 Render**
- 点击部署按钮
- 5 分钟完成
- 包含所有功能

### 如果你想要自定义

**→ 手动部署**
- 完全控制
- 自定义配置
- 10 分钟完成

### 如果你是开发者

**→ 本地开发**
- 即时反馈
- 调试方便
- 1 分钟启动

---

## 📚 完整文档

### 部署相关
- [一键免费部署](./ONE_CLICK_FREE_DEPLOY.md) - 最推荐
- [免费全栈部署](./FREE_FULLSTACK_DEPLOY.md) - 多种方案
- [简单部署指南](./SIMPLE_DEPLOYMENT.md) - 6 种方式
- [修复 404 错误](./QUICK_FIX.md) - 问题解决

### 使用相关
- [用户使用指南](./packages/client/USER_GUIDE.md) - 功能说明
- [快速开始](./QUICK_START.md) - 本地开发
- [API 文档](./packages/server/API.md) - API 说明

### 开发相关
- [前端开发](./packages/client/FRONTEND.md) - 前端架构
- [后端开发](./packages/server/README.md) - 后端架构
- [测试指南](./TESTING.md) - 测试说明

---

## 🆘 需要帮助？

### 常见问题

**Q: 哪种方式最简单？**
A: 一键部署到 Render，5 分钟完成，完全免费。

**Q: 真的完全免费吗？**
A: 是的！Render 有永久免费套餐，包含数据库。

**Q: 免费版有什么限制？**
A: 15 分钟无活动会休眠，首次访问需要 30 秒启动。

**Q: 如何避免休眠？**
A: 使用 UptimeRobot 定期 ping，或升级到付费版。

**Q: 可以绑定自定义域名吗？**
A: 可以！所有平台都支持，且自动配置 HTTPS。

### 获取支持

- 查看文档
- 提交 Issue
- 加入社区

---

## 🎉 立即开始

### 最快的方式（推荐）

1. **Fork 这个仓库**
   ```
   点击 GitHub 页面右上角的 "Fork"
   ```

2. **点击部署按钮**
   
   [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

3. **等待 5-10 分钟**
   
   ☕ 喝杯咖啡

4. **完成！**
   
   访问你的应用

---

## 📝 部署后

### 验证部署

- [ ] 前端可以访问
- [ ] API 正常工作
- [ ] 可以创建项目
- [ ] 可以生成 Prompt
- [ ] 历史记录保存
- [ ] 导出功能正常

### 下一步

1. **测试功能**
   - 创建项目
   - 生成 Prompt
   - 导出结果

2. **自定义配置**
   - 绑定域名
   - 配置环境变量
   - 设置监控

3. **分享应用**
   - 分享给朋友
   - 添加到作品集
   - 收集反馈

---

## 🌟 功能预览

### Prompt Generator
- 分层填空式生成
- 自动生成模式
- 实时预览

### 项目管理
- 创建和管理项目
- 角色管理
- 剧本管理

### 历史记录
- 云端存储
- 跨设备同步
- 快速加载

### 导出功能
- 多格式导出
- 批量导出
- 一键复制

---

**🚀 选择一个方式，立即开始吧！**

推荐：点击 [一键部署](https://render.com/deploy) 按钮，5 分钟完成！

# 🚀 一键部署按钮

点击下面的按钮，一键部署到你喜欢的平台！

---

## 🎯 推荐：Railway（全栈部署）

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/sora-prompt-generator)

**包含：**
- ✅ 前端 + 后端
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存
- ✅ 自动 HTTPS
- 💰 每月 $5 免费额度

**部署时间：** 5 分钟

---

## 🎯 Vercel（前端部署）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/sora-prompt-generator&project-name=sora-prompt-generator&repository-name=sora-prompt-generator&root-directory=packages/client)

**包含：**
- ✅ 前端静态站点
- ✅ 全球 CDN
- ✅ 自动 HTTPS
- ✅ 完全免费

**部署时间：** 3 分钟

**注意：** 需要单独部署后端

---

## 🎯 Netlify（前端部署）

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/your-username/sora-prompt-generator)

**包含：**
- ✅ 前端静态站点
- ✅ 表单处理
- ✅ 自动 HTTPS
- ✅ 完全免费

**部署时间：** 3 分钟

**注意：** 需要单独部署后端

---

## 🎯 Render（全栈部署）

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/your-username/sora-prompt-generator)

**包含：**
- ✅ 前端 + 后端
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存
- ✅ 自动 HTTPS
- ✅ 免费套餐

**部署时间：** 10 分钟

---

## 🎯 Heroku（全栈部署）

[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/your-username/sora-prompt-generator)

**包含：**
- ✅ 前端 + 后端
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存
- 💰 需要付费套餐

**部署时间：** 8 分钟

---

## 📋 部署前准备

### 1. Fork 仓库
点击 GitHub 页面右上角的 "Fork" 按钮

### 2. 准备环境变量
根据选择的平台，准备以下环境变量：

**前端（Vercel/Netlify）：**
```env
VITE_API_BASE_URL=https://your-api-url.com
```

**后端（Railway/Render/Heroku）：**
```env
DB_PASSWORD=your_secure_password
REDIS_PASSWORD=your_redis_password
SESSION_SECRET=your_session_secret
```

### 3. 点击部署按钮
选择上面任意一个平台，点击对应的部署按钮

---

## 🎯 部署后配置

### 连接前后端

如果分别部署了前端和后端，需要配置 API 地址：

1. **获取后端 URL**
   - Railway: `https://your-app.railway.app`
   - Render: `https://your-app.onrender.com`
   - Heroku: `https://your-app.herokuapp.com`

2. **更新前端环境变量**
   - 在 Vercel/Netlify 控制台
   - 设置 `VITE_API_BASE_URL` 为后端 URL
   - 重新部署前端

3. **配置 CORS**
   - 在后端环境变量中
   - 设置 `CORS_ORIGIN` 为前端 URL

---

## 🔍 验证部署

### 1. 检查前端
访问你的前端 URL，应该看到 Prompt Generator 界面

### 2. 检查后端
访问 `https://your-backend-url/health`，应该返回：
```json
{
  "status": "ok",
  "timestamp": "2024-11-09T..."
}
```

### 3. 测试功能
- 输入场景描述
- 选择生成模式
- 生成 Prompt
- 查看历史记录
- 测试导出功能

---

## 📊 平台对比

| 平台 | 前端 | 后端 | 数据库 | 免费额度 | 推荐度 |
|------|------|------|--------|----------|--------|
| Railway | ✅ | ✅ | ✅ | $5/月 | ⭐⭐⭐⭐⭐ |
| Vercel | ✅ | ❌ | ❌ | 无限 | ⭐⭐⭐⭐ |
| Netlify | ✅ | ❌ | ❌ | 无限 | ⭐⭐⭐⭐ |
| Render | ✅ | ✅ | ✅ | 750小时/月 | ⭐⭐⭐⭐ |
| Heroku | ✅ | ✅ | ✅ | 需付费 | ⭐⭐⭐ |

---

## 🎉 推荐组合

### 组合 1: 最简单（仅前端）
- **前端：** Vercel 或 Netlify
- **特点：** 3 分钟部署，完全免费
- **限制：** 无后端，历史记录仅存本地

### 组合 2: 最完整（全栈）
- **全栈：** Railway
- **特点：** 5 分钟部署，包含数据库
- **成本：** $5/月免费额度

### 组合 3: 完全免费（全栈）
- **全栈：** Render
- **特点：** 10 分钟部署，完全免费
- **限制：** 免费版会休眠

### 组合 4: 分离部署
- **前端：** Vercel/Netlify
- **后端：** Railway/Render
- **特点：** 灵活配置，性能最优

---

## 🆘 需要帮助？

### 部署失败？
1. 检查环境变量是否正确设置
2. 查看部署日志
3. 确认 Node.js 版本（需要 18+）

### 无法访问？
1. 检查 CORS 配置
2. 确认前后端 URL 配置正确
3. 查看浏览器控制台错误

### 功能异常？
1. 检查 API 健康状态
2. 查看后端日志
3. 确认数据库连接正常

---

## 📚 更多资源

- [详细部署指南](./SIMPLE_DEPLOYMENT.md)
- [环境变量配置](./DEPLOYMENT_STATUS.md)
- [故障排除](./START_DEPLOYMENT.md)
- [用户使用指南](./packages/client/USER_GUIDE.md)

---

**🚀 现在就选择一个平台，点击按钮开始部署吧！**

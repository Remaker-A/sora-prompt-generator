# 🎉 一键免费全栈部署

## 🚀 最简单的方式（5 分钟）

### 方案 1: Render Blueprint（推荐）

**完全免费 + 一键部署 + 包含数据库**

#### 步骤：

1. **Fork 这个仓库**
   - 点击 GitHub 页面右上角的 "Fork"

2. **点击部署按钮**

   [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

3. **连接你的 GitHub 仓库**
   - 选择刚才 Fork 的仓库

4. **Render 会自动：**
   - ✅ 创建 PostgreSQL 数据库
   - ✅ 创建 Redis 缓存
   - ✅ 部署后端 API
   - ✅ 部署前端网站
   - ✅ 配置环境变量
   - ✅ 设置 HTTPS

5. **等待 5-10 分钟**
   - 喝杯咖啡 ☕

6. **完成！**
   - 访问：`https://sora-client.onrender.com`

---

## 🎯 方案 2: Render 手动部署（10 分钟）

### 更详细的控制

#### 步骤 1: 创建数据库（2 分钟）

1. 访问 [render.com](https://render.com)
2. 注册/登录（可用 GitHub）
3. 点击 **"New +"** → **"PostgreSQL"**
4. 填写：
   ```
   Name: sora-db
   Database: sora_db
   User: sora_user
   Region: Singapore (或选择离你最近的)
   Plan: Free
   ```
5. 点击 **"Create Database"**
6. 等待创建完成
7. 复制 **"Internal Database URL"**

#### 步骤 2: 创建 Redis（1 分钟）

1. 点击 **"New +"** → **"Redis"**
2. 填写：
   ```
   Name: sora-redis
   Region: Singapore
   Plan: Free
   ```
3. 点击 **"Create Redis"**
4. 复制 **"Internal Redis URL"**

#### 步骤 3: 部署后端（3 分钟）

1. 点击 **"New +"** → **"Web Service"**
2. 连接你的 GitHub 仓库
3. 填写：
   ```
   Name: sora-server
   Region: Singapore
   Branch: main
   Root Directory: packages/server
   Runtime: Node
   Build Command: npm install && npm run build
   Start Command: npm start
   Plan: Free
   ```
4. 点击 **"Advanced"** 添加环境变量：
   ```
   NODE_ENV = production
   PORT = 3001
   DATABASE_URL = <粘贴步骤1的URL>
   REDIS_URL = <粘贴步骤2的URL>
   SESSION_SECRET = <随机字符串，例如：abc123xyz789>
   CORS_ORIGIN = *
   ```
5. 点击 **"Create Web Service"**
6. 等待部署完成（约3分钟）
7. 复制服务 URL（例如：`https://sora-server.onrender.com`）

#### 步骤 4: 部署前端（2 分钟）

1. 点击 **"New +"** → **"Static Site"**
2. 连接你的 GitHub 仓库
3. 填写：
   ```
   Name: sora-client
   Region: Singapore
   Branch: main
   Root Directory: packages/client
   Build Command: npm install && npm run build
   Publish Directory: dist
   ```
4. 添加环境变量：
   ```
   VITE_API_URL = <粘贴步骤3的URL>/api/v1
   ```
   例如：`https://sora-server.onrender.com/api/v1`
5. 点击 **"Create Static Site"**
6. 等待部署完成（约2分钟）

#### 步骤 5: 完成！

访问你的前端 URL：
```
https://sora-client.onrender.com
```

---

## 📊 部署后的功能

### ✅ 可用功能

- **Prompt Generator**
  - 分层填空式生成
  - 自动生成模式
  
- **项目管理**
  - 创建/编辑/删除项目
  - 项目列表和详情
  
- **角色管理**
  - 角色创建和管理
  - 角色一致性追踪
  
- **剧本管理**
  - 剧本分段
  - 场景管理
  
- **历史记录**
  - 云端存储
  - 跨设备同步
  
- **导出功能**
  - 多格式导出
  - 批量导出

### 🌐 访问地址

- **前端**: `https://sora-client.onrender.com`
- **API**: `https://sora-server.onrender.com/api/v1`
- **API 文档**: `https://sora-server.onrender.com/api-docs`
- **健康检查**: `https://sora-server.onrender.com/health`

---

## ⚠️ 免费版限制

### Render 免费套餐

**优点：**
- ✅ 完全免费
- ✅ 包含数据库和 Redis
- ✅ 自动 HTTPS
- ✅ 自动备份

**限制：**
- ⏸️ 15 分钟无活动会休眠
- 🐌 休眠后首次访问需要 30 秒启动
- 💾 数据库限制 1GB
- 📊 每月 750 小时运行时间

### 如何避免休眠

#### 方法 1: 使用 UptimeRobot（推荐）

1. 访问 [uptimerobot.com](https://uptimerobot.com)
2. 注册免费账号
3. 添加监控：
   ```
   Monitor Type: HTTP(s)
   Friendly Name: Sora Server
   URL: https://sora-server.onrender.com/health
   Monitoring Interval: 5 minutes
   ```
4. 完成！服务器会每 5 分钟被 ping 一次，不会休眠

#### 方法 2: 使用 Cron-job.org

1. 访问 [cron-job.org](https://cron-job.org)
2. 注册免费账号
3. 创建 Cron Job：
   ```
   Title: Keep Sora Alive
   URL: https://sora-server.onrender.com/health
   Schedule: Every 5 minutes
   ```

#### 方法 3: GitHub Actions

我已经为你创建了配置文件：`.github/workflows/keep-alive.yml`

---

## 🔧 自定义域名

### 绑定你的域名

1. **在 Render Dashboard**
   - 选择你的服务
   - 进入 "Settings"
   - 找到 "Custom Domain"
   - 点击 "Add Custom Domain"

2. **添加域名**
   ```
   例如：sora.yourdomain.com
   ```

3. **配置 DNS**
   - 在你的域名提供商添加 CNAME 记录：
   ```
   Type: CNAME
   Name: sora
   Value: sora-client.onrender.com
   ```

4. **等待生效**
   - 通常 5-30 分钟
   - Render 会自动配置 HTTPS

---

## 🆘 故障排除

### 问题 1: 部署失败

**检查：**
1. GitHub 仓库是否公开
2. 构建日志中的错误信息
3. 环境变量是否正确设置

**解决：**
```
1. 查看 Render Dashboard 的 "Logs"
2. 检查 "Events" 标签
3. 重新部署：点击 "Manual Deploy" → "Deploy latest commit"
```

### 问题 2: 数据库连接失败

**检查：**
1. DATABASE_URL 是否正确
2. 数据库是否创建成功
3. 后端日志中的错误

**解决：**
```
1. 进入数据库服务
2. 复制 "Internal Database URL"
3. 更新后端环境变量
4. 重新部署后端
```

### 问题 3: 前端无法连接后端

**检查：**
1. VITE_API_URL 是否正确
2. 后端是否部署成功
3. CORS 配置是否正确

**解决：**
```
1. 确认后端 URL：https://sora-server.onrender.com
2. 更新前端环境变量：
   VITE_API_URL=https://sora-server.onrender.com/api/v1
3. 重新部署前端
```

### 问题 4: 服务休眠

**解决：**
使用 UptimeRobot 或 Cron-job.org 定期 ping 服务器

---

## 📈 升级到付费版

### 如果你需要：

- 🚀 更快的性能
- 💤 不休眠
- 💾 更大的数据库
- 🌍 更多流量

### 价格：

- **Starter**: $7/月
  - 不休眠
  - 更快启动
  - 更多资源

- **Standard**: $25/月
  - 专用资源
  - 自动扩展
  - 优先支持

---

## 🎉 完成检查清单

部署完成后，检查：

- [ ] 前端可以访问
- [ ] 后端 API 正常
- [ ] 数据库连接成功
- [ ] Redis 连接成功
- [ ] 可以创建项目
- [ ] 可以生成 Prompt
- [ ] 历史记录保存正常
- [ ] 导出功能正常
- [ ] HTTPS 证书有效

---

## 📚 相关资源

- [Render 文档](https://render.com/docs)
- [Render 社区](https://community.render.com)
- [项目 GitHub](https://github.com/your-username/sora-prompt-generator)
- [用户使用指南](./packages/client/USER_GUIDE.md)

---

## 🎯 总结

**最简单的方式：**
1. Fork 仓库
2. 点击 Deploy to Render 按钮
3. 等待 5-10 分钟
4. 完成！

**完全免费，包含：**
- ✅ 前端网站
- ✅ 后端 API
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存
- ✅ HTTPS 证书
- ✅ 自动部署

---

**🚀 现在就开始，5 分钟部署你的全栈应用！**

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

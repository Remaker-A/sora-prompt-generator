# 🚀 GitHub + Render 完整部署教程

## 从零开始，10 分钟完成全栈部署

---

## 📋 准备工作

### 需要的账号

1. **GitHub 账号** - https://github.com/signup
2. **Render 账号** - https://render.com/register（可以用 GitHub 登录）

---

## 第一步：部署到 GitHub（5 分钟）

### 1. 初始化 Git 仓库

打开项目目录，运行：

```bash
# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Sora Prompt Generator"
```

---

### 2. 创建 GitHub 仓库

#### 方式 A: 使用 GitHub 网站（推荐）

1. **访问 GitHub**
   - 打开 https://github.com/new

2. **填写仓库信息**
   ```
   Repository name: sora-prompt-generator
   Description: Sora Prompt Generator - 智能 Prompt 构建系统
   Public/Private: Public（选择 Public 才能免费部署）
   ```

3. **不要勾选任何初始化选项**
   - ❌ 不要勾选 "Add a README file"
   - ❌ 不要勾选 ".gitignore"
   - ❌ 不要勾选 "Choose a license"

4. **点击 "Create repository"**

---

#### 方式 B: 使用 GitHub CLI

```bash
# 安装 GitHub CLI（如果还没有）
# Windows: winget install GitHub.cli
# Mac: brew install gh

# 登录
gh auth login

# 创建仓库
gh repo create sora-prompt-generator --public --source=. --remote=origin
```

---

### 3. 连接并推送到 GitHub

复制 GitHub 给你的命令，应该类似这样：

```bash
# 添加远程仓库
git remote add origin https://github.com/你的用户名/sora-prompt-generator.git

# 推送代码
git branch -M main
git push -u origin main
```

**完成！** 你的代码现在在 GitHub 上了 🎉

访问查看：`https://github.com/你的用户名/sora-prompt-generator`

---

## 第二步：部署到 Render（5 分钟）

### 1. 访问 Render

打开 https://render.com

### 2. 注册/登录

**推荐：** 使用 GitHub 账号登录
- 点击 "Sign Up" 或 "Log In"
- 选择 "Continue with GitHub"
- 授权 Render 访问你的 GitHub

---

### 3. 创建 Blueprint

#### 方式 A: 使用 Blueprint（最简单）

1. **点击 "New +"**
2. **选择 "Blueprint"**
3. **连接 GitHub 仓库**
   - 选择 `sora-prompt-generator`
4. **Render 会自动读取 `render.yaml`**
5. **点击 "Apply"**

Render 会自动创建：
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存
- ✅ 后端服务
- ✅ 前端网站

---

#### 方式 B: 手动创建（更多控制）

如果 Blueprint 不工作，手动创建：

##### 3.1 创建 PostgreSQL 数据库

1. 点击 **"New +"** → **"PostgreSQL"**
2. 填写信息：
   ```
   Name: sora-db
   Database: sora_db
   User: sora_user
   Region: Singapore（或选择离你最近的）
   Plan: Free
   ```
3. 点击 **"Create Database"**
4. 等待创建完成（约 1 分钟）
5. **复制 "Internal Database URL"**（后面会用到）

---

##### 3.2 创建 Redis

1. 点击 **"New +"** → **"Redis"**
2. 填写信息：
   ```
   Name: sora-redis
   Region: Singapore
   Plan: Free
   ```
3. 点击 **"Create Redis"**
4. **复制 "Internal Redis URL"**

---

##### 3.3 部署后端

1. 点击 **"New +"** → **"Web Service"**
2. **连接 GitHub 仓库**
   - 选择 `sora-prompt-generator`
3. **填写配置：**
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

4. **点击 "Advanced"，添加环境变量：**
   ```
   NODE_ENV = production
   PORT = 3001
   DATABASE_URL = <粘贴步骤 3.1 的 URL>
   REDIS_URL = <粘贴步骤 3.2 的 URL>
   SESSION_SECRET = <随机字符串，例如：mySecretKey123456>
   CORS_ORIGIN = *
   ```

5. **点击 "Create Web Service"**
6. 等待部署完成（约 3-5 分钟）
7. **复制服务 URL**（例如：`https://sora-server.onrender.com`）

---

##### 3.4 部署前端

1. 点击 **"New +"** → **"Static Site"**
2. **连接 GitHub 仓库**
   - 选择 `sora-prompt-generator`
3. **填写配置：**
   ```
   Name: sora-client
   Region: Singapore
   Branch: main
   Root Directory: packages/client
   Build Command: npm install && npm run build
   Publish Directory: dist
   ```

4. **添加环境变量：**
   ```
   VITE_API_URL = <粘贴步骤 3.3 的 URL>/api/v1
   ```
   例如：`https://sora-server.onrender.com/api/v1`

5. **点击 "Create Static Site"**
6. 等待部署完成（约 2-3 分钟）

---

### 4. 完成！🎉

访问你的应用：

- **前端**: `https://sora-client.onrender.com`
- **后端**: `https://sora-server.onrender.com`
- **API 文档**: `https://sora-server.onrender.com/api-docs`

---

## 📊 部署后的功能

### ✅ 完整功能

- **Prompt Generator**
  - 分层填空式生成
  - 自动生成模式
  
- **项目管理**
  - 创建/编辑/删除项目
  
- **角色管理**
  - 角色创建和管理
  
- **剧本管理**
  - 剧本分段管理
  
- **历史记录**
  - 云端存储
  - 跨设备同步
  
- **导出功能**
  - 多格式导出

---

## 🔧 后续更新

### 更新代码

```bash
# 1. 修改代码
# 2. 提交更改
git add .
git commit -m "Update: 描述你的更改"

# 3. 推送到 GitHub
git push origin main
```

**Render 会自动检测更新并重新部署！**

---

## ⚠️ 免费版限制

### Render 免费套餐

**优点：**
- ✅ 完全免费
- ✅ 包含数据库和 Redis
- ✅ 自动 HTTPS
- ✅ 自动部署

**限制：**
- ⏸️ 15 分钟无活动会休眠
- 🐌 休眠后首次访问需要 30 秒启动
- 💾 数据库限制 1GB
- 📊 每月 750 小时运行时间

---

## 🔄 防止休眠

### 使用 UptimeRobot

1. **访问** https://uptimerobot.com
2. **注册免费账号**
3. **添加监控：**
   ```
   Monitor Type: HTTP(s)
   Friendly Name: Sora Server
   URL: https://sora-server.onrender.com/health
   Monitoring Interval: 5 minutes
   ```

这样服务器会每 5 分钟被 ping 一次，不会休眠。

---

## 🆘 常见问题

### Q: 部署失败怎么办？

**A:** 查看部署日志
1. 进入 Render Dashboard
2. 选择失败的服务
3. 点击 "Logs" 标签
4. 查看错误信息

---

### Q: 数据库连接失败？

**A:** 检查环境变量
1. 确认 `DATABASE_URL` 正确
2. 确认数据库已创建成功
3. 重新部署后端

---

### Q: 前端无法连接后端？

**A:** 检查 API URL
1. 确认 `VITE_API_URL` 正确
2. 确认后端已部署成功
3. 检查 CORS 配置

---

### Q: GitHub 推送失败？

**A:** 检查权限
```bash
# 重新设置远程仓库
git remote set-url origin https://github.com/你的用户名/sora-prompt-generator.git

# 重新推送
git push -u origin main
```

---

## 📝 完整命令总结

### 部署到 GitHub

```bash
# 1. 初始化
git init
git add .
git commit -m "Initial commit"

# 2. 连接 GitHub
git remote add origin https://github.com/你的用户名/sora-prompt-generator.git

# 3. 推送
git branch -M main
git push -u origin main
```

### 在 Render 部署

1. 访问 https://render.com
2. 用 GitHub 登录
3. 点击 "New +" → "Blueprint"
4. 选择仓库
5. 点击 "Apply"
6. 等待 5-10 分钟
7. 完成！

---

## 🎉 成功检查清单

- [ ] 代码已推送到 GitHub
- [ ] Render 账号已创建
- [ ] 数据库已创建
- [ ] Redis 已创建
- [ ] 后端已部署
- [ ] 前端已部署
- [ ] 可以访问前端 URL
- [ ] API 正常工作
- [ ] 所有功能正常

---

## 🌟 下一步

### 自定义域名

1. 在 Render Dashboard
2. 选择你的服务
3. 进入 "Settings"
4. 找到 "Custom Domain"
5. 添加你的域名

### 配置 HTTPS

Render 会自动配置 HTTPS，无需额外操作。

### 监控和日志

1. 在 Render Dashboard 查看实时日志
2. 设置 UptimeRobot 监控
3. 配置告警通知

---

**🚀 现在就开始，10 分钟完成全栈部署！**

1. 推送到 GitHub
2. 在 Render 点击 Blueprint
3. 等待部署完成
4. 访问你的应用！

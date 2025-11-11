# 🆓 免费一键全栈部署

## 🎯 完全免费的全栈部署方案

### 方案对比

| 平台 | 前端 | 后端 | 数据库 | 部署难度 | 推荐度 |
|------|------|------|--------|----------|--------|
| **Render** | ✅ | ✅ | ✅ | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Fly.io** | ✅ | ✅ | ✅ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Koyeb** | ✅ | ✅ | ❌ | ⭐⭐ | ⭐⭐⭐ |
| **Cyclic** | ✅ | ✅ | ❌ | ⭐ | ⭐⭐⭐ |

---

## 🚀 方案 1: Render（最推荐）

### 特点
- ✅ 完全免费
- ✅ 包含 PostgreSQL 数据库
- ✅ 包含 Redis
- ✅ 自动 HTTPS
- ✅ 一键部署
- ⚠️ 免费版会休眠（15 分钟无活动）

### 一键部署步骤

#### 步骤 1: 准备 render.yaml

我已经为你创建了配置文件，现在更新它：

```yaml
# render.yaml - 已在项目中
```

#### 步骤 2: 点击部署按钮

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/your-username/sora-prompt-generator)

或者手动部署：

1. **访问 [render.com](https://render.com)**
2. **注册/登录**（可以用 GitHub 账号）
3. **点击 "New +" → "Blueprint"**
4. **连接 GitHub 仓库**
5. **Render 会自动读取 `render.yaml`**
6. **点击 "Apply"**
7. **等待 5-10 分钟部署完成**

#### 步骤 3: 配置环境变量

Render 会提示你设置这些变量：
```
DB_PASSWORD=<自动生成>
REDIS_PASSWORD=<自动生成>
SESSION_SECRET=<随机字符串>
```

#### 步骤 4: 完成！

访问你的应用：
```
https://your-app-name.onrender.com
```

---

## 🚀 方案 2: Fly.io（推荐）

### 特点
- ✅ 完全免费（有限额度）
- ✅ 包含 PostgreSQL
- ✅ 全球 CDN
- ✅ 自动 HTTPS
- ⚠️ 需要信用卡验证（不会扣费）

### 一键部署步骤

#### 步骤 1: 安装 Fly CLI

**Windows:**
```powershell
iwr https://fly.io/install.ps1 -useb | iex
```

**Mac/Linux:**
```bash
curl -L https://fly.io/install.sh | sh
```

#### 步骤 2: 登录

```bash
fly auth login
```

#### 步骤 3: 一键部署

```bash
# 部署后端
cd packages/server
fly launch --name sora-server

# 添加 PostgreSQL
fly postgres create --name sora-db
fly postgres attach sora-db

# 添加 Redis
fly redis create --name sora-redis

# 部署前端
cd ../client
fly launch --name sora-client
```

#### 步骤 4: 完成！

访问：
```
https://sora-client.fly.dev
```

---

## 🚀 方案 3: Render 手动配置（最简单）

### 完整步骤（10 分钟）

#### 1. 创建 PostgreSQL 数据库

1. 访问 [render.com](https://render.com)
2. 点击 "New +" → "PostgreSQL"
3. 填写信息：
   - Name: `sora-db`
   - Database: `sora_db`
   - User: `sora_user`
4. 选择 "Free" 套餐
5. 点击 "Create Database"
6. 复制 "Internal Database URL"

#### 2. 创建 Redis

1. 点击 "New +" → "Redis"
2. 填写信息：
   - Name: `sora-redis`
3. 选择 "Free" 套餐
4. 点击 "Create Redis"
5. 复制 "Internal Redis URL"

#### 3. 部署后端

1. 点击 "New +" → "Web Service"
2. 连接 GitHub 仓库
3. 填写信息：
   - Name: `sora-server`
   - Root Directory: `packages/server`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
4. 选择 "Free" 套餐
5. 添加环境变量：
   ```
   NODE_ENV=production
   PORT=3001
   DATABASE_URL=<从步骤1复制>
   REDIS_URL=<从步骤2复制>
   SESSION_SECRET=<随机字符串>
   CORS_ORIGIN=*
   ```
6. 点击 "Create Web Service"
7. 复制服务 URL（例如：`https://sora-server.onrender.com`）

#### 4. 部署前端

1. 点击 "New +" → "Static Site"
2. 连接 GitHub 仓库
3. 填写信息：
   - Name: `sora-client`
   - Root Directory: `packages/client`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. 添加环境变量：
   ```
   VITE_API_URL=https://sora-server.onrender.com/api/v1
   ```
5. 点击 "Create Static Site"

#### 5. 完成！

访问你的前端 URL：
```
https://sora-client.onrender.com
```

---

## 🚀 方案 4: Koyeb（简单快速）

### 特点
- ✅ 完全免费
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ❌ 不包含数据库（需要外部）

### 一键部署

1. **访问 [koyeb.com](https://www.koyeb.com)**
2. **点击 "Create App"**
3. **选择 "GitHub"**
4. **选择仓库**
5. **配置：**
   - Service: `packages/server`
   - Build: `npm install && npm run build`
   - Run: `npm start`
6. **点击 "Deploy"**

---

## 🚀 方案 5: Cyclic（最简单）

### 特点
- ✅ 完全免费
- ✅ 一键部署
- ✅ 自动 HTTPS
- ❌ 不包含数据库

### 一键部署

[![Deploy to Cyclic](https://deploy.cyclic.sh/button.svg)](https://deploy.cyclic.sh/your-username/sora-prompt-generator)

或手动：

1. **访问 [cyclic.sh](https://www.cyclic.sh)**
2. **用 GitHub 登录**
3. **点击 "Link Your Own"**
4. **选择仓库**
5. **自动部署完成**

---

## 📊 详细对比

### Render（推荐）

**优点：**
- 包含数据库和 Redis
- 配置简单
- 文档完善
- 社区活跃

**缺点：**
- 免费版会休眠
- 首次启动较慢（~30秒）

**适合：**
- 完整全栈应用
- 需要数据库
- 演示和测试

### Fly.io

**优点：**
- 性能最好
- 全球部署
- 不会休眠
- 配置灵活

**缺点：**
- 需要信用卡验证
- 配置稍复杂
- 免费额度有限

**适合：**
- 生产环境
- 需要高性能
- 全球用户

### Koyeb

**优点：**
- 部署最快
- 界面友好
- 不需要信用卡

**缺点：**
- 不包含数据库
- 功能较少

**适合：**
- 快速演示
- 无状态应用

### Cyclic

**优点：**
- 最简单
- 一键部署
- 自动配置

**缺点：**
- 不包含数据库
- 功能有限

**适合：**
- 简单应用
- 快速测试

---

## 🎯 推荐方案

### 如果你想要最简单

**使用 Render 手动配置**
- 10 分钟完成
- 包含所有功能
- 完全免费

### 如果你想要最快

**使用 Render Blueprint**
- 一键部署
- 5 分钟完成
- 自动配置

### 如果你想要最好性能

**使用 Fly.io**
- 全球 CDN
- 不会休眠
- 需要信用卡验证

---

## 🔧 配置文件

我会为你创建所有需要的配置文件：

- ✅ `render.yaml` - Render 配置
- ✅ `fly.toml` - Fly.io 配置
- ✅ `.koyeb.yaml` - Koyeb 配置
- ✅ `cyclic.json` - Cyclic 配置

---

## 🚀 立即开始

### 最推荐的方式（Render）

1. **Fork 这个仓库到你的 GitHub**

2. **访问 [render.com](https://render.com)**

3. **点击 "New +" → "Blueprint"**

4. **连接你的仓库**

5. **点击 "Apply"**

6. **等待 5-10 分钟**

7. **完成！** 访问你的应用

---

## 🆘 常见问题

### Q: 真的完全免费吗？

**A:** 是的！Render、Koyeb、Cyclic 都有永久免费套餐。Fly.io 需要信用卡验证但不会扣费。

### Q: 免费版有什么限制？

**A:** 
- Render: 会休眠（15分钟无活动）
- Fly.io: 有流量和存储限制
- Koyeb: 不包含数据库
- Cyclic: 不包含数据库

### Q: 数据会丢失吗？

**A:** Render 的免费数据库会保留数据，但有 90 天不活动会删除。建议定期备份。

### Q: 如何避免休眠？

**A:** 
- 使用 UptimeRobot 等服务定期 ping
- 升级到付费套餐
- 使用 Fly.io（不会休眠）

### Q: 可以绑定自定义域名吗？

**A:** 可以！所有平台都支持自定义域名，且自动配置 HTTPS。

---

## 📝 下一步

1. **选择一个平台**
2. **按照步骤部署**
3. **测试功能**
4. **分享你的应用**

---

**🎉 现在就选择一个平台，10 分钟部署你的全栈应用！**

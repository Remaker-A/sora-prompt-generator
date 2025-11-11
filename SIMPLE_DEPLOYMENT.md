# 🚀 超简单部署指南

无需 Docker，无需复杂配置，选择一种方式即可快速部署！

---

## 🎯 方式 1: Vercel 一键部署（最简单）

### 特点
- ✅ 完全免费
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 零配置
- ⚠️ 仅适合前端静态部署（需要单独部署后端）

### 部署步骤

#### 1. 部署前端到 Vercel

**方法 A - 使用 Vercel CLI：**
```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
cd packages/client
vercel --prod
```

**方法 B - 使用 GitHub 集成：**
1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Import Project"
3. 选择你的 GitHub 仓库
4. 设置构建配置：
   - Framework Preset: `Vite`
   - Root Directory: `packages/client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. 点击 "Deploy"

#### 2. 部署后端

后端可以部署到：
- Railway（推荐，见方式 3）
- Render（见方式 4）
- 或任何支持 Node.js 的平台

---

## 🎯 方式 2: Netlify 部署（前端）

### 特点
- ✅ 完全免费
- ✅ 自动 HTTPS
- ✅ 表单处理
- ✅ 简单易用

### 部署步骤

**方法 A - 拖拽部署：**
```bash
# 构建前端
cd packages/client
npm install
npm run build

# 将 dist 文件夹拖拽到 netlify.com/drop
```

**方法 B - CLI 部署：**
```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
cd packages/client
netlify deploy --prod
```

**方法 C - GitHub 集成：**
1. 访问 [netlify.com](https://netlify.com)
2. 点击 "New site from Git"
3. 选择你的 GitHub 仓库
4. 设置构建配置：
   - Base directory: `packages/client`
   - Build command: `npm run build`
   - Publish directory: `packages/client/dist`
5. 点击 "Deploy site"

---

## 🎯 方式 3: Railway 全栈部署（推荐）

### 特点
- ✅ 前后端一起部署
- ✅ 包含数据库
- ✅ 自动 HTTPS
- ✅ 简单配置
- 💰 每月 $5 免费额度

### 部署步骤

1. **访问 [railway.app](https://railway.app)**

2. **点击 "Start a New Project"**

3. **选择 "Deploy from GitHub repo"**

4. **选择你的仓库**

5. **添加服务：**
   - 点击 "New" → "Database" → "PostgreSQL"
   - 点击 "New" → "Database" → "Redis"

6. **配置环境变量：**
   ```
   NODE_ENV=production
   PORT=3001
   DB_PASSWORD=自动生成
   REDIS_PASSWORD=自动生成
   SESSION_SECRET=随机字符串
   ```

7. **点击 "Deploy"**

8. **获取部署 URL 并更新前端配置**

**完成！** 你的应用已经在线了 🎉

---

## 🎯 方式 4: Render 全栈部署

### 特点
- ✅ 前后端一起部署
- ✅ 包含数据库
- ✅ 自动 HTTPS
- ✅ 免费套餐
- ⚠️ 免费版会休眠

### 部署步骤

1. **访问 [render.com](https://render.com)**

2. **点击 "New +" → "Blueprint"**

3. **连接 GitHub 仓库**

4. **Render 会自动读取 `render.yaml` 配置**

5. **设置环境变量：**
   - `DB_PASSWORD`
   - `REDIS_PASSWORD`
   - `SESSION_SECRET`
   - `VITE_API_BASE_URL`

6. **点击 "Apply"**

**完成！** 等待几分钟即可访问

---

## 🎯 方式 5: GitHub Pages（仅前端）

### 特点
- ✅ 完全免费
- ✅ 简单快速
- ⚠️ 仅静态文件
- ⚠️ 需要单独部署后端

### 部署步骤

#### 自动部署（推荐）

1. **启用 GitHub Actions**
   - 代码已包含 `.github/workflows/deploy.yml`
   - 推送到 `main` 分支自动部署

2. **配置 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 "GitHub Actions"

3. **推送代码**
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

#### 手动部署

```bash
# 构建
cd packages/client
npm install
npm run build

# 部署到 gh-pages 分支
npm install -g gh-pages
gh-pages -d dist
```

**访问地址：** `https://your-username.github.io/your-repo-name`

---

## 🎯 方式 6: 本地快速测试（开发模式）

### 不需要任何云服务，本地运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 访问
# 前端: http://localhost:5173
# 后端: http://localhost:3001
```

**优点：**
- 零成本
- 即时热重载
- 适合开发和测试

**缺点：**
- 仅本地访问
- 需要保持终端运行

---

## 📊 部署方式对比

| 方式 | 难度 | 成本 | 速度 | 全栈 | 数据库 | 推荐度 |
|------|------|------|------|------|--------|--------|
| Vercel | ⭐ | 免费 | ⚡⚡⚡ | ❌ | ❌ | ⭐⭐⭐⭐ |
| Netlify | ⭐ | 免费 | ⚡⚡⚡ | ❌ | ❌ | ⭐⭐⭐⭐ |
| Railway | ⭐⭐ | $5/月 | ⚡⚡ | ✅ | ✅ | ⭐⭐⭐⭐⭐ |
| Render | ⭐⭐ | 免费 | ⚡ | ✅ | ✅ | ⭐⭐⭐⭐ |
| GitHub Pages | ⭐ | 免费 | ⚡⚡ | ❌ | ❌ | ⭐⭐⭐ |
| 本地开发 | ⭐ | 免费 | ⚡⚡⚡ | ✅ | ❌ | ⭐⭐⭐ |

---

## 🎯 推荐方案

### 场景 1: 快速演示（仅前端）
**推荐：Vercel 或 Netlify**
- 5 分钟部署
- 完全免费
- 自动 HTTPS

### 场景 2: 完整应用（含后端）
**推荐：Railway**
- 10 分钟部署
- 包含数据库
- 性能稳定

### 场景 3: 完全免费
**推荐：Render**
- 15 分钟部署
- 免费套餐
- 功能完整

### 场景 4: 本地开发测试
**推荐：开发模式**
- 1 分钟启动
- 即时反馈
- 零成本

---

## 🚀 最快部署（3 分钟）

### 选项 A: Vercel（前端）

```bash
# 1. 安装 CLI
npm install -g vercel

# 2. 登录
vercel login

# 3. 部署
cd packages/client
vercel --prod
```

### 选项 B: Railway（全栈）

1. 访问 [railway.app](https://railway.app)
2. 点击 "Deploy from GitHub"
3. 选择仓库
4. 添加 PostgreSQL 和 Redis
5. 点击 "Deploy"

**完成！** 🎉

---

## 🔧 环境变量配置

### 前端环境变量（Vercel/Netlify）

```env
VITE_API_BASE_URL=https://your-api-url.com
VITE_APP_NAME=Sora Prompt Generator
VITE_ENABLE_HISTORY=true
VITE_ENABLE_EXPORT=true
```

### 后端环境变量（Railway/Render）

```env
NODE_ENV=production
PORT=3001
DB_PASSWORD=your_secure_password
REDIS_PASSWORD=your_redis_password
SESSION_SECRET=your_session_secret
CORS_ORIGIN=https://your-frontend-url.com
```

---

## 📝 部署后检查清单

- [ ] 前端可以访问
- [ ] API 健康检查通过
- [ ] 场景描述输入正常
- [ ] Prompt 生成功能正常
- [ ] 历史记录保存正常
- [ ] 导出功能正常
- [ ] HTTPS 证书有效
- [ ] 响应速度正常

---

## 🆘 常见问题

### Q: 哪种方式最简单？
**A:** Vercel 或 Netlify，只需要几个命令即可部署前端。

### Q: 我需要数据库吗？
**A:** 如果只是演示 Prompt 生成功能，不需要数据库。历史记录可以存储在浏览器本地。

### Q: 完全免费的方案？
**A:** Vercel/Netlify（前端）+ Render（后端），都有免费套餐。

### Q: 最快的部署方式？
**A:** 本地开发模式，1 分钟启动。云端部署推荐 Vercel，5 分钟完成。

### Q: 如何更新部署？
**A:** 推送代码到 GitHub，大多数平台会自动重新部署。

---

## 🎉 立即开始

**选择一种方式，现在就部署：**

1. **最简单** → Vercel/Netlify（前端）
2. **最完整** → Railway（全栈）
3. **最免费** → Render（全栈）
4. **最快速** → 本地开发模式

**需要帮助？** 查看各平台的详细文档或联系支持。

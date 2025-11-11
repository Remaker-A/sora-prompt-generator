# 🚀 纯前端部署指南（无需后端）

## 问题说明

你遇到的错误是因为前端在尝试调用后端 API，但后端没有部署。

```
/api/v1/projects?page=1&limit=20: 404 (Not Found)
API Error: The page could not be found
```

## 🎯 解决方案

### 方案 1: 部署纯前端版本（推荐）

这个版本只包含 **Prompt Generator** 功能，不需要后端：

#### 步骤 1: 创建环境变量

在部署平台（Vercel/Netlify）设置环境变量：

```env
VITE_API_URL=
VITE_APP_NAME=Sora Prompt Generator
VITE_STANDALONE_MODE=true
```

#### 步骤 2: 重新部署

```bash
cd packages/client
vercel --prod
```

#### 功能说明

**可用功能：**
- ✅ Prompt 生成器（分层填空式）
- ✅ Prompt 生成器（自动生成）
- ✅ 历史记录（本地存储）
- ✅ 导出功能（复制/TXT/JSON）
- ✅ 快捷键支持

**不可用功能：**
- ❌ 项目管理
- ❌ 云端历史记录
- ❌ 多用户协作

---

### 方案 2: 部署完整版本（前端 + 后端）

如果你需要完整功能，需要同时部署前端和后端。

#### 选项 A: Railway 一键部署（推荐）

1. **访问 [railway.app](https://railway.app)**

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 选择你的仓库

3. **添加服务**
   - 添加 PostgreSQL 数据库
   - 添加 Redis 缓存

4. **配置环境变量**
   
   **后端环境变量：**
   ```env
   NODE_ENV=production
   PORT=3001
   DB_PASSWORD=<自动生成>
   REDIS_PASSWORD=<自动生成>
   SESSION_SECRET=<随机字符串>
   CORS_ORIGIN=*
   ```

5. **部署完成后**
   - 获取后端 URL（例如：`https://your-app.railway.app`）
   - 在前端环境变量中设置：
     ```env
     VITE_API_URL=https://your-app.railway.app/api/v1
     ```
   - 重新部署前端

#### 选项 B: 分别部署

**后端部署到 Railway/Render：**
1. 部署 `packages/server`
2. 添加 PostgreSQL 和 Redis
3. 获取后端 URL

**前端部署到 Vercel/Netlify：**
1. 设置环境变量 `VITE_API_URL`
2. 部署 `packages/client`

---

## 🔧 快速修复当前部署

### 如果你使用 Vercel

1. **进入项目设置**
   - 访问 Vercel Dashboard
   - 选择你的项目
   - 进入 Settings → Environment Variables

2. **添加环境变量**
   ```
   VITE_API_URL = (留空或删除)
   VITE_STANDALONE_MODE = true
   ```

3. **重新部署**
   - 进入 Deployments
   - 点击最新部署的 "..." 菜单
   - 选择 "Redeploy"

### 如果你使用 Netlify

1. **进入站点设置**
   - 访问 Netlify Dashboard
   - 选择你的站点
   - 进入 Site settings → Environment variables

2. **添加环境变量**
   ```
   VITE_API_URL = (留空)
   VITE_STANDALONE_MODE = true
   ```

3. **触发重新部署**
   - 进入 Deploys
   - 点击 "Trigger deploy" → "Clear cache and deploy site"

---

## 📝 创建独立的 Prompt Generator 页面

如果你只想要 Prompt Generator 功能，可以创建一个独立入口：

### 步骤 1: 创建独立页面

```bash
# 访问这个 URL
https://your-app.vercel.app/prompt-builder
```

这个页面不需要后端 API，完全独立运行。

### 步骤 2: 设置为默认页面

修改路由，让 Prompt Builder 成为首页：

在 Vercel/Netlify 配置中添加重定向：

**Vercel (`vercel.json`):**
```json
{
  "redirects": [
    {
      "source": "/",
      "destination": "/prompt-builder",
      "permanent": false
    }
  ]
}
```

**Netlify (`netlify.toml`):**
```toml
[[redirects]]
  from = "/"
  to = "/prompt-builder"
  status = 302
```

---

## 🎯 推荐方案对比

| 方案 | 优点 | 缺点 | 适用场景 |
|------|------|------|----------|
| 纯前端 | 部署简单，完全免费 | 功能有限 | 快速演示 Prompt 生成 |
| Railway 全栈 | 功能完整，一键部署 | 需要付费（$5/月） | 完整应用 |
| 分离部署 | 灵活配置 | 配置复杂 | 生产环境 |

---

## 🚀 立即修复（最快方式）

### 方法 1: 使用独立 Prompt Builder

直接访问：
```
https://your-app.vercel.app/prompt-builder
```

这个页面不需要后端，可以直接使用！

### 方法 2: 重新构建并部署

```bash
# 1. 创建生产环境配置
cd packages/client
echo "VITE_API_URL=" > .env.production

# 2. 重新构建
npm run build

# 3. 重新部署
vercel --prod
```

---

## 🔍 验证修复

修复后，检查：

- [ ] 页面可以正常加载
- [ ] 没有 404 错误
- [ ] Prompt Generator 可以使用
- [ ] 历史记录保存在本地
- [ ] 导出功能正常

---

## 📚 相关文档

- [完整部署指南](./SIMPLE_DEPLOYMENT.md)
- [Railway 部署教程](./ONE_CLICK_DEPLOY.md)
- [故障排除](./DEPLOYMENT_STATUS.md)

---

## 🆘 还是不行？

### 检查清单

1. **清除浏览器缓存**
   - 按 `Ctrl + Shift + R` (Windows)
   - 按 `Cmd + Shift + R` (Mac)

2. **检查环境变量**
   - 确认 `VITE_API_URL` 已设置或留空
   - 重新部署后生效

3. **查看控制台**
   - 打开浏览器开发者工具
   - 查看 Console 和 Network 标签
   - 截图错误信息

---

**🎯 推荐：直接访问 `/prompt-builder` 页面，这个页面完全独立，不需要后端！**

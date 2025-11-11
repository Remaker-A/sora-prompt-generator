# 🚀 不使用 GitHub 的部署方案

## 如果你没有把代码推送到 GitHub，可以用这些方式：

---

## 🎯 方案 1: 本地 Docker 部署（最简单）

### 特点
- ✅ 不需要 GitHub
- ✅ 不需要云服务
- ✅ 完全本地运行
- ✅ 包含所有功能
- ⚠️ 需要 Docker Desktop

### 步骤

#### 1. 启动 Docker Desktop

确保 Docker Desktop 正在运行（托盘图标显示绿色）

#### 2. 运行部署命令

**Windows PowerShell:**
```powershell
docker-compose up -d --build
```

**或使用部署脚本:**
```powershell
.\deploy.sh docker
```

#### 3. 等待启动（约 2-3 分钟）

#### 4. 访问应用

- **前端**: http://localhost
- **后端**: http://localhost:3001
- **API 文档**: http://localhost:3001/api-docs

### 完成！

你的应用现在在本地运行，包含：
- ✅ 前端网站
- ✅ 后端 API
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存

---

## 🎯 方案 2: 本地开发模式（最快）

### 特点
- ✅ 1 分钟启动
- ✅ 不需要 Docker
- ✅ 不需要 GitHub
- ✅ 即时热重载
- ⚠️ 不包含数据库（使用本地存储）

### 步骤

#### 1. 安装依赖

```bash
npm install
```

#### 2. 启动开发服务器

```bash
npm run dev
```

#### 3. 访问应用

- **前端**: http://localhost:5173
- **后端**: http://localhost:3001

### 可用功能

- ✅ Prompt Generator（完整功能）
- ✅ 历史记录（本地存储）
- ✅ 导出功能
- ⚠️ 项目管理（需要后端数据库）

---

## 🎯 方案 3: Vercel CLI 直接部署

### 特点
- ✅ 不需要 GitHub
- ✅ 直接从本地部署
- ✅ 3 分钟完成
- ✅ 免费 HTTPS
- ⚠️ 仅前端（需要单独部署后端）

### 步骤

#### 1. 安装 Vercel CLI

```bash
npm install -g vercel
```

#### 2. 登录 Vercel

```bash
vercel login
```

#### 3. 构建前端

```bash
cd packages/client
npm install
npm run build
```

#### 4. 部署

```bash
vercel --prod
```

#### 5. 完成！

Vercel 会给你一个 URL，例如：
```
https://your-app.vercel.app
```

---

## 🎯 方案 4: Netlify CLI 直接部署

### 特点
- ✅ 不需要 GitHub
- ✅ 直接从本地部署
- ✅ 2 分钟完成
- ✅ 免费 HTTPS
- ⚠️ 仅前端

### 步骤

#### 1. 安装 Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. 登录 Netlify

```bash
netlify login
```

#### 3. 构建前端

```bash
cd packages/client
npm install
npm run build
```

#### 4. 部署

```bash
netlify deploy --prod --dir=dist
```

#### 5. 完成！

Netlify 会给你一个 URL，例如：
```
https://your-app.netlify.app
```

---

## 🎯 方案 5: Netlify Drop（最简单的云部署）

### 特点
- ✅ 不需要 GitHub
- ✅ 不需要命令行
- ✅ 拖拽部署
- ✅ 完全免费
- ⚠️ 仅前端

### 步骤

#### 1. 构建前端

```bash
cd packages/client
npm install
npm run build
```

#### 2. 访问 Netlify Drop

打开浏览器访问：
```
https://app.netlify.com/drop
```

#### 3. 拖拽部署

将 `packages/client/dist` 文件夹拖到页面上

#### 4. 完成！

Netlify 会自动部署并给你一个 URL

---

## 📊 方案对比

| 方案 | 时间 | 难度 | 需要 | 功能 | 推荐度 |
|------|------|------|------|------|--------|
| **Docker 本地** | 3分钟 | ⭐⭐ | Docker | 完整 | ⭐⭐⭐⭐⭐ |
| **开发模式** | 1分钟 | ⭐ | Node.js | 基础 | ⭐⭐⭐⭐ |
| **Vercel CLI** | 3分钟 | ⭐⭐ | Node.js | 前端 | ⭐⭐⭐⭐ |
| **Netlify CLI** | 2分钟 | ⭐⭐ | Node.js | 前端 | ⭐⭐⭐⭐ |
| **Netlify Drop** | 2分钟 | ⭐ | 浏览器 | 前端 | ⭐⭐⭐⭐⭐ |

---

## 🎯 推荐方案

### 如果你想要完整功能

**使用 Docker 本地部署**

```powershell
# 1. 启动 Docker Desktop
# 2. 运行命令
docker-compose up -d --build

# 3. 访问
# http://localhost
```

**优点：**
- 包含所有功能
- 包含数据库
- 完全本地运行
- 不需要云服务

---

### 如果你想要最快速度

**使用开发模式**

```bash
npm install
npm run dev
```

**优点：**
- 1 分钟启动
- 即时热重载
- 适合开发测试

---

### 如果你想要云端部署

**使用 Netlify Drop**

1. 构建：`cd packages/client && npm run build`
2. 访问：https://app.netlify.com/drop
3. 拖拽 `dist` 文件夹
4. 完成！

**优点：**
- 最简单
- 不需要命令行
- 免费 HTTPS

---

## 🔧 详细步骤

### Docker 本地部署（推荐）

#### 步骤 1: 检查 Docker

```powershell
docker --version
docker-compose --version
```

如果没有安装，下载 Docker Desktop：
https://www.docker.com/products/docker-desktop

#### 步骤 2: 配置环境变量

```powershell
# 复制环境变量模板
Copy-Item .env.example .env

# 编辑 .env 文件（可选）
notepad .env
```

#### 步骤 3: 启动服务

```powershell
# 启动所有服务
docker-compose up -d --build

# 查看状态
docker-compose ps

# 查看日志
docker-compose logs -f
```

#### 步骤 4: 访问应用

打开浏览器访问：
- http://localhost - 前端
- http://localhost:3001 - 后端
- http://localhost:3001/api-docs - API 文档

#### 步骤 5: 停止服务（可选）

```powershell
# 停止服务
docker-compose stop

# 停止并删除容器
docker-compose down

# 停止并删除所有数据
docker-compose down -v
```

---

### 开发模式部署

#### 步骤 1: 安装依赖

```bash
npm install
```

#### 步骤 2: 启动服务

**方式 A - 同时启动前后端:**
```bash
npm run dev
```

**方式 B - 分别启动:**

终端 1（后端）:
```bash
cd packages/server
npm install
npm run dev
```

终端 2（前端）:
```bash
cd packages/client
npm install
npm run dev
```

#### 步骤 3: 访问应用

- 前端: http://localhost:5173
- 后端: http://localhost:3001

---

### Netlify Drop 部署

#### 步骤 1: 构建前端

```bash
cd packages/client
npm install
npm run build
```

构建完成后，会生成 `dist` 文件夹

#### 步骤 2: 访问 Netlify Drop

打开浏览器：
```
https://app.netlify.com/drop
```

#### 步骤 3: 拖拽部署

1. 找到 `packages/client/dist` 文件夹
2. 拖拽到 Netlify Drop 页面
3. 等待上传完成（约 30 秒）

#### 步骤 4: 获取 URL

Netlify 会自动生成一个 URL，例如：
```
https://random-name-123456.netlify.app
```

你可以在 Netlify Dashboard 中修改域名

---

## 🆘 常见问题

### Q: Docker 启动失败？

**A:** 检查：
1. Docker Desktop 是否运行
2. 端口 80 和 3001 是否被占用
3. 查看日志：`docker-compose logs`

**解决：**
```powershell
# 停止占用端口的程序
netstat -ano | findstr :80
netstat -ano | findstr :3001

# 或修改端口
# 编辑 docker-compose.yml
```

### Q: npm install 失败？

**A:** 检查：
1. Node.js 版本（需要 18+）
2. 网络连接
3. npm 版本

**解决：**
```bash
# 更新 npm
npm install -g npm@latest

# 清除缓存
npm cache clean --force

# 重新安装
rm -rf node_modules
npm install
```

### Q: 开发模式启动失败？

**A:** 检查：
1. 端口 5173 和 3001 是否被占用
2. 依赖是否安装完整
3. 环境变量是否配置

**解决：**
```bash
# 检查端口
netstat -ano | findstr :5173
netstat -ano | findstr :3001

# 重新安装依赖
npm install
```

### Q: Netlify 部署后 404？

**A:** 这是正常的，因为只部署了前端。

**解决：**
1. 访问 `/prompt-builder` 页面
2. 或配置环境变量连接后端
3. 或使用 Docker 本地部署完整版

---

## 🎉 总结

### 不需要 GitHub 的方案

1. **Docker 本地部署** - 完整功能，本地运行
2. **开发模式** - 最快启动，适合开发
3. **Vercel CLI** - 云端部署，仅前端
4. **Netlify CLI** - 云端部署，仅前端
5. **Netlify Drop** - 最简单，拖拽部署

### 推荐

- **想要完整功能** → Docker 本地部署
- **想要快速测试** → 开发模式
- **想要云端访问** → Netlify Drop

---

**🚀 现在就选择一个方案，开始部署吧！**

**最推荐：** Docker 本地部署
```powershell
docker-compose up -d --build
```

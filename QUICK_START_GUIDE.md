# ⚡ 快速启动指南

## 3 种方式，选择最适合你的

---

## 🚀 方式 1: 开发模式（最快）

### 1 分钟启动

```bash
# 1. 安装依赖
npm install

# 2. 启动
npm run dev
```

### 访问

- **前端**: http://localhost:5173
- **后端**: http://localhost:3001

### 如果失败

```bash
# 清理并重试
npm cache clean --force
rm -rf node_modules
npm install
npm run dev
```

---

## 🐳 方式 2: Docker（最可靠）

### 2 分钟启动

```powershell
# 1. 启动 Docker Desktop
# 确保托盘图标为绿色

# 2. 运行
docker-compose up -d --build
```

### 访问

- **前端**: http://localhost
- **后端**: http://localhost:3001

### 如果失败

```powershell
# 清理并重试
docker-compose down -v
docker-compose up -d --build
```

---

## 📦 方式 3: 仅前端（最简单）

### 30 秒启动

```bash
# 1. 进入客户端目录
cd packages/client

# 2. 安装并启动
npm install
npm run dev
```

### 访问

- **Prompt Builder**: http://localhost:5173/prompt-builder

### 特点

- ✅ 不需要后端
- ✅ 不需要数据库
- ✅ 完整的 Prompt Generator 功能

---

## 🆘 遇到问题？

### 问题 1: 端口被占用

```bash
# 查找占用端口的进程
netstat -ano | findstr :5173
netstat -ano | findstr :3001

# 停止进程
taskkill /PID <进程ID> /F
```

### 问题 2: 依赖安装失败

```bash
# 使用镜像
npm config set registry https://registry.npmmirror.com
npm install
```

### 问题 3: Docker 启动失败

```powershell
# 检查 Docker
docker ps

# 如果失败，重启 Docker Desktop
```

---

## ✅ 验证启动

### 检查服务

```bash
# 开发模式
curl http://localhost:5173
curl http://localhost:3001/health

# Docker
curl http://localhost
curl http://localhost:3001/health
```

### 测试功能

1. 打开浏览器
2. 访问对应的 URL
3. 看到 Prompt Generator 界面
4. 输入场景描述
5. 生成 Prompt

---

## 📚 更多帮助

- **故障排除**: [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- **最简单部署**: [EASIEST_DEPLOY.md](./EASIEST_DEPLOY.md)
- **不用 GitHub**: [DEPLOY_WITHOUT_GITHUB.md](./DEPLOY_WITHOUT_GITHUB.md)

---

**🎉 选择一种方式，立即开始！**

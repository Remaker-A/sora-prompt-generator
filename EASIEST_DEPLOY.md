# 🎯 最简单的部署方式

## 你没有 GitHub？没问题！

---

## 🚀 方式 1: Docker 本地部署（推荐）

### 只需 2 个命令！

```powershell
# 1. 启动 Docker Desktop（点击图标）

# 2. 运行这个命令
docker-compose up -d --build
```

### 等待 2-3 分钟，然后访问：

```
http://localhost
```

### 完成！🎉

你现在有：
- ✅ 完整的 Prompt Generator
- ✅ 项目管理功能
- ✅ 数据库
- ✅ 所有功能

---

## 🚀 方式 2: 开发模式（最快）

### 只需 2 个命令！

```bash
# 1. 安装依赖
npm install

# 2. 启动
npm run dev
```

### 访问：

```
http://localhost:5173
```

### 完成！🎉

你现在有：
- ✅ Prompt Generator
- ✅ 历史记录（本地）
- ✅ 导出功能

---

## 🚀 方式 3: 拖拽部署（最简单）

### 3 个步骤！

#### 1. 构建

```bash
cd packages/client
npm install
npm run build
```

#### 2. 访问网站

打开浏览器：
```
https://app.netlify.com/drop
```

#### 3. 拖拽

把 `packages/client/dist` 文件夹拖到页面上

### 完成！🎉

Netlify 会给你一个 URL，例如：
```
https://your-app.netlify.app
```

---

## 📊 选择哪个？

### 如果你想要完整功能

**→ 使用 Docker**

```powershell
docker-compose up -d --build
```

访问：http://localhost

---

### 如果你想要最快速度

**→ 使用开发模式**

```bash
npm install
npm run dev
```

访问：http://localhost:5173

---

### 如果你想要云端访问

**→ 使用 Netlify Drop**

1. 构建：`cd packages/client && npm run build`
2. 访问：https://app.netlify.com/drop
3. 拖拽 `dist` 文件夹

---

## 🆘 遇到问题？

### Docker 启动失败？

**检查：**
1. Docker Desktop 是否运行？
2. 看到绿色图标了吗？

**解决：**
```powershell
# 检查 Docker
docker ps
```

---

### npm install 失败？

**检查：**
1. Node.js 版本（需要 18+）

**解决：**
```bash
# 检查版本
node --version

# 应该显示 v18.x.x 或更高
```

---

### 端口被占用？

**解决：**
```powershell
# 查找占用端口的程序
netstat -ano | findstr :80
netstat -ano | findstr :3001

# 停止程序或修改端口
```

---

## 🎉 就这么简单！

**最推荐的方式：**

```powershell
# 1. 启动 Docker Desktop
# 2. 运行命令
docker-compose up -d --build

# 3. 访问
# http://localhost
```

**完整功能，本地运行，不需要 GitHub！**

---

## 📚 需要更多帮助？

- [不使用 GitHub 的部署方案](./DEPLOY_WITHOUT_GITHUB.md)
- [Docker 详细教程](./START_DEPLOYMENT.md)
- [开发模式指南](./QUICK_START.md)
- [修复常见问题](./QUICK_FIX.md)

---

**🚀 现在就试试吧！**

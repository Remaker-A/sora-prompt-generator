# 🔧 故障排除指南

## 加载项目失败？按照这个指南解决

---

## 🎯 问题 1: 加载项目失败

### 可能的原因

1. **依赖未安装**
2. **Node.js 版本不兼容**
3. **端口被占用**
4. **权限问题**
5. **缓存问题**

---

## ✅ 解决方案

### 步骤 1: 检查 Node.js 版本

```bash
node --version
```

**需要：** v18.0.0 或更高

**如果版本太低：**
- 访问 https://nodejs.org
- 下载并安装最新的 LTS 版本

---

### 步骤 2: 清理并重新安装

```bash
# 1. 清理所有依赖
rm -rf node_modules
rm -rf packages/client/node_modules
rm -rf packages/server/node_modules

# Windows PowerShell:
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force packages/client/node_modules
Remove-Item -Recurse -Force packages/server/node_modules

# 2. 清理缓存
npm cache clean --force

# 3. 重新安装
npm install
```

---

### 步骤 3: 分别安装前后端

```bash
# 安装根目录依赖
npm install

# 安装客户端依赖
cd packages/client
npm install

# 安装服务端依赖
cd ../server
npm install

# 返回根目录
cd ../..
```

---

### 步骤 4: 检查端口占用

```bash
# Windows
netstat -ano | findstr :5173
netstat -ano | findstr :3001

# 如果端口被占用，停止占用的进程
taskkill /PID <进程ID> /F
```

---

### 步骤 5: 使用开发模式启动

```bash
# 方式 A: 同时启动前后端
npm run dev

# 方式 B: 分别启动
# 终端 1 - 后端
cd packages/server
npm run dev

# 终端 2 - 前端
cd packages/client
npm run dev
```

---

## 🎯 问题 2: Docker 启动失败

### 检查 Docker

```powershell
# 检查 Docker 是否运行
docker ps

# 检查 Docker Compose 版本
docker-compose --version
```

### 解决方案

```powershell
# 1. 确保 Docker Desktop 正在运行
# 查看托盘图标是否为绿色

# 2. 停止旧容器
docker-compose down

# 3. 清理
docker-compose down -v

# 4. 重新启动
docker-compose up -d --build

# 5. 查看日志
docker-compose logs -f
```

---

## 🎯 问题 3: 构建失败

### 前端构建失败

```bash
cd packages/client

# 1. 清理
rm -rf node_modules dist

# 2. 重新安装
npm install

# 3. 构建
npm run build
```

### 后端构建失败

```bash
cd packages/server

# 1. 清理
rm -rf node_modules dist

# 2. 重新安装
npm install

# 3. 构建
npm run build
```

---

## 🎯 问题 4: 依赖安装失败

### 网络问题

```bash
# 使用淘宝镜像
npm config set registry https://registry.npmmirror.com

# 重新安装
npm install

# 恢复默认镜像（可选）
npm config set registry https://registry.npmjs.org
```

### 权限问题

```bash
# Windows: 以管理员身份运行 PowerShell

# Mac/Linux: 使用 sudo
sudo npm install
```

---

## 🎯 问题 5: 启动后无法访问

### 检查服务状态

```bash
# 检查进程
# Windows
netstat -ano | findstr :5173
netstat -ano | findstr :3001

# 检查防火墙
# 确保允许 Node.js 访问网络
```

### 解决方案

```bash
# 1. 重启服务
# 按 Ctrl+C 停止
# 重新运行 npm run dev

# 2. 清除浏览器缓存
# 按 Ctrl+Shift+R 强制刷新

# 3. 尝试不同的端口
# 编辑 vite.config.ts
# 修改 server.port
```

---

## 🎯 快速修复命令

### 完全重置

```bash
# 1. 停止所有服务
# 按 Ctrl+C

# 2. 清理所有内容
rm -rf node_modules
rm -rf packages/*/node_modules
rm -rf packages/*/dist
npm cache clean --force

# Windows PowerShell:
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force packages/client/node_modules
Remove-Item -Recurse -Force packages/server/node_modules
Remove-Item -Recurse -Force packages/client/dist
Remove-Item -Recurse -Force packages/server/dist

# 3. 重新安装
npm install

# 4. 启动
npm run dev
```

---

## 🎯 使用 Docker（最可靠）

如果上面的方法都不行，使用 Docker：

```powershell
# 1. 启动 Docker Desktop

# 2. 运行
docker-compose up -d --build

# 3. 访问
# http://localhost
```

Docker 会自动处理所有依赖和配置问题。

---

## 🎯 最简单的方式

### 只使用前端（不需要后端）

```bash
# 1. 进入客户端目录
cd packages/client

# 2. 安装依赖
npm install

# 3. 启动
npm run dev

# 4. 访问
# http://localhost:5173/prompt-builder
```

这个页面完全独立，不需要后端！

---

## 📊 常见错误及解决方案

### 错误 1: "Cannot find module"

**原因：** 依赖未安装

**解决：**
```bash
npm install
```

---

### 错误 2: "Port already in use"

**原因：** 端口被占用

**解决：**
```bash
# 查找占用端口的进程
netstat -ano | findstr :5173

# 停止进程
taskkill /PID <进程ID> /F
```

---

### 错误 3: "EACCES: permission denied"

**原因：** 权限不足

**解决：**
```bash
# Windows: 以管理员身份运行
# Mac/Linux: 使用 sudo
sudo npm install
```

---

### 错误 4: "Network error"

**原因：** 网络问题

**解决：**
```bash
# 使用镜像
npm config set registry https://registry.npmmirror.com
npm install
```

---

### 错误 5: "TypeScript error"

**原因：** 类型检查失败

**解决：**
```bash
# 跳过类型检查构建
npm run build
# 而不是
npm run build:check
```

---

## 🆘 还是不行？

### 尝试这个最简单的方式

```bash
# 1. 只安装客户端
cd packages/client
npm install

# 2. 启动开发服务器
npm run dev

# 3. 访问 Prompt Builder
# http://localhost:5173/prompt-builder
```

这个页面不需要后端，应该能正常工作！

---

## 📞 获取帮助

### 收集信息

```bash
# 1. Node.js 版本
node --version

# 2. npm 版本
npm --version

# 3. 操作系统
# Windows: winver
# Mac: sw_vers
# Linux: uname -a

# 4. 错误日志
# 复制完整的错误信息
```

### 检查日志

```bash
# 开发模式日志
# 查看终端输出

# Docker 日志
docker-compose logs

# 构建日志
npm run build 2>&1 | tee build.log
```

---

## ✅ 验证修复

### 检查清单

- [ ] Node.js 版本 >= 18
- [ ] npm 版本 >= 8
- [ ] 依赖已安装
- [ ] 端口未被占用
- [ ] 服务正常启动
- [ ] 可以访问页面

---

## 🎉 成功启动后

### 访问地址

- **开发模式前端**: http://localhost:5173
- **开发模式后端**: http://localhost:3001
- **Docker 前端**: http://localhost
- **Docker 后端**: http://localhost:3001

### 测试功能

1. 访问 Prompt Builder 页面
2. 输入场景描述
3. 选择生成模式
4. 生成 Prompt
5. 查看历史记录
6. 测试导出功能

---

**🚀 如果还有问题，使用 Docker 是最可靠的方式！**

```powershell
docker-compose up -d --build
```

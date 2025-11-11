# 🚀 开始部署 Sora Prompt Generator

## ⚠️ 部署前准备

### 1. 启动 Docker Desktop

**当前状态：** Docker Desktop 未运行

**操作步骤：**
1. 在 Windows 开始菜单中搜索 "Docker Desktop"
2. 点击启动 Docker Desktop
3. 等待 Docker Desktop 完全启动（托盘图标显示为绿色）
4. 确认 Docker 引擎正在运行

**验证命令：**
```powershell
docker ps
```

如果看到容器列表（即使是空的），说明 Docker 已经启动成功。

---

## ✅ 环境配置已完成

我已经为你创建并配置了 `.env` 文件，包含以下安全配置：

- ✅ 数据库密码已设置
- ✅ Redis 密码已设置  
- ✅ 会话密钥已设置
- ✅ 所有必要的环境变量已配置

---

## 🚀 部署步骤

### 方法 1: 使用部署脚本（推荐）

**Windows PowerShell：**
```powershell
# 确保 Docker Desktop 正在运行
docker ps

# 执行部署
.\deploy.sh docker
```

**Git Bash：**
```bash
# 确保 Docker Desktop 正在运行
docker ps

# 执行部署
./deploy.sh docker
```

---

### 方法 2: 手动 Docker Compose 部署

```powershell
# 1. 停止旧容器（如果有）
docker-compose down

# 2. 构建并启动所有服务
docker-compose up -d --build

# 3. 查看容器状态
docker-compose ps

# 4. 查看日志
docker-compose logs -f
```

---

## 📊 验证部署

### 1. 检查容器状态

```powershell
docker-compose ps
```

**预期输出：**
```
NAME                COMMAND                  SERVICE             STATUS              PORTS
sora-client         "/docker-entrypoint.…"   client              running             0.0.0.0:80->80/tcp
sora-server         "docker-entrypoint.s…"   server              running             0.0.0.0:3001->3001/tcp
sora-postgres       "docker-entrypoint.s…"   postgres            running             5432/tcp
sora-redis          "docker-entrypoint.s…"   redis               running             6379/tcp
```

### 2. 运行健康检查

```powershell
.\health-check.sh
```

或手动检查：

```powershell
# 检查服务端
curl http://localhost:3001/health

# 检查客户端
curl http://localhost
```

### 3. 访问应用

- **客户端 UI：** http://localhost
- **API 文档：** http://localhost:3001/api-docs
- **健康检查：** http://localhost:3001/health

---

## 🔍 故障排除

### 问题 1: Docker Desktop 未启动

**错误信息：**
```
error during connect: ... The system cannot find the file specified
```

**解决方案：**
1. 启动 Docker Desktop
2. 等待完全启动（托盘图标变绿）
3. 重新运行部署命令

---

### 问题 2: 端口被占用

**错误信息：**
```
Bind for 0.0.0.0:80 failed: port is already allocated
```

**解决方案：**

**选项 A - 修改端口：**
编辑 `docker-compose.yml`，修改端口映射：
```yaml
client:
  ports:
    - "8080:80"  # 改为 8080
```

**选项 B - 停止占用端口的程序：**
```powershell
# 查找占用 80 端口的进程
netstat -ano | findstr :80

# 停止进程（替换 PID）
taskkill /PID <进程ID> /F
```

---

### 问题 3: 构建失败

**解决方案：**
```powershell
# 清理 Docker 缓存
docker system prune -a

# 重新构建
docker-compose up -d --build --force-recreate
```

---

### 问题 4: 容器启动失败

**查看日志：**
```powershell
# 查看所有日志
docker-compose logs

# 查看特定服务日志
docker-compose logs server
docker-compose logs client
docker-compose logs postgres
docker-compose logs redis
```

---

## 📝 部署后操作

### 1. 查看实时日志

```powershell
docker-compose logs -f
```

按 `Ctrl+C` 退出日志查看。

### 2. 重启服务

```powershell
# 重启所有服务
docker-compose restart

# 重启特定服务
docker-compose restart server
```

### 3. 停止服务

```powershell
# 停止但保留数据
docker-compose stop

# 停止并删除容器（保留数据卷）
docker-compose down

# 停止并删除所有内容（包括数据）
docker-compose down -v
```

### 4. 更新部署

```powershell
# 拉取最新代码
git pull

# 重新构建并部署
docker-compose up -d --build
```

---

## 🎯 快速命令参考

```powershell
# 查看状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 重启服务
docker-compose restart

# 停止服务
docker-compose stop

# 启动服务
docker-compose start

# 进入容器
docker-compose exec server sh
docker-compose exec client sh

# 查看资源使用
docker stats

# 清理未使用的资源
docker system prune
```

---

## 🎉 准备就绪

**现在请按照以下步骤操作：**

1. **启动 Docker Desktop**
   - 在开始菜单搜索并启动
   - 等待托盘图标变绿

2. **验证 Docker 运行**
   ```powershell
   docker ps
   ```

3. **执行部署**
   ```powershell
   docker-compose up -d --build
   ```

4. **访问应用**
   - 打开浏览器访问：http://localhost

---

**需要帮助？**
- 查看日志：`docker-compose logs -f`
- 运行健康检查：`.\health-check.sh`
- 查看详细文档：`QUICK_START.md`

# 基础设施测试指南

本文档提供了测试项目基础设施的步骤和检查清单。

## 前置条件检查

在开始测试之前，确保已安装以下软件：

```bash
# 检查Node.js版本（需要 >= 18.0.0）
node --version

# 检查npm版本（需要 >= 9.0.0）
npm --version

# 检查PostgreSQL（需要 >= 15）
psql --version

# 检查Redis（需要 >= 7）
redis-cli --version

# 检查FFmpeg
ffmpeg -version
```

## 测试步骤

### 1. 安装依赖

```bash
# 在项目根目录执行
npm install
```

**预期结果：**
- ✅ 所有依赖成功安装
- ✅ 没有错误或警告
- ✅ 创建了 node_modules 目录

**常见问题：**
- 如果遇到权限错误，尝试使用管理员权限
- 如果网络慢，可以配置npm镜像：`npm config set registry https://registry.npmmirror.com`

---

### 2. 启动PostgreSQL和Redis

#### 方式A：使用Docker（推荐）

```bash
# 启动数据库服务
docker-compose up -d postgres redis

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f postgres redis
```

**预期结果：**
- ✅ PostgreSQL运行在端口5432
- ✅ Redis运行在端口6379
- ✅ 容器状态为"Up"

#### 方式B：本地安装

**Windows:**
```bash
# 启动PostgreSQL
net start postgresql-x64-15

# 启动Redis
redis-server
```

**macOS:**
```bash
# 启动PostgreSQL
brew services start postgresql

# 启动Redis
brew services start redis
```

**Linux:**
```bash
# 启动PostgreSQL
sudo systemctl start postgresql

# 启动Redis
sudo systemctl start redis
```

---

### 3. 配置环境变量

```bash
# 复制环境变量模板
cp packages/server/.env.example packages/server/.env

# 编辑配置文件
# Windows: notepad packages/server/.env
# macOS/Linux: nano packages/server/.env
```

**必须配置的项：**
```env
DATABASE_URL=postgresql://sora_user:sora_password@localhost:5432/sora_generator
REDIS_URL=redis://localhost:6379
```

**可选配置：**
```env
OPENAI_API_KEY=your_key_here  # 用于Prompt优化
SORA2_API_KEY=your_key_here   # 用于视频生成
```

---

### 4. 测试数据库连接

```bash
# 测试PostgreSQL和Redis连接
npm run db:test --workspace=@sora/server
```

**预期输出：**
```
🧪 Testing database and Redis connections...

1️⃣  Testing PostgreSQL connection...
✅ Database connection test successful: 2024-01-01T00:00:00.000Z
   Database: sora_generator
   User: sora_user
   Version: PostgreSQL 15.x

2️⃣  Testing Redis connection...
✅ Redis connection test successful: PONG
   Test write/read: ✅ Success

✅ All connections successful!
```

**如果失败：**

**PostgreSQL连接失败：**
```bash
# 检查PostgreSQL是否运行
# Windows
sc query postgresql-x64-15

# macOS/Linux
pg_isready

# 手动连接测试
psql -U sora_user -d sora_generator -h localhost
```

**Redis连接失败：**
```bash
# 检查Redis是否运行
redis-cli ping
# 应该返回: PONG

# 检查端口
# Windows
netstat -an | findstr 6379

# macOS/Linux
lsof -i :6379
```

---

### 5. 运行数据库迁移

```bash
# 创建数据库表
npm run db:migrate
```

**预期输出：**
```
🚀 Starting database migrations...

✅ Database connection test successful: ...
Found 1 migration files

▶️  Executing 001_initial_schema...
✅ 001_initial_schema executed successfully

✅ Successfully executed 1 migration(s)
```

**验证表是否创建：**
```bash
# 连接到数据库
psql -U sora_user -d sora_generator

# 列出所有表
\dt

# 应该看到以下表：
# - projects
# - character_profiles
# - scene_profiles
# - script_segments
# - script_segment_characters
# - video_segments
# - generation_tasks
# - project_versions
# - migrations

# 退出
\q
```

---

### 6. 启动后端服务器

```bash
# 启动后端开发服务器
npm run dev:server
```

**预期输出：**
```
🔌 Connecting to database...
✅ Database connection test successful: ...
📊 Database connection established

🔌 Connecting to Redis...
✅ Redis: Connection established
✅ Redis connection test successful: PONG

✅ Server started successfully!
🚀 Server running on port 3001
📝 Environment: development
🔗 API: http://localhost:3001/api
💚 Health: http://localhost:3001/health
```

**测试API端点：**

在新的终端窗口中：

```bash
# 测试健康检查
curl http://localhost:3001/health

# 预期响应：
# {
#   "status": "ok",
#   "timestamp": "...",
#   "environment": "development",
#   "services": {
#     "database": "connected",
#     "redis": "connected"
#   }
# }

# 测试API根路径
curl http://localhost:3001/api/v1

# 预期响应：
# {
#   "success": true,
#   "message": "Sora2 Continuous Video Generator API",
#   "data": { ... }
# }
```

---

### 7. 启动前端应用

在新的终端窗口中：

```bash
# 启动前端开发服务器
npm run dev:client
```

**预期输出：**
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h to show help
```

**测试前端：**

1. 打开浏览器访问 http://localhost:3000
2. 应该看到首页，显示"欢迎使用 Sora2 连续视频生成系统"
3. 检查浏览器控制台，不应该有错误

---

### 8. 测试前后端通信

在浏览器控制台中执行：

```javascript
// 测试API调用
fetch('http://localhost:3001/api/v1')
  .then(res => res.json())
  .then(data => console.log('API Response:', data))
  .catch(err => console.error('Error:', err));
```

**预期结果：**
- ✅ 成功获取响应
- ✅ 没有CORS错误
- ✅ 返回正确的JSON数据

---

### 9. 同时启动前后端（推荐）

停止之前的进程，然后：

```bash
# 同时启动前后端
npm run dev
```

这将使用 `concurrently` 同时运行前后端服务器。

---

## 完整测试检查清单

### ✅ 环境检查
- [ ] Node.js >= 18.0.0
- [ ] npm >= 9.0.0
- [ ] PostgreSQL >= 15
- [ ] Redis >= 7
- [ ] FFmpeg已安装

### ✅ 依赖安装
- [ ] 根目录依赖安装成功
- [ ] 服务器依赖安装成功
- [ ] 客户端依赖安装成功

### ✅ 数据库配置
- [ ] PostgreSQL运行正常
- [ ] Redis运行正常
- [ ] 环境变量配置正确
- [ ] 数据库连接测试通过
- [ ] 数据库迁移成功
- [ ] 所有表创建成功

### ✅ 后端服务
- [ ] 服务器启动成功
- [ ] 数据库连接正常
- [ ] Redis连接正常
- [ ] 健康检查端点响应正常
- [ ] API端点可访问

### ✅ 前端应用
- [ ] 开发服务器启动成功
- [ ] 首页加载正常
- [ ] 没有控制台错误
- [ ] 样式显示正常

### ✅ 集成测试
- [ ] 前后端通信正常
- [ ] 没有CORS错误
- [ ] API代理工作正常

---

## 故障排除

### 问题1：端口被占用

**错误信息：** `Error: listen EADDRINUSE: address already in use :::3001`

**解决方案：**
```bash
# Windows - 查找并结束占用端口的进程
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3001 | xargs kill -9
```

或者修改端口：
```env
# packages/server/.env
PORT=3002
```

### 问题2：数据库连接失败

**错误信息：** `Error: connect ECONNREFUSED 127.0.0.1:5432`

**解决方案：**
1. 确认PostgreSQL正在运行
2. 检查连接字符串是否正确
3. 确认数据库和用户已创建：
```bash
# 创建数据库和用户
psql -U postgres
CREATE DATABASE sora_generator;
CREATE USER sora_user WITH PASSWORD 'sora_password';
GRANT ALL PRIVILEGES ON DATABASE sora_generator TO sora_user;
\q
```

### 问题3：Redis连接失败

**错误信息：** `Error: connect ECONNREFUSED 127.0.0.1:6379`

**解决方案：**
1. 确认Redis正在运行：`redis-cli ping`
2. 检查Redis配置文件
3. 尝试重启Redis服务

### 问题4：前端无法连接后端

**错误信息：** `Network Error` 或 `CORS Error`

**解决方案：**
1. 确认后端服务器正在运行
2. 检查 `vite.config.ts` 中的代理配置
3. 检查后端CORS配置
4. 清除浏览器缓存

### 问题5：TypeScript错误

**解决方案：**
```bash
# 清理并重新安装
rm -rf node_modules package-lock.json
npm install

# 重新构建TypeScript
npm run build
```

---

## 性能基准测试

### API响应时间

```bash
# 测试健康检查端点
curl -w "@-" -o /dev/null -s http://localhost:3001/health <<'EOF'
    time_namelookup:  %{time_namelookup}\n
       time_connect:  %{time_connect}\n
    time_appconnect:  %{time_appconnect}\n
      time_redirect:  %{time_redirect}\n
   time_starttransfer:  %{time_starttransfer}\n
                     ----------\n
         time_total:  %{time_total}\n
EOF
```

**预期结果：**
- time_total < 100ms（本地）

### 数据库查询性能

```bash
# 在psql中执行
\timing on
SELECT * FROM projects LIMIT 10;
```

**预期结果：**
- 查询时间 < 10ms

---

## 下一步

如果所有测试都通过：

1. ✅ 基础设施搭建完成
2. ✅ 可以开始实现业务逻辑
3. ✅ 继续任务2：数据模型和基础服务实现

如果有测试失败：

1. 查看上面的故障排除部分
2. 检查日志文件
3. 确认所有依赖都已正确安装
4. 如需帮助，提供完整的错误信息

---

## 测试报告模板

完成测试后，可以使用以下模板记录结果：

```
测试日期：____________________
测试人员：____________________

环境信息：
- OS: ____________________
- Node.js: ____________________
- PostgreSQL: ____________________
- Redis: ____________________

测试结果：
[ ] 所有测试通过
[ ] 部分测试失败（详见下方）

失败的测试：
1. ____________________
2. ____________________

备注：
____________________
____________________
```

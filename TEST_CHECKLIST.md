# 基础设施测试检查清单

使用此清单验证项目基础设施是否正常工作。

## 🔧 环境准备

- [ ] Node.js >= 18.0.0 已安装
- [ ] npm >= 9.0.0 已安装
- [ ] PostgreSQL >= 15 已安装
- [ ] Redis >= 7 已安装
- [ ] FFmpeg 已安装
- [ ] Git 已安装

**验证命令：**
```bash
npm run test:setup
```

---

## 📦 项目设置

- [ ] 项目已克隆/下载
- [ ] 根目录依赖已安装 (`npm install`)
- [ ] 服务器依赖已安装
- [ ] 客户端依赖已安装
- [ ] 没有安装错误

**验证：**
```bash
ls node_modules
ls packages/server/node_modules
ls packages/client/node_modules
```

---

## 🗄️ 数据库配置

- [ ] PostgreSQL 服务正在运行
- [ ] Redis 服务正在运行
- [ ] 数据库 `sora_generator` 已创建
- [ ] 数据库用户 `sora_user` 已创建
- [ ] `.env` 文件已配置

**验证命令：**
```bash
# PostgreSQL
psql -U sora_user -d sora_generator -c "SELECT version();"

# Redis
redis-cli ping

# 连接测试
npm run db:test
```

**预期结果：**
```
✅ Database connection test successful
✅ Redis connection test successful
✅ All connections successful!
```

---

## 🔄 数据库迁移

- [ ] 迁移脚本执行成功
- [ ] 所有表已创建
- [ ] 索引已创建
- [ ] 触发器已创建

**验证命令：**
```bash
npm run db:migrate
```

**检查表：**
```bash
psql -U sora_user -d sora_generator -c "\dt"
```

**应该看到的表：**
- projects
- character_profiles
- scene_profiles
- script_segments
- script_segment_characters
- video_segments
- generation_tasks
- project_versions
- migrations

---

## 🚀 后端服务器

- [ ] 服务器启动无错误
- [ ] 数据库连接成功
- [ ] Redis连接成功
- [ ] 监听端口3001
- [ ] 健康检查端点响应正常
- [ ] API端点可访问

**启动命令：**
```bash
npm run dev:server
```

**预期输出：**
```
✅ Database connection test successful
✅ Redis: Connection established
✅ Server started successfully!
🚀 Server running on port 3001
```

**测试端点：**
```bash
# 健康检查
curl http://localhost:3001/health

# API根路径
curl http://localhost:3001/api/v1

# 项目列表（应返回空数组）
curl http://localhost:3001/api/v1/projects
```

**预期响应：**
```json
{
  "success": true,
  "message": "...",
  "data": { ... },
  "timestamp": "..."
}
```

---

## 🎨 前端应用

- [ ] 开发服务器启动无错误
- [ ] 监听端口3000
- [ ] 首页加载正常
- [ ] 样式显示正常
- [ ] 没有控制台错误
- [ ] 路由工作正常

**启动命令：**
```bash
npm run dev:client
```

**预期输出：**
```
VITE v4.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

**浏览器测试：**
1. 访问 http://localhost:3000
2. 应该看到首页
3. 打开开发者工具，检查：
   - [ ] 没有JavaScript错误
   - [ ] 没有CSS加载错误
   - [ ] 网络请求正常

---

## 🔗 前后端集成

- [ ] 前端可以访问后端API
- [ ] 没有CORS错误
- [ ] API代理工作正常
- [ ] 数据可以正常传输

**测试方法：**

在浏览器控制台执行：
```javascript
fetch('/api/v1')
  .then(res => res.json())
  .then(data => console.log('Success:', data))
  .catch(err => console.error('Error:', err));
```

**预期结果：**
- 成功获取响应
- 没有CORS错误
- 返回正确的JSON数据

---

## 🐳 Docker环境（可选）

- [ ] Docker已安装
- [ ] Docker Compose已安装
- [ ] 容器启动成功
- [ ] 所有服务运行正常

**启动命令：**
```bash
docker-compose up -d
```

**检查状态：**
```bash
docker-compose ps
```

**预期输出：**
```
NAME                STATUS
sora-postgres       Up
sora-redis          Up
sora-server         Up
sora-client         Up
```

---

## 📊 性能测试

- [ ] API响应时间 < 100ms
- [ ] 数据库查询 < 10ms
- [ ] 前端首次加载 < 3s
- [ ] 内存使用正常

**测试API响应时间：**
```bash
time curl http://localhost:3001/health
```

---

## 🔍 代码质量检查

- [ ] ESLint检查通过
- [ ] TypeScript编译无错误
- [ ] Prettier格式化正确

**验证命令：**
```bash
# Lint检查
npm run lint

# TypeScript检查
npm run build

# 格式化
npm run format
```

---

## 📝 文档完整性

- [ ] README.md 存在
- [ ] GETTING_STARTED.md 存在
- [ ] TESTING.md 存在
- [ ] QUICKSTART.md 存在
- [ ] API.md 存在
- [ ] DATABASE.md 存在

---

## ✅ 最终验证

### 完整流程测试

1. **停止所有服务**
```bash
# 停止前后端
Ctrl+C

# 停止Docker（如果使用）
docker-compose down
```

2. **清理并重新开始**
```bash
# 重置数据库
npm run db:reset
npm run db:migrate
```

3. **启动所有服务**
```bash
# 启动数据库
docker-compose up -d postgres redis

# 启动应用
npm run dev
```

4. **验证**
- [ ] 前端可访问 (http://localhost:3000)
- [ ] 后端可访问 (http://localhost:3001)
- [ ] 健康检查通过
- [ ] 没有错误日志

---

## 🎯 测试结果

### 通过标准

- ✅ 所有环境检查通过
- ✅ 数据库连接正常
- ✅ 服务器启动成功
- ✅ 前端加载正常
- ✅ 前后端通信正常

### 如果测试失败

1. 查看 [TESTING.md](./TESTING.md) 的故障排除部分
2. 检查错误日志
3. 确认所有依赖已安装
4. 验证配置文件正确

---

## 📋 测试报告

**测试日期：** _______________

**测试人员：** _______________

**环境信息：**
- OS: _______________
- Node.js: _______________
- PostgreSQL: _______________
- Redis: _______________

**测试结果：**
- [ ] ✅ 所有测试通过
- [ ] ⚠️ 部分测试通过
- [ ] ❌ 测试失败

**备注：**
_________________________________
_________________________________
_________________________________

---

## 🚀 下一步

测试通过后，你可以：

1. ✅ 开始实现业务逻辑
2. ✅ 继续任务2：数据模型和基础服务实现
3. ✅ 开发新功能
4. ✅ 编写测试用例

**推荐阅读：**
- [API文档](./packages/server/API.md)
- [数据库文档](./packages/server/DATABASE.md)
- [前端文档](./packages/client/FRONTEND.md)
- [设计文档](./.kiro/specs/sora2-continuous-video-generator/design.md)

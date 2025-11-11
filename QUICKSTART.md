# 快速启动指南

5分钟内启动项目！

## 步骤1：检查环境 (1分钟)

```bash
# 运行自动检查脚本
npm run test:setup
```

如果有❌标记，请先安装缺失的工具。

## 步骤2：安装依赖 (2分钟)

```bash
npm install
```

## 步骤3：启动数据库 (1分钟)

### 使用Docker（推荐）

```bash
docker-compose up -d postgres redis
```

### 或使用本地服务

确保PostgreSQL和Redis正在运行。

## 步骤4：配置和初始化 (1分钟)

```bash
# 复制环境变量
cp packages/server/.env.example packages/server/.env

# 测试连接
npm run db:test

# 创建数据库表
npm run db:migrate
```

## 步骤5：启动应用 (立即)

```bash
# 同时启动前后端
npm run dev
```

## 访问应用

- **前端**: http://localhost:3000
- **后端API**: http://localhost:3001/api/v1
- **健康检查**: http://localhost:3001/health

## 验证

打开浏览器访问 http://localhost:3000，你应该看到：

```
欢迎使用 Sora2 连续视频生成系统
```

## 遇到问题？

查看 [TESTING.md](./TESTING.md) 获取详细的故障排除指南。

## 下一步

- 阅读 [API文档](./packages/server/API.md)
- 查看 [数据库文档](./packages/server/DATABASE.md)
- 开始开发新功能！

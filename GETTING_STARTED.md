# 快速启动指南

## 1. 安装依赖

```bash
# 在项目根目录执行
npm install
```

这将安装所有工作区（workspace）的依赖。

## 2. 配置环境变量

```bash
# 复制环境变量模板
cp packages/server/.env.example packages/server/.env
```

编辑 `packages/server/.env` 文件，配置以下关键项：

```env
# 数据库配置
DATABASE_URL=postgresql://sora_user:sora_password@localhost:5432/sora_generator

# Redis配置
REDIS_URL=redis://localhost:6379

# OpenAI API密钥（用于Prompt优化）
OPENAI_API_KEY=your_openai_api_key_here

# Sora2 API密钥（如果有）
SORA2_API_KEY=your_sora2_api_key_here
```

## 3. 启动开发环境

### 方式一：使用Docker（推荐）

```bash
# 启动所有服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

访问：
- 前端：http://localhost:3000
- 后端API：http://localhost:3001/api
- 健康检查：http://localhost:3001/health

### 方式二：本地开发

确保已安装并启动：
- PostgreSQL (端口 5432)
- Redis (端口 6379)
- FFmpeg

```bash
# 同时启动前后端
npm run dev

# 或分别启动
npm run dev:server  # 后端
npm run dev:client  # 前端
```

## 4. 测试数据库连接

```bash
# 测试PostgreSQL和Redis连接
npm run db:test --workspace=@sora/server
```

如果连接成功，继续下一步。

## 5. 初始化数据库

```bash
# 运行数据库迁移脚本
npm run db:migrate
```

这将创建所有必要的表和索引。

## 6. 验证安装

1. 访问 http://localhost:3000 查看前端页面
2. 访问 http://localhost:3001/health 检查后端健康状态
3. 应该看到类似以下响应：

```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

## 常见问题

### 端口被占用

如果端口3000或3001被占用，可以修改：
- 前端：`packages/client/vite.config.ts` 中的 `server.port`
- 后端：`packages/server/.env` 中的 `PORT`

### FFmpeg未安装

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt-get install ffmpeg
```

**Windows:**
下载并安装：https://ffmpeg.org/download.html

### 数据库连接失败

确保PostgreSQL正在运行：
```bash
# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql

# 或使用Docker
docker-compose up -d postgres
```

## 下一步

- 查看 [任务列表](.kiro/specs/sora2-continuous-video-generator/tasks.md) 了解开发进度
- 阅读 [设计文档](.kiro/specs/sora2-continuous-video-generator/design.md) 了解系统架构
- 开始实现下一个任务：配置数据库和Redis

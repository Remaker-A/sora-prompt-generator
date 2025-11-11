# Sora2 视频生成系统 - 后端服务

## 📋 概述

这是 Sora2 视频生成辅助系统的后端服务，提供 Prompt 智能生成、项目管理、角色管理等核心功能。

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 数据库迁移
```bash
npm run db:migrate
```

## 🧪 测试 Prompt 生成系统

我们提供了一个交互式测试工具，支持两种生成模式：

### 交互式测试（推荐）
```bash
npm run test:prompt
```

### 快速测试命令

**自动生成模式：**
```bash
npm run test:prompt:auto -- --input "一个女孩在花园里"
```

**填空式生成模式：**
```bash
npm run test:prompt:guided -- --input "女孩走进花园"
```

### 详细文档
- [如何启动测试](./如何启动测试.md) - 快速入门
- [测试工具快速参考](./QUICK_TEST.md)
- [测试工具使用说明](./测试工具使用说明.md)
- [Prompt系统指南](./PROMPT_SYSTEM_GUIDE.md)

## 📖 核心功能

### 1. Prompt 智能生成系统

支持两种生成模式：

#### ⚡ 自动生成模式
- 快速生成，系统智能补全
- 适合快速原型、测试、简单场景
- 即时生成结果

#### 🎯 填空式生成模式
- 逐步填写，精确控制每个细节
- 适合正式项目、复杂场景
- 生成质量更高

### 2. 项目管理
- 创建和管理视频项目
- 项目配置和元数据管理

### 3. 角色管理
- 角色档案创建和维护
- 角色特征一致性保证

### 4. 脚本管理
- 脚本分段和管理
- 场景描述和时间轴

## 🛠️ 可用命令

```bash
# 开发
npm run dev              # 启动开发服务器（热重载）
npm run build            # 构建生产版本
npm run start            # 启动生产服务器

# 测试
npm run test             # 运行单元测试
npm run test:prompt      # 测试 Prompt 生成系统（交互式）
npm run test:prompt:single    # 快速单次生成测试
npm run test:prompt:sequence  # 快速序列生成测试

# 数据库
npm run db:migrate       # 运行数据库迁移
npm run db:reset         # 重置数据库
npm run db:test          # 测试数据库连接
```

## 📁 项目结构

```
packages/server/
├── src/
│   ├── config/          # 配置文件
│   ├── models/          # 数据模型
│   ├── routes/          # API 路由
│   ├── services/        # 业务逻辑服务
│   ├── prompt/          # Prompt 生成系统
│   │   ├── PromptGenerationManager.ts    # 生成管理器
│   │   ├── SingleGenerationStrategy.ts   # 单次生成策略
│   │   ├── SequenceGenerationStrategy.ts # 序列生成策略
│   │   └── ...
│   ├── middleware/      # 中间件
│   └── index.ts         # 入口文件
├── test-prompt-generator.ts  # Prompt 测试工具
├── migrations/          # 数据库迁移文件
└── package.json
```

## 🎯 Prompt 生成系统架构

```
用户输入
    ↓
PromptGenerationManager (管理器)
    ↓
    ├─→ SingleGenerationStrategy (单次生成)
    │   └─→ 高质量单个 Prompt
    │
    └─→ SequenceGenerationStrategy (序列生成)
        └─→ 连续一致的 Prompt 序列
```

## 📊 API 端点

### Prompt 生成
- `POST /api/prompts/generate` - 生成 Prompt
- `POST /api/prompts/batch` - 批量生成

### 项目管理
- `GET /api/projects` - 获取项目列表
- `POST /api/projects` - 创建项目
- `GET /api/projects/:id` - 获取项目详情
- `PUT /api/projects/:id` - 更新项目
- `DELETE /api/projects/:id` - 删除项目

### 角色管理
- `GET /api/characters` - 获取角色列表
- `POST /api/characters` - 创建角色
- `GET /api/characters/:id` - 获取角色详情

详细 API 文档：[API.md](./API.md)

## 🔧 配置

### 环境变量

创建 `.env` 文件：

```env
# 服务器配置
PORT=3001
NODE_ENV=development

# 数据库配置
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sora_db
DB_USER=postgres
DB_PASSWORD=your_password

# Redis 配置
REDIS_HOST=localhost
REDIS_PORT=6379

# OpenAI API（可选）
OPENAI_API_KEY=your_api_key
```

## 📚 相关文档

- [快速测试指南](./QUICK_TEST.md) - 快速开始测试
- [完整测试指南](./PROMPT_TEST_GUIDE.md) - 详细的测试文档
- [Prompt 系统指南](./PROMPT_SYSTEM_GUIDE.md) - Prompt 生成系统说明
- [双模式系统](./src/prompt/DUAL_MODE_SYSTEM.md) - 两种生成模式详解
- [API 文档](./API.md) - 完整的 API 参考

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

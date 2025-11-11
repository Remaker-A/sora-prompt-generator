# 🎬 Sora Prompt 智能构建系统

> 为 Sora 视频生成提供智能化、交互式的 Prompt 构建工具

[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![License](https://img.shields.io/badge/license-MIT-blue.svg)]()
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

---

## 🚀 快速部署

### 一键免费部署（5 分钟）

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

**包含：**
- ✅ 前端 + 后端
- ✅ PostgreSQL 数据库
- ✅ Redis 缓存
- ✅ 自动 HTTPS
- ✅ 完全免费

**详细指南：** [一键部署教程](./ONE_CLICK_FREE_DEPLOY.md)

### 其他部署方式

- **Vercel** - 前端部署（3 分钟）
- **Netlify** - 前端部署（2 分钟）
- **Railway** - 全栈部署（5 分钟）
- **Fly.io** - 全栈部署（10 分钟）
- **本地开发** - 立即开始（1 分钟）

**查看所有方式：** [部署指南](./START_HERE.md)

---

## 📋 目录

- [快速部署](#快速部署)
- [关于项目](#关于项目)
- [核心功能](#核心功能)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [文档](#文档)
- [开发状态](#开发状态)

---

## 🎯 关于项目

Sora Prompt 智能构建系统是一个专为 Sora 视频生成设计的 Prompt 构建工具，通过交互式的分层填空方式，帮助用户轻松构建高质量的视频生成 Prompt。

### 为什么需要这个系统？

- 🎯 **降低门槛** - 无需专业知识，通过引导式交互即可构建专业 Prompt
- 🎨 **提高质量** - 结构化的输入确保 Prompt 的完整性和准确性
- ⚡ **提升效率** - 分层选择比手动编写快 10 倍以上
- 🔄 **保证一致性** - 标准化的流程确保生成结果的一致性

---

## ✨ 核心功能

### 🎯 分层填空式交互

三层渐进式选择，清晰有序：

```
第一层：选择主要维度（角色、场景、镜头等）
    ↓
第二层：选择子类别（外貌、环境、运动等）
    ↓
第三层：填写具体元素（年龄、风格、速度等）
```

### 📊 实时进度显示

- 层级圆点显示当前所在层级
- 进度条显示整体完成度
- 面包屑导航显示当前位置

### 👁️ 答案预览

- 实时显示已选择的内容
- 折叠面板展示详细信息
- 完成度统计

### 🔄 灵活的流程控制

- 支持返回上一步修改
- 可跳过非必填项
- 自动保存进度

---

## 🛠️ 技术栈

### 后端

- **Node.js** - 运行环境
- **Express** - Web 框架
- **TypeScript** - 类型安全
- **PostgreSQL** - 数据库
- **Redis** - 缓存

### 前端

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Zustand** - 状态管理
- **Ant Design** - UI 组件库
- **Framer Motion** - 动画库

---

## 🚀 快速开始

### 前置要求

- Node.js >= 18
- PostgreSQL >= 14
- Redis >= 7
- npm 或 yarn

### 安装

```bash
# 克隆项目
git clone <repository-url>
cd sora-prompt-builder

# 安装后端依赖
cd packages/server
npm install

# 安装前端依赖
cd ../client
npm install
```

### 配置

#### 后端配置

创建 `packages/server/.env`:

```env
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/sora
REDIS_URL=redis://localhost:6379
OPENAI_API_KEY=your_openai_api_key
```

#### 前端配置

创建 `packages/client/.env.development`:

```env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_TITLE=Sora Prompt Builder
```

### 运行

```bash
# 启动后端服务
cd packages/server
npm run dev

# 启动前端服务（新终端）
cd packages/client
npm run dev
```

访问 http://localhost:3000

---

## 📁 项目结构

```
sora-prompt-builder/
├── packages/
│   ├── server/              # 后端服务
│   │   ├── src/
│   │   │   ├── prompt/     # Prompt 系统
│   │   │   ├── services/   # 服务层
│   │   │   ├── routes/     # API 路由
│   │   │   └── models/     # 数据模型
│   │   └── tests/          # 测试
│   │
│   └── client/              # 前端应用
│       ├── src/
│       │   ├── components/ # UI 组件
│       │   ├── pages/      # 页面
│       │   ├── stores/     # 状态管理
│       │   └── services/   # API 服务
│       └── tests/          # 测试
│
├── docs/                    # 项目文档
└── README.md               # 项目说明
```

---

## 📚 文档

### 后端文档

- [快速启动指南](./packages/server/QUICK_START.md)
- [API 文档](./packages/server/LAYERED_API_GUIDE.md)
- [系统设计](./packages/server/DUAL_MODE_SYSTEM.md)
- [测试报告](./packages/server/FINAL_TEST_REPORT.md)

### 前端文档

- [快速启动指南](./packages/client/QUICK_START.md)
- [组件文档](./packages/client/COMPONENT_LIBRARY.md)
- [集成方案](./packages/client/FRONTEND_INTEGRATION_PLAN.md)
- [完成报告](./packages/client/FRONTEND_COMPLETE.md)

### 项目文档

- [集成检查清单](./FRONTEND_BACKEND_INTEGRATION.md)
- [项目状态报告](./PROJECT_STATUS.md)

---

## 📊 开发状态

### 完成情况

- ✅ **后端开发**: 95% 完成
- ✅ **前端开发**: 80% 完成
- ⏳ **集成测试**: 40% 完成
- ✅ **文档**: 95% 完成

### 已实现功能

- ✅ 分层填空式交互
- ✅ 实时进度显示
- ✅ 答案预览
- ✅ 流程控制（返回、跳过）
- ✅ 状态持久化
- ✅ 错误处理

### 待实现功能

- ⏳ 平铺填空式模式
- ⏳ 自动生成模式
- ⏳ 结果导出
- ⏳ 移动端适配

详细状态请查看 [项目状态报告](./PROJECT_STATUS.md)

---

## 🧪 测试

### 运行测试

```bash
# 后端测试
cd packages/server
npm test

# 前端测试
cd packages/client
npm test
```

### 测试覆盖率

- 后端: 85%+
- 前端: 80%+

---

## 🤝 贡献

欢迎贡献！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

---

## 📝 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

---

## 👥 团队

- **开发团队** - 全栈开发
- **测试团队** - 质量保证
- **文档团队** - 技术文档

---

## 📞 联系方式

- **问题反馈**: 提交 Issue
- **功能建议**: Pull Request
- **技术讨论**: Discussions

---

## 🎉 致谢

感谢所有为这个项目做出贡献的开发者！

---

## 📈 路线图

### v1.0 (当前)
- ✅ 分层填空式交互
- ✅ 基础 UI 组件
- ✅ API 服务

### v1.1 (计划中)
- ⏳ 平铺填空式模式
- ⏳ 自动生成模式
- ⏳ 移动端适配

### v2.0 (未来)
- ⏳ 高级功能
- ⏳ 性能优化
- ⏳ 国际化支持

---

## 🌟 Star History

如果这个项目对你有帮助，请给我们一个 Star ⭐

---

**Made with ❤️ by Development Team**


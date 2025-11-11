# Sora2 视频生成系统 - 前端应用

基于 React + TypeScript + Vite + Tailwind CSS 构建的现代化前端应用。

## 技术栈

- **React 18** - UI框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **React Router** - 路由管理
- **Zustand** - 状态管理
- **Axios** - HTTP客户端

## 项目结构

```
src/
├── components/        # 可复用组件
│   ├── Layout.tsx
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   ├── Modal.tsx
│   └── Loading.tsx
├── pages/            # 页面组件
│   ├── HomePage.tsx
│   ├── ProjectsPage.tsx
│   └── ProjectDetailPage.tsx
├── services/         # API服务
│   ├── api.ts
│   ├── projectService.ts
│   ├── promptService.ts
│   ├── generationService.ts
│   └── videoService.ts
├── stores/           # 状态管理
│   └── projectStore.ts
├── types/            # TypeScript类型定义
│   └── index.ts
├── App.tsx           # 根组件
├── main.tsx          # 入口文件
└── index.css         # 全局样式
```

## 核心功能

### 1. 项目管理
- 创建、编辑、删除项目
- 项目列表展示
- 项目详情查看

### 2. 角色和场景管理
- 创建角色档案
- 创建场景档案
- 管理一致性关键词

### 3. 剧本编辑
- 创建剧本片段
- 拖拽排序
- 关联角色和场景

### 4. Prompt生成
- 智能Prompt生成
- ChatGPT优化
- 一致性验证

### 5. 视频生成
- API自动生成模式
- 手动上传模式
- 任务队列管理

### 6. 视频处理
- 视频拼接
- 过渡效果
- 基础剪辑
- 导出功能

## 开发指南

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

## 组件使用示例

### Button组件

```tsx
import Button from '@/components/Button';

<Button variant="primary" size="md" onClick={handleClick}>
  点击我
</Button>
```

### Input组件

```tsx
import Input from '@/components/Input';

<Input
  label="项目名称"
  placeholder="输入项目名称"
  required
  error={errors.name}
/>
```

### Modal组件

```tsx
import Modal from '@/components/Modal';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="创建项目"
>
  <form>...</form>
</Modal>
```

## API调用

```tsx
import projectService from '@/services/projectService';

const response = await projectService.getProjects();
const projects = response.data;
```

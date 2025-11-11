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
├── components/          # 可复用组件
│   ├── Layout.tsx
│   ├── Button.tsx
│   ├── LoadingSpinner.tsx
│   └── ErrorMessage.tsx
├── pages/              # 页面组件
│   ├── HomePage.tsx
│   ├── ProjectsPage.tsx
│   └── ProjectDetailPage.tsx
├── services/           # API服务
│   ├── api.ts
│   └── projectService.ts
├── stores/             # Zustand状态管理
│   └── projectStore.ts
├── types/              # TypeScript类型定义
├── utils/              # 工具函数
├── App.tsx             # 应用根组件
├── main.tsx            # 应用入口
└── index.css           # 全局样式
```

## 开发指南

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 状态管理

使用 Zustand 进行状态管理，示例：

```typescript
import { useProjectStore } from './stores/projectStore';

function MyComponent() {
  const { projects, loading, setProjects } = useProjectStore();
  
  // 使用状态...
}
```

## API调用

使用封装的 API 客户端：

```typescript
import projectService from './services/projectService';

// 获取项目列表
const response = await projectService.getProjects();

// 创建项目
const newProject = await projectService.createProject({
  name: '我的项目',
  description: '项目描述',
});
```

## 组件开发

### 创建新页面

1. 在 `src/pages/` 创建新组件
2. 在 `src/App.tsx` 添加路由
3. 在导航中添加链接

### 创建可复用组件

1. 在 `src/components/` 创建组件
2. 使用 TypeScript 定义 props 接口
3. 导出组件供其他地方使用

示例：

```typescript
interface MyComponentProps {
  title: string;
  onAction: () => void;
}

function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <div>
      <h2>{title}</h2>
      <button onClick={onAction}>Action</button>
    </div>
  );
}

export default MyComponent;
```

## 样式指南

使用 Tailwind CSS 工具类：

```tsx
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">标题</h2>
  <p className="text-gray-600">内容</p>
</div>
```

### 主题颜色

- Primary: `primary-{50-900}`
- Gray: `gray-{50-900}`
- Red: `red-{50-900}`
- Green: `green-{50-900}`
- Blue: `blue-{50-900}`

## 环境变量

在 `.env` 文件中配置：

```env
VITE_API_URL=http://localhost:3001/api/v1
```

在代码中使用：

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 最佳实践

1. **组件拆分** - 保持组件小而专注
2. **类型安全** - 为所有 props 和状态定义类型
3. **错误处理** - 使用 try-catch 处理异步操作
4. **加载状态** - 显示加载指示器提升用户体验
5. **响应式设计** - 使用 Tailwind 的响应式类
6. **代码复用** - 提取可复用的逻辑和组件

## 常见问题

### API请求失败

检查：
1. 后端服务是否运行
2. API URL 配置是否正确
3. 网络连接是否正常

### 样式不生效

确保：
1. Tailwind CSS 已正确配置
2. 类名拼写正确
3. 没有被其他样式覆盖

### 路由不工作

检查：
1. React Router 配置是否正确
2. 路由路径是否匹配
3. 浏览器控制台是否有错误

## 下一步

- [ ] 实现角色管理页面
- [ ] 实现场景管理页面
- [ ] 实现剧本编辑器
- [ ] 实现视频生成界面
- [ ] 实现时间轴编辑器
- [ ] 添加用户认证
- [ ] 优化移动端体验

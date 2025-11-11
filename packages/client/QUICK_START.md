# 前端快速启动指南

## 🚀 快速开始

### 1. 安装依赖

```bash
cd packages/client
npm install
```

### 2. 配置环境变量

创建 `.env.development` 文件（已存在）：

```env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_TITLE=Sora Prompt Builder
VITE_ENABLE_MOCK=false
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 4. 运行测试

```bash
# 运行所有测试
npm test

# 运行特定测试
npm test -- src/stores/__tests__/promptStore.test.ts

# 监听模式
npm test -- --watch
```

### 5. 构建生产版本

```bash
npm run build
```

## 📁 项目结构

```
packages/client/
├── src/
│   ├── types/              # TypeScript 类型定义
│   ├── services/           # API 服务
│   ├── stores/             # Zustand 状态管理
│   ├── components/         # React 组件
│   │   └── prompt/         # Prompt 相关组件
│   ├── pages/              # 页面组件
│   └── test/               # 测试配置
├── .env.development        # 开发环境变量
├── vite.config.ts          # Vite 配置
└── package.json            # 依赖配置
```

## 🎯 核心组件使用

### 1. PromptBuilderPage

主页面组件，管理整个流程：

```tsx
import { PromptBuilderPage } from './pages/PromptBuilderPage';

function App() {
  return <PromptBuilderPage />;
}
```

### 2. ModeSelector

模式选择器：

```tsx
import { ModeSelector } from './components/prompt/ModeSelector';

<ModeSelector
  onSelect={(mode) => console.log(mode)}
  loading={false}
/>
```

### 3. LayeredBuilder

分层构建器：

```tsx
import { LayeredBuilder } from './components/prompt/LayeredBuilder';

<LayeredBuilder />
```

### 4. ProgressIndicator

进度指示器：

```tsx
import { ProgressIndicator } from './components/prompt/ProgressIndicator';

<ProgressIndicator
  mode="layered_guided"
  currentLayer={2}
  totalLayers={3}
  percentage={60}
  currentStep={5}
  totalSteps={10}
/>
```

### 5. OptionCard

选项卡片：

```tsx
import { OptionCard } from './components/prompt/OptionCard';

<OptionCard
  option={{
    value: 'option1',
    label: '选项1',
    description: '这是选项1的描述',
    icon: '🎯'
  }}
  selected={false}
  onSelect={() => console.log('selected')}
  multiSelect={false}
/>
```

## 🔧 状态管理

### 使用 Zustand Store

```tsx
import { usePromptStore } from './stores/promptStore';

function MyComponent() {
  const {
    sessionId,
    mode,
    currentStep,
    loading,
    startSession,
    selectMode,
    submitAnswer
  } = usePromptStore();

  // 开始会话
  const handleStart = async () => {
    await startSession('用户输入的描述');
  };

  // 选择模式
  const handleSelectMode = async () => {
    await selectMode('layered_guided');
  };

  // 提交答案
  const handleSubmit = async () => {
    await submitAnswer(['option1', 'option2']);
  };

  return (
    <div>
      {loading ? '加载中...' : '准备就绪'}
    </div>
  );
}
```

## 🌐 API 调用

### 使用 promptAPI 服务

```tsx
import { promptAPI } from './services/promptAPI';

// 开始会话
const response = await promptAPI.startSession('用户描述');

// 选择模式
await promptAPI.selectInputMode(sessionId, 'layered_guided');

// 提交答案
await promptAPI.submitAnswer(sessionId, ['option1', 'option2']);

// 获取进度
const progress = await promptAPI.getProgress(sessionId);

// 生成 Prompt
await promptAPI.generatePrompt(sessionId);
```

## 🎨 样式定制

### 使用内联样式

组件使用内联样式，可以通过 props 传递自定义样式：

```tsx
<OptionCard
  option={option}
  selected={false}
  onSelect={() => {}}
  className="custom-class"
  style={{ marginBottom: '16px' }}
/>
```

### 主题色

主要使用渐变色：

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 🧪 测试

### 编写组件测试

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('应该正确渲染', () => {
    render(<MyComponent />);
    expect(screen.getByText('标题')).toBeInTheDocument();
  });

  it('点击按钮应该触发回调', () => {
    const onClick = vi.fn();
    render(<MyComponent onClick={onClick} />);
    
    fireEvent.click(screen.getByText('按钮'));
    expect(onClick).toHaveBeenCalled();
  });
});
```

## 📝 开发规范

### 1. 组件命名

- 使用 PascalCase
- 文件名与组件名一致
- 例如：`ModeSelector.tsx`

### 2. Props 类型

- 使用 TypeScript 接口定义
- 添加注释说明
- 提供默认值

```tsx
interface MyComponentProps {
  /** 标题文本 */
  title: string;
  /** 是否显示 */
  visible?: boolean;
  /** 点击回调 */
  onClick?: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  title,
  visible = true,
  onClick
}) => {
  // ...
};
```

### 3. 状态管理

- 优先使用 Zustand Store
- 局部状态使用 useState
- 副作用使用 useEffect

### 4. 错误处理

- 使用 try-catch 捕获错误
- 显示友好的错误提示
- 记录错误日志

```tsx
try {
  await promptAPI.startSession(input);
} catch (error) {
  console.error('启动会话失败:', error);
  message.error('启动失败，请重试');
}
```

## 🔍 调试技巧

### 1. Redux DevTools

Zustand Store 已集成 DevTools：

```tsx
// 在浏览器中打开 Redux DevTools
// 可以查看状态变化和 action 历史
```

### 2. React DevTools

安装 React DevTools 浏览器扩展，可以：
- 查看组件树
- 检查 Props 和 State
- 性能分析

### 3. 网络请求

在浏览器开发者工具的 Network 标签中：
- 查看 API 请求
- 检查请求参数
- 查看响应数据

## 🚨 常见问题

### 1. API 请求失败

**问题**: 无法连接到后端 API

**解决**:
- 检查后端服务是否启动
- 确认 `.env.development` 中的 API 地址正确
- 检查网络代理设置

### 2. 组件不更新

**问题**: 状态改变但组件不重新渲染

**解决**:
- 确保使用 Zustand Store 的 selector
- 检查是否正确订阅状态
- 使用 React DevTools 检查组件更新

### 3. 测试失败

**问题**: 测试运行失败

**解决**:
- 检查测试环境配置
- 确保 mock 正确设置
- 查看错误信息定位问题

### 4. 构建错误

**问题**: 生产构建失败

**解决**:
- 检查 TypeScript 类型错误
- 确保所有依赖已安装
- 清除缓存重新构建

```bash
rm -rf node_modules dist
npm install
npm run build
```

## 📚 相关文档

- [FRONTEND_INTEGRATION_PLAN.md](./FRONTEND_INTEGRATION_PLAN.md) - 集成方案
- [FRONTEND_DEVELOPMENT_SUMMARY.md](./FRONTEND_DEVELOPMENT_SUMMARY.md) - 开发总结
- [COMPONENT_LIBRARY.md](./COMPONENT_LIBRARY.md) - 组件库文档
- [MODULE_X_COMPLETE.md](./MODULE_1_COMPLETE.md) - 模块完成报告

## 🤝 贡献指南

### 提交代码

1. 创建功能分支
2. 编写代码和测试
3. 运行测试确保通过
4. 提交 Pull Request

### 代码审查

- 遵循项目代码规范
- 添加必要的注释
- 确保测试覆盖
- 更新相关文档

## 📞 获取帮助

如有问题，请：
1. 查看相关文档
2. 检查已知问题
3. 联系开发团队

---

**文档版本**: 1.0.0  
**最后更新**: 2025-10-31  
**维护者**: Development Team

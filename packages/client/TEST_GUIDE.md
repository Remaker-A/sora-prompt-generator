# Prompt Generator UI - 测试指南

## 快速开始

### 安装依赖
```bash
cd packages/client
npm install
```

### 运行所有测试
```bash
npm test
```

### 使用测试脚本
```bash
# 给脚本执行权限 (Linux/Mac)
chmod +x run-tests.sh

# 运行所有测试
./run-tests.sh

# 运行特定测试套件
./run-tests.sh unit          # 单元测试
./run-tests.sh integration   # 集成测试
./run-tests.sh accessibility # 可访问性测试
./run-tests.sh coverage      # 带覆盖率报告
./run-tests.sh watch         # 监视模式
./run-tests.sh ci            # CI/CD 模式
```

## 测试结构

```
src/
├── __tests__/
│   ├── integration/          # 集成测试
│   │   ├── PromptBuilderFlow.test.tsx
│   │   └── ExportFlow.test.tsx
│   └── accessibility/        # 可访问性测试
│       ├── KeyboardNavigation.test.tsx
│       └── ScreenReader.test.tsx
├── components/
│   └── __tests__/           # 组件单元测试
│       ├── SceneInput.test.tsx
│       ├── AutoModePanel.test.tsx
│       └── StepContent.test.tsx
├── services/
│   └── __tests__/           # 服务单元测试
│       ├── validationService.test.ts
│       ├── exportService.test.ts
│       └── storageService.test.ts
├── stores/
│   └── __tests__/           # 状态管理测试
│       ├── promptStore.test.ts
│       ├── uiStore.test.ts
│       └── historyStore.test.ts
└── hooks/
    └── __tests__/           # Hook 测试
        ├── useKeyboardShortcuts.test.ts
        └── useResponsive.test.ts
```

## 测试类型

### 1. 单元测试 (Unit Tests)
测试单个组件、函数或模块的功能。

**示例：**
```typescript
test('should validate scene input', () => {
  const result = validateSceneInput('A girl walking');
  expect(result.isValid).toBe(true);
});
```

### 2. 集成测试 (Integration Tests)
测试多个组件或模块之间的交互。

**示例：**
```typescript
test('should complete full prompt building flow', async () => {
  render(<EnhancedPromptBuilderPage />);
  // ... 测试完整流程
});
```

### 3. 可访问性测试 (Accessibility Tests)
测试键盘导航、屏幕阅读器支持等可访问性功能。

**示例：**
```typescript
test('should navigate with Tab key', async () => {
  const user = userEvent.setup();
  render(<ModeSelector onSelect={jest.fn()} />);
  await user.tab();
  // ... 验证焦点
});
```

## 编写测试

### 测试模板

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { YourComponent } from './YourComponent';

describe('YourComponent', () => {
  beforeEach(() => {
    // 设置测试环境
  });

  afterEach(() => {
    // 清理
    jest.clearAllMocks();
  });

  test('should render correctly', () => {
    render(<YourComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  test('should handle user interaction', async () => {
    const user = userEvent.setup();
    const mockHandler = jest.fn();
    
    render(<YourComponent onAction={mockHandler} />);
    
    const button = screen.getByRole('button');
    await user.click(button);
    
    expect(mockHandler).toHaveBeenCalled();
  });
});
```

### 常用测试工具

#### React Testing Library
```typescript
import { render, screen, waitFor } from '@testing-library/react';

// 渲染组件
render(<Component />);

// 查询元素
screen.getByText('text');
screen.getByRole('button');
screen.getByLabelText('label');

// 等待异步操作
await waitFor(() => {
  expect(screen.getByText('loaded')).toBeInTheDocument();
});
```

#### User Event
```typescript
import userEvent from '@testing-library/user-event';

const user = userEvent.setup();

// 用户交互
await user.click(button);
await user.type(input, 'text');
await user.keyboard('{Enter}');
await user.tab();
```

#### Jest Matchers
```typescript
// 基本断言
expect(value).toBe(expected);
expect(value).toEqual(expected);
expect(value).toBeTruthy();

// DOM 断言
expect(element).toBeInTheDocument();
expect(element).toHaveAttribute('attr', 'value');
expect(element).toHaveClass('className');

// Mock 断言
expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledWith(arg);
expect(mockFn).toHaveBeenCalledTimes(1);
```

## Mock 策略

### Mock API 调用
```typescript
jest.mock('../../services/promptAPI', () => ({
  promptAPI: {
    startSession: jest.fn(),
    selectMode: jest.fn(),
  }
}));
```

### Mock 浏览器 API
```typescript
// Clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(() => Promise.resolve())
  }
});

// LocalStorage
const storageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
};
Object.defineProperty(window, 'localStorage', { value: storageMock });
```

### Mock Zustand Store
```typescript
import { renderHook, act } from '@testing-library/react';
import { usePromptStore } from '../../stores/promptStore';

test('should update store', () => {
  const { result } = renderHook(() => usePromptStore());
  
  act(() => {
    result.current.setAnswer('key', 'value');
  });
  
  expect(result.current.answers['key']).toBe('value');
});
```

## 调试测试

### 查看渲染的 DOM
```typescript
import { screen } from '@testing-library/react';

// 打印整个 DOM
screen.debug();

// 打印特定元素
screen.debug(screen.getByRole('button'));
```

### 使用 VS Code 调试
1. 在测试文件中设置断点
2. 运行 "Jest: Debug" 配置
3. 或使用命令：`node --inspect-brk node_modules/.bin/jest --runInBand`

### 查看测试覆盖率
```bash
npm test -- --coverage
```

覆盖率报告会生成在 `coverage/` 目录。

## 最佳实践

### 1. 测试命名
- ✅ `should render input field`
- ✅ `should validate empty input`
- ❌ `test1`
- ❌ `it works`

### 2. 测试隔离
```typescript
// ✅ 好的做法
beforeEach(() => {
  jest.clearAllMocks();
});

// ❌ 避免测试间依赖
let sharedState;
test('test 1', () => { sharedState = 'value'; });
test('test 2', () => { expect(sharedState).toBe('value'); });
```

### 3. 异步测试
```typescript
// ✅ 使用 async/await
test('should load data', async () => {
  render(<Component />);
  await waitFor(() => {
    expect(screen.getByText('loaded')).toBeInTheDocument();
  });
});

// ❌ 避免使用 setTimeout
test('should load data', (done) => {
  render(<Component />);
  setTimeout(() => {
    expect(screen.getByText('loaded')).toBeInTheDocument();
    done();
  }, 1000);
});
```

### 4. 查询优先级
1. `getByRole` - 最推荐
2. `getByLabelText` - 表单元素
3. `getByPlaceholderText` - 输入框
4. `getByText` - 文本内容
5. `getByTestId` - 最后选择

## 持续集成

### GitHub Actions 配置
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm ci
      - run: npm test -- --coverage --ci
      - uses: codecov/codecov-action@v2
```

## 故障排除

### 常见问题

**问题：测试超时**
```typescript
// 增加超时时间
test('slow test', async () => {
  // ...
}, 10000); // 10 秒
```

**问题：找不到元素**
```typescript
// 使用 screen.debug() 查看 DOM
screen.debug();

// 使用 findBy 等待元素出现
const element = await screen.findByText('text');
```

**问题：Mock 不生效**
```typescript
// 确保 mock 在 import 之前
jest.mock('./module');
import { Component } from './Component';
```

## 资源链接

- [Jest 文档](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Library 查询指南](https://testing-library.com/docs/queries/about)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)

## 总结

完整的测试套件确保代码质量和可维护性。遵循最佳实践，编写清晰、可维护的测试代码。

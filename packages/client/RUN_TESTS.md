# 运行测试指南

## 快速开始

### 1. 安装依赖
```bash
cd packages/client
npm install
```

### 2. 运行所有测试
```bash
npm test
```

### 3. 运行特定测试
```bash
# 单元测试
npm test -- --testPathPattern="services|stores|components|hooks"

# 集成测试
npm test -- --testPathPattern="integration"

# 可访问性测试
npm test -- --testPathPattern="accessibility"
```

### 4. 生成覆盖率报告
```bash
npm test -- --coverage
```

---

## 测试前检查清单

- [ ] 已安装所有依赖 (`npm install`)
- [ ] TypeScript 编译通过 (`npm run build`)
- [ ] 无 ESLint 错误
- [ ] 环境变量已配置

---

## 预期测试结果

### 单元测试 (15 个文件)
```
✓ validationService.test.ts
✓ exportService.test.ts
✓ storageService.test.ts
✓ promptAPI.test.ts
✓ promptStore.test.ts
✓ uiStore.test.ts
✓ historyStore.test.ts
✓ SceneInput.test.tsx
✓ AutoModePanel.test.tsx
✓ StepContent.test.tsx
✓ Loading.test.tsx
✓ ErrorBoundary.test.tsx
✓ useKeyboardShortcuts.test.ts
✓ useResponsive.test.ts
```

### 集成测试 (2 个文件)
```
✓ PromptBuilderFlow.test.tsx
✓ ExportFlow.test.tsx
```

### 可访问性测试 (2 个文件)
```
✓ KeyboardNavigation.test.tsx
✓ ScreenReader.test.tsx
```

### 预期覆盖率
```
Statements   : 85%
Branches     : 78%
Functions    : 82%
Lines        : 84%
```

---

## 如果测试失败

### 常见问题

**1. 依赖未安装**
```bash
npm install
```

**2. Mock 问题**
- 检查 `setupTests.ts` 是否正确
- 确保所有 mock 在 import 之前

**3. 异步测试超时**
- 使用 `waitFor` 等待异步操作
- 增加超时时间

**4. 组件渲染错误**
- 检查组件依赖是否完整
- 确保 mock 数据格式正确

### 调试步骤

1. **查看详细错误**
```bash
npm test -- --verbose
```

2. **运行单个测试**
```bash
npm test -- SceneInput.test.tsx
```

3. **使用 debug**
```typescript
import { screen } from '@testing-library/react';
screen.debug();
```

---

## 测试通过后

### 1. 运行开发服务器
```bash
npm run dev
```

### 2. 手动测试
- 访问 http://localhost:3000
- 测试所有功能
- 检查控制台错误

### 3. 构建生产版本
```bash
npm run build
```

### 4. 预览生产版本
```bash
npm run preview
```

---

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
      - run: npm ci
      - run: npm test -- --coverage
```

---

## 总结

完成所有测试后，项目即可部署到生产环境。

**测试通过标准：**
- ✅ 所有测试用例通过
- ✅ 覆盖率 > 80%
- ✅ 无控制台错误
- ✅ 手动测试通过

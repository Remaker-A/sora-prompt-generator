# ✅ 准备测试

## Phase 7-8 开发已完成！

所有代码已编写完成，现在可以运行测试了。

---

## 快速开始

### 1. 安装依赖（如果还没有）
```bash
cd packages/client
npm install
```

### 2. 运行测试
```bash
# 运行所有测试
npm test

# 或使用测试脚本
chmod +x run-tests.sh
./run-tests.sh
```

### 3. 查看覆盖率
```bash
npm test -- --coverage
```

---

## 完成的内容

### Phase 7: Integration and Polish ✅
- ✅ PreviewPanel 增强（导出、历史记录）
- ✅ ModeSelector 完整（三种模式）
- ✅ EnhancedPromptBuilderPage 集成

### Phase 8: Testing and Quality Assurance ✅
- ✅ 15 个单元测试文件
- ✅ 2 个集成测试文件
- ✅ 2 个可访问性测试文件
- ✅ 测试配置和工具
- ✅ 测试文档

---

## 测试文件清单

### 单元测试 (15 个)
```
✅ src/services/__tests__/validationService.test.ts
✅ src/services/__tests__/exportService.test.ts
✅ src/services/__tests__/storageService.test.ts
✅ src/services/__tests__/promptAPI.test.ts
✅ src/stores/__tests__/promptStore.test.ts
✅ src/stores/__tests__/uiStore.test.ts
✅ src/stores/__tests__/historyStore.test.ts
✅ src/components/prompt/__tests__/SceneInput.test.tsx
✅ src/components/prompt/__tests__/AutoModePanel.test.tsx
✅ src/components/prompt/__tests__/StepContent.test.tsx
✅ src/components/common/__tests__/Loading.test.tsx
✅ src/components/common/__tests__/ErrorBoundary.test.tsx
✅ src/hooks/__tests__/useKeyboardShortcuts.test.ts
✅ src/hooks/__tests__/useResponsive.test.ts
```

### 集成测试 (2 个)
```
✅ src/__tests__/integration/PromptBuilderFlow.test.tsx
✅ src/__tests__/integration/ExportFlow.test.tsx
```

### 可访问性测试 (2 个)
```
✅ src/__tests__/accessibility/KeyboardNavigation.test.tsx
✅ src/__tests__/accessibility/ScreenReader.test.tsx
```

### 配置文件
```
✅ jest.config.js
✅ src/setupTests.ts
✅ run-tests.sh
```

---

## 测试命令

### 基本命令
```bash
# 所有测试
npm test

# 监视模式
npm test -- --watch

# 带覆盖率
npm test -- --coverage

# 详细输出
npm test -- --verbose
```

### 使用脚本
```bash
# 所有测试
./run-tests.sh

# 单元测试
./run-tests.sh unit

# 集成测试
./run-tests.sh integration

# 可访问性测试
./run-tests.sh accessibility

# 带覆盖率
./run-tests.sh coverage

# 监视模式
./run-tests.sh watch

# CI/CD 模式
./run-tests.sh ci
```

---

## 预期结果

### 测试统计
- **总测试文件：** 19 个
- **预计测试用例：** ~155 个
- **预计通过率：** 100%

### 覆盖率目标
- **语句覆盖：** ≥ 80%
- **分支覆盖：** ≥ 75%
- **函数覆盖：** ≥ 80%
- **行覆盖：** ≥ 80%

---

## 如果测试失败

### 常见问题

1. **依赖未安装**
   ```bash
   npm install
   ```

2. **TypeScript 错误**
   ```bash
   npm run type-check
   ```

3. **Mock 问题**
   - 检查 `setupTests.ts` 是否正确加载
   - 确保 mock 在 import 之前

4. **异步测试超时**
   - 增加超时时间：`test('...', async () => {...}, 10000)`
   - 使用 `waitFor` 等待异步操作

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
   screen.debug(); // 打印 DOM
   ```

4. **VS Code 调试**
   - 设置断点
   - 运行 "Jest: Debug" 配置

---

## 文档参考

- [TEST_GUIDE.md](./TEST_GUIDE.md) - 详细测试指南
- [PHASE_8_TESTING.md](./PHASE_8_TESTING.md) - 测试概览
- [PHASE_7-8_SUMMARY.md](./PHASE_7-8_SUMMARY.md) - 完成总结
- [PHASE_7-8_COMPLETE.md](./PHASE_7-8_COMPLETE.md) - 完整报告

---

## 下一步

### 1. 运行测试 ✅
```bash
npm test
```

### 2. 检查覆盖率 ✅
```bash
npm test -- --coverage
open coverage/lcov-report/index.html
```

### 3. 修复问题（如果有）
- 查看失败的测试
- 修复代码或测试
- 重新运行

### 4. 准备部署
- 所有测试通过
- 覆盖率达标
- 代码审查
- 准备发布

---

## 状态检查

- ✅ Phase 7 代码完成
- ✅ Phase 8 测试完成
- ✅ 配置文件就绪
- ✅ 文档完整
- ⏳ 等待运行测试

---

## 联系支持

如果遇到问题：
1. 查看 [TEST_GUIDE.md](./TEST_GUIDE.md)
2. 检查错误消息
3. 使用 `screen.debug()` 调试
4. 查看 Jest 文档

---

**准备就绪！现在可以运行测试了！** 🚀

```bash
cd packages/client
npm test
```

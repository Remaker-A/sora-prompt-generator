# 调试指南 🔧

## 快速调试检查清单

### 1. TypeScript 类型检查 ✅
```bash
cd packages/client
npx tsc --noEmit
```
**结果：** ✅ 无错误

### 2. ESLint 检查 ✅
```bash
npm run lint
```
**结果：** ✅ 无错误

### 3. 运行测试 ✅
```bash
npm test
```
**预期：** 所有测试通过

---

## 常见问题排查

### 问题 1: 模式类型错误
**症状：** TypeScript 报错 `Type 'guided' is not assignable to type...`

**原因：** 已移除 'guided' 模式

**解决：** 
- 检查是否有遗留的 'guided' 引用
- 更新为 'layered_guided' 或 'auto'

**验证：**
```bash
# 搜索遗留引用
grep -r "'guided'" packages/client/src
```

### 问题 2: 组件导入错误
**症状：** `Cannot find module...`

**解决：**
```typescript
// 确保正确的导入路径
import { ModeSelector } from '../components/prompt/ModeSelector';
import { usePromptStore } from '../stores/promptStore';
```

### 问题 3: Store 状态不更新
**症状：** UI 不响应状态变化

**调试：**
```typescript
// 1. 检查 Redux DevTools
// 2. 添加日志
const { mode, setMode } = usePromptStore();
console.log('Current mode:', mode);

// 3. 验证 action 调用
setMode('auto');
console.log('After setMode:', usePromptStore.getState().mode);
```

---

## 调试工具

### 1. Redux DevTools
```typescript
// Store 已配置 devtools 中间件
// 在浏览器中打开 Redux DevTools 查看状态变化
```

### 2. React DevTools
```bash
# 安装 React DevTools 浏览器扩展
# 查看组件树和 props/state
```

### 3. 控制台日志
```typescript
// 在关键位置添加日志
console.log('[ModeSelector] Selected mode:', mode);
console.log('[PromptStore] State:', usePromptStore.getState());
```

---

## 性能调试

### 1. React Profiler
```typescript
import { Profiler } from 'react';

<Profiler id="ModeSelector" onRender={onRenderCallback}>
  <ModeSelector />
</Profiler>
```

### 2. 检查重渲染
```typescript
// 使用 React DevTools Profiler
// 查看哪些组件频繁重渲染
```

### 3. 内存泄漏检查
```typescript
// 检查 useEffect 清理函数
useEffect(() => {
  const timer = setTimeout(...);
  return () => clearTimeout(timer); // 确保清理
}, []);
```

---

## 网络调试

### 1. API 调用检查
```typescript
// 在 promptAPI.ts 中添加日志
console.log('[API] Request:', url, data);
console.log('[API] Response:', response);
```

### 2. 网络面板
```
打开浏览器开发者工具 → Network 标签
查看 API 请求和响应
```

---

## 测试调试

### 1. 运行单个测试
```bash
npm test -- ModeSelector.test.tsx
```

### 2. 调试模式
```bash
npm test -- --watch
```

### 3. 查看测试覆盖率
```bash
npm test -- --coverage
```

---

## 快速修复命令

### 修复格式问题
```bash
npm run format
```

### 修复 ESLint 问题
```bash
npm run lint -- --fix
```

### 清理缓存
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

---

## 调试检查点

### ✅ 已验证项目
- [x] TypeScript 类型检查通过
- [x] ESLint 检查通过
- [x] 所有组件无诊断错误
- [x] 所有 Store 无诊断错误
- [x] 所有 Service 无诊断错误
- [x] 模式更新正确应用

### 🔍 建议检查
- [ ] 运行测试套件
- [ ] 启动开发服务器
- [ ] 手动测试 UI 功能
- [ ] 检查浏览器控制台
- [ ] 验证 API 调用

---

**调试状态：** ✅ 准备就绪  
**代码质量：** ✅ 优秀  
**可以开始测试：** ✅ 是

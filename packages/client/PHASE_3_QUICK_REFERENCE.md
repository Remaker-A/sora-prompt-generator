# Phase 3: 状态管理 - 快速参考

## 🚀 快速开始

### Prompt Store

```typescript
import { usePromptStore } from '../stores/promptStore';

// 获取状态和 actions
const {
  sessionId,      // 会话 ID
  mode,           // 输入模式
  stage,          // 当前阶段
  currentStep,    // 当前步骤
  loading,        // 加载状态
  error,          // 错误信息
  startSession,   // 启动会话
  selectMode,     // 选择模式
  submitAnswer,   // 提交答案
  generatePrompt, // 生成 Prompt
  reset           // 重置状态
} = usePromptStore();
```

### History Store

```typescript
import { useHistoryStore } from '../stores/historyStore';

// 获取状态和 actions
const {
  items,            // 历史记录列表
  addItem,          // 添加记录
  removeItem,       // 删除记录
  clearAll,         // 清空所有
  loadItem,         // 加载记录
  loadFromStorage   // 从存储加载
} = useHistoryStore();
```

### UI Store

```typescript
import { useUIStore } from '../stores/uiStore';

// 获取状态和 actions
const {
  historyDrawerOpen,      // 历史抽屉状态
  exportMenuOpen,         // 导出菜单状态
  toggleHistoryDrawer,    // 切换历史抽屉
  toggleExportMenu,       // 切换导出菜单
  closeAll                // 关闭所有
} = useUIStore();
```

---

## 📝 常用操作

### 启动 Prompt 生成

```typescript
const { startSession } = usePromptStore();
await startSession('一个女孩在雨中撑伞');
```

### 选择模式

```typescript
const { selectMode } = usePromptStore();
await selectMode('layered_guided'); // 或 'flat_guided' 或 'auto'
```

### 提交答案

```typescript
const { submitAnswer } = usePromptStore();
await submitAnswer('红色连衣裙');
```

### 生成 Prompt

```typescript
const { generatePrompt } = usePromptStore();
const result = await generatePrompt();
console.log(result.prompt);
```

### 添加历史记录

```typescript
const { addItem } = useHistoryStore();
addItem({
  userInput: '场景描述',
  mode: 'layered_guided',
  result: '生成的 Prompt',
  metadata: { wordCount: 50 }
});
```

### 控制 UI

```typescript
const { toggleHistoryDrawer } = useUIStore();
toggleHistoryDrawer(); // 打开/关闭历史抽屉
```

---

## 🎯 选择性订阅（性能优化）

```typescript
// ❌ 不推荐 - 订阅整个 store
const store = usePromptStore();

// ✅ 推荐 - 只订阅需要的状态
const loading = usePromptStore(state => state.loading);
const error = usePromptStore(state => state.error);
```

---

## 🔄 完整流程示例

```typescript
function PromptBuilder() {
  const { startSession, selectMode, submitAnswer, generatePrompt } = usePromptStore();
  const { addItem } = useHistoryStore();

  const handleGenerate = async () => {
    // 1. 启动会话
    await startSession('场景描述');
    
    // 2. 选择模式
    await selectMode('layered_guided');
    
    // 3. 提交答案（循环）
    await submitAnswer('答案1');
    await submitAnswer('答案2');
    // ...
    
    // 4. 生成 Prompt
    const result = await generatePrompt();
    
    // 5. 保存到历史
    addItem({
      userInput: '场景描述',
      mode: 'layered_guided',
      result: result.prompt,
      metadata: result.metadata
    });
  };

  return <Button onClick={handleGenerate}>生成</Button>;
}
```

---

## 🐛 错误处理

```typescript
const { startSession, error } = usePromptStore();

const handleStart = async () => {
  try {
    await startSession(input);
  } catch (err) {
    // error 状态已自动设置
    console.error('启动失败:', err);
  }
};

// 显示错误
{error && <Alert message={error} type="error" />}
```

---

## 💾 持久化

```typescript
// 自动持久化（已配置）
// promptStore 会自动保存 sessionId, mode, answers

// 手动保存进度
const { saveProgress, restoreProgress, clearProgress } = usePromptStore();

// 保存
saveProgress();

// 恢复
restoreProgress();

// 清除
clearProgress();
```

---

## 🎨 UI 控制

```typescript
// 打开历史抽屉
const { toggleHistoryDrawer } = useUIStore();
toggleHistoryDrawer();

// 打开导出菜单
const { toggleExportMenu } = useUIStore();
toggleExportMenu();

// 关闭所有
const { closeAll } = useUIStore();
closeAll();

// 快捷键开关
const { setKeyboardShortcuts } = useUIStore();
setKeyboardShortcuts(true); // 启用
setKeyboardShortcuts(false); // 禁用
```

---

## 📊 状态检查

```typescript
// 检查当前阶段
const stage = usePromptStore(state => state.stage);

if (stage === 'input') {
  // 显示输入界面
} else if (stage === 'mode_selection') {
  // 显示模式选择
} else if (stage === 'filling') {
  // 显示填写界面
} else if (stage === 'preview') {
  // 显示预览
} else if (stage === 'completed') {
  // 显示完成
}
```

---

## 🔍 调试

```typescript
// 获取完整状态
const state = usePromptStore.getState();
console.log('Current state:', state);

// 使用 Redux DevTools
// 1. 安装浏览器扩展
// 2. 打开开发者工具
// 3. 切换到 Redux 标签页
```

---

## 📚 更多信息

- [完整文档](./PHASE_3_COMPLETE.md)
- [使用指南](./PHASE_3_USAGE_GUIDE.md)
- [总结](./PHASE_3_SUMMARY.md)

---

**快速参考卡片 - Phase 3 状态管理 ✅**

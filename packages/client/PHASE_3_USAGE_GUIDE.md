# Phase 3: 状态管理使用指南

## 📚 快速开始

本指南展示如何在组件中使用 Phase 3 实现的状态管理系统。

---

## 🎯 Prompt Store 使用

### 基础用法

```typescript
import { usePromptStore } from '../stores/promptStore';

function PromptBuilder() {
  // 1. 获取状态和 actions
  const {
    sessionId,
    mode,
    stage,
    currentStep,
    loading,
    error,
    startSession,
    selectMode,
    submitAnswer,
    generatePrompt
  } = usePromptStore();

  // 2. 启动会话
  const handleStart = async () => {
    await startSession('一个女孩在雨中撑着透明雨伞');
  };

  // 3. 选择模式
  const handleSelectMode = async () => {
    await selectMode('layered_guided');
  };

  // 4. 提交答案
  const handleSubmit = async () => {
    await submitAnswer('红色连衣裙');
  };

  // 5. 生成 Prompt
  const handleGenerate = async () => {
    const result = await generatePrompt();
    console.log('生成结果:', result);
  };

  return (
    <div>
      {loading && <Spin />}
      {error && <Alert message={error} type="error" />}
      
      {stage === 'input' && (
        <Button onClick={handleStart}>开始</Button>
      )}
      
      {stage === 'mode_selection' && (
        <Button onClick={handleSelectMode}>选择分层模式</Button>
      )}
      
      {stage === 'filling' && currentStep && (
        <div>
          <h3>{currentStep.question}</h3>
          <Button onClick={handleSubmit}>提交答案</Button>
        </div>
      )}
      
      {stage === 'preview' && (
        <Button onClick={handleGenerate}>生成 Prompt</Button>
      )}
    </div>
  );
}
```

### 选择性订阅（性能优化）

```typescript
// 只订阅需要的状态，避免不必要的重渲染
function LoadingIndicator() {
  const loading = usePromptStore(state => state.loading);
  return loading ? <Spin /> : null;
}

function ErrorDisplay() {
  const error = usePromptStore(state => state.error);
  return error ? <Alert message={error} type="error" /> : null;
}

function SessionInfo() {
  const sessionId = usePromptStore(state => state.sessionId);
  const mode = usePromptStore(state => state.mode);
  return <div>Session: {sessionId}, Mode: {mode}</div>;
}
```

### 自动生成模式

```typescript
function AutoModePanel() {
  const { generateAuto, autoResult, loading } = usePromptStore();

  const handleAutoGenerate = async () => {
    await generateAuto('一个女孩在雨中撑伞');
  };

  return (
    <div>
      <Button onClick={handleAutoGenerate} loading={loading}>
        自动生成
      </Button>
      
      {autoResult && (
        <div>
          <h3>分析结果</h3>
          <p>检测到的元素: {autoResult.analysis.detectedElements.join(', ')}</p>
          <p>置信度: {autoResult.analysis.confidence * 100}%</p>
          
          <h3>生成的 Prompt</h3>
          <p>{autoResult.prompt}</p>
        </div>
      )}
    </div>
  );
}
```

### 进度持久化

```typescript
function ProgressPersistence() {
  const { saveProgress, restoreProgress, clearProgress } = usePromptStore();

  useEffect(() => {
    // 页面加载时恢复进度
    restoreProgress();
  }, []);

  useEffect(() => {
    // 状态变化时自动保存（可以加防抖）
    const timer = setTimeout(() => {
      saveProgress();
    }, 500);

    return () => clearTimeout(timer);
  }, [/* 依赖的状态 */]);

  return (
    <Button onClick={clearProgress}>
      清除保存的进度
    </Button>
  );
}
```

---

## 📜 History Store 使用

### 基础用法

```typescript
import { useHistoryStore } from '../stores/historyStore';

function HistoryPanel() {
  const { items, addItem, removeItem, clearAll, loadFromStorage } = useHistoryStore();

  useEffect(() => {
    // 组件挂载时加载历史记录
    loadFromStorage();
  }, []);

  // 添加新记录
  const handleAdd = () => {
    addItem({
      userInput: '场景描述',
      mode: 'layered_guided',
      result: '生成的 Prompt',
      metadata: {
        wordCount: 50,
        quality: 0.9
      }
    });
  };

  // 删除记录
  const handleRemove = (id: string) => {
    removeItem(id);
  };

  // 清空所有
  const handleClearAll = () => {
    Modal.confirm({
      title: '确认清空',
      content: '确定要清空所有历史记录吗？',
      onOk: () => clearAll()
    });
  };

  return (
    <div>
      <Button onClick={handleAdd}>添加记录</Button>
      <Button onClick={handleClearAll}>清空所有</Button>
      
      <List
        dataSource={items}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button onClick={() => handleRemove(item.id)}>删除</Button>
            ]}
          >
            <List.Item.Meta
              title={item.preview}
              description={new Date(item.timestamp).toLocaleString()}
            />
          </List.Item>
        )}
      />
    </div>
  );
}
```

### 加载历史记录

```typescript
function HistoryLoader() {
  const { loadItem } = useHistoryStore();
  const { startSession } = usePromptStore();

  const handleLoadHistory = (id: string) => {
    const item = loadItem(id);
    if (item) {
      // 使用历史记录重新开始会话
      startSession(item.userInput);
    }
  };

  return (
    <Button onClick={() => handleLoadHistory('some-id')}>
      加载历史记录
    </Button>
  );
}
```

### 虚拟滚动（大量数据）

```typescript
import { FixedSizeList } from 'react-window';

function VirtualizedHistoryList() {
  const items = useHistoryStore(state => state.items);

  const Row = ({ index, style }: any) => {
    const item = items[index];
    return (
      <div style={style}>
        <div>{item.preview}</div>
        <div>{new Date(item.timestamp).toLocaleString()}</div>
      </div>
    );
  };

  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={80}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}
```

---

## 🎨 UI Store 使用

### 基础用法

```typescript
import { useUIStore } from '../stores/uiStore';

function AppLayout() {
  const {
    historyDrawerOpen,
    exportMenuOpen,
    helpTooltipVisible,
    toggleHistoryDrawer,
    toggleExportMenu,
    toggleHelpTooltip,
    closeAll
  } = useUIStore();

  return (
    <div>
      {/* 历史记录按钮 */}
      <Button onClick={toggleHistoryDrawer}>
        历史记录
      </Button>

      {/* 导出按钮 */}
      <Button onClick={toggleExportMenu}>
        导出
      </Button>

      {/* 帮助按钮 */}
      <Button onClick={toggleHelpTooltip}>
        帮助
      </Button>

      {/* 历史记录抽屉 */}
      <Drawer
        open={historyDrawerOpen}
        onClose={toggleHistoryDrawer}
      >
        <HistoryPanel />
      </Drawer>

      {/* 导出菜单 */}
      <Dropdown
        open={exportMenuOpen}
        onOpenChange={toggleExportMenu}
      >
        <ExportMenu />
      </Dropdown>

      {/* 帮助提示 */}
      <Modal
        open={helpTooltipVisible}
        onCancel={toggleHelpTooltip}
      >
        <HelpContent />
      </Modal>
    </div>
  );
}
```

### 快捷键控制

```typescript
function KeyboardShortcutsToggle() {
  const { keyboardShortcutsEnabled, setKeyboardShortcuts } = useUIStore();

  return (
    <Switch
      checked={keyboardShortcutsEnabled}
      onChange={setKeyboardShortcuts}
      checkedChildren="快捷键开启"
      unCheckedChildren="快捷键关闭"
    />
  );
}
```

### 关闭所有 UI 元素

```typescript
function CloseAllButton() {
  const { closeAll } = useUIStore();

  // 按 ESC 键关闭所有
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAll();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [closeAll]);

  return (
    <Button onClick={closeAll}>
      关闭所有弹窗
    </Button>
  );
}
```

---

## 🔗 组合使用

### 完整的 Prompt 构建流程

```typescript
function CompletePromptBuilder() {
  // Prompt Store
  const {
    stage,
    currentStep,
    loading,
    error,
    startSession,
    selectMode,
    submitAnswer,
    generatePrompt
  } = usePromptStore();

  // History Store
  const { addItem } = useHistoryStore();

  // UI Store
  const { toggleHistoryDrawer } = useUIStore();

  const [userInput, setUserInput] = useState('');
  const [answer, setAnswer] = useState('');

  // 完整流程
  const handleCompleteFlow = async () => {
    try {
      // 1. 启动会话
      await startSession(userInput);

      // 2. 选择模式
      await selectMode('layered_guided');

      // 3. 填写答案（循环）
      while (currentStep) {
        await submitAnswer(answer);
      }

      // 4. 生成 Prompt
      const result = await generatePrompt();

      // 5. 保存到历史
      addItem({
        userInput,
        mode: 'layered_guided',
        result: result.prompt,
        metadata: result.metadata
      });

      // 6. 显示成功消息
      message.success('Prompt 生成成功！');

    } catch (err) {
      message.error('生成失败，请重试');
    }
  };

  return (
    <div>
      <Input
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="输入场景描述"
      />

      <Button
        onClick={handleCompleteFlow}
        loading={loading}
      >
        开始生成
      </Button>

      <Button onClick={toggleHistoryDrawer}>
        查看历史
      </Button>

      {error && <Alert message={error} type="error" />}
    </div>
  );
}
```

---

## 🎯 最佳实践

### 1. 选择性订阅
```typescript
// ❌ 不好 - 订阅整个 store
const store = usePromptStore();

// ✅ 好 - 只订阅需要的状态
const loading = usePromptStore(state => state.loading);
const error = usePromptStore(state => state.error);
```

### 2. 错误处理
```typescript
const handleAction = async () => {
  try {
    await startSession(input);
  } catch (error) {
    // Store 已经设置了 error 状态
    // 可以在这里添加额外的错误处理
    console.error('操作失败:', error);
  }
};
```

### 3. 加载状态
```typescript
function Component() {
  const loading = usePromptStore(state => state.loading);

  if (loading) {
    return <Spin tip="加载中..." />;
  }

  return <Content />;
}
```

### 4. 持久化
```typescript
// 自动持久化已配置，无需手动操作
// 但可以手动控制进度保存
useEffect(() => {
  const timer = setInterval(() => {
    saveProgress();
  }, 30000); // 每 30 秒保存一次

  return () => clearInterval(timer);
}, []);
```

---

## 🐛 常见问题

### Q: 为什么状态没有更新？
A: 确保使用了正确的 action，并且 action 是异步的要使用 await。

### Q: 如何重置所有状态？
A: 使用 `reset()` action：
```typescript
const { reset } = usePromptStore();
reset();
```

### Q: 历史记录太多怎么办？
A: Store 自动限制为 50 条，可以手动清空：
```typescript
const { clearAll } = useHistoryStore();
clearAll();
```

### Q: 如何调试状态？
A: 使用 Redux DevTools：
1. 安装 Redux DevTools 浏览器扩展
2. 打开开发者工具
3. 切换到 Redux 标签页
4. 查看状态变化

---

## 📚 相关文档

- [Phase 3 完成报告](./PHASE_3_COMPLETE.md)
- [用户指南](./USER_GUIDE.md)
- [组件库文档](./COMPONENT_LIBRARY.md)
- [API 文档](./API_DOCUMENTATION.md)

---

**Happy Coding! 🎉**

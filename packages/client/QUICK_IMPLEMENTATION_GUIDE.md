# 前端快速实施指南

## 🚀 快速开始（30 分钟）

### 步骤 1: 安装依赖（5 分钟）

```bash
cd packages/client

# 安装核心依赖
npm install zustand axios framer-motion antd

# 安装开发依赖
npm install -D @types/node sass

# 安装测试依赖（可选）
npm install -D @testing-library/react @testing-library/user-event vitest
```

### 步骤 2: 创建基础结构（5 分钟）

```bash
# 创建目录
mkdir -p src/components/prompt
mkdir -p src/stores
mkdir -p src/services
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/hooks
mkdir -p src/styles/components

# 创建基础文件
touch src/types/prompt.ts
touch src/services/promptAPI.ts
touch src/stores/promptStore.ts
```

### 步骤 3: 复制核心代码（10 分钟）

#### 3.1 类型定义

创建 `src/types/prompt.ts`:

```typescript
export interface UnifiedStep {
  stepId: string;
  mode: 'layered_guided' | 'guided';
  layer?: number;
  dimension?: string;
  subDimension?: string;
  field: string;
  question: string;
  options: UnifiedOption[];
  required: boolean;
  defaultValue?: string;
  hint?: string;
}

export interface UnifiedOption {
  value: string;
  label: string;
  description?: string;
  icon?: string;
}
```

#### 3.2 API 服务

创建 `src/services/promptAPI.ts`:

```typescript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api/v1/prompts/interactive`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
});

export const promptAPI = {
  startSession: (userInput: string) => 
    apiClient.post('/start', { userInput }),
  
  selectInputMode: (sessionId: string, inputMode: string) =>
    apiClient.post('/select-input-mode', { sessionId, inputMode }),
  
  submitAnswer: (sessionId: string, answer: string | string[]) =>
    apiClient.post('/submit-answer', { sessionId, answer }),
  
  getProgress: (sessionId: string) =>
    apiClient.get(`/progress/${sessionId}`),
  
  generatePrompt: (sessionId: string) =>
    apiClient.post('/generate', { sessionId })
};
```

#### 3.3 状态管理

创建 `src/stores/promptStore.ts`:

```typescript
import create from 'zustand';
import { promptAPI } from '../services/promptAPI';

interface PromptState {
  sessionId: string | null;
  mode: 'layered_guided' | 'guided' | null;
  currentStep: any | null;
  loading: boolean;
  
  startSession: (input: string) => Promise<void>;
  selectMode: (mode: string) => Promise<void>;
  submitAnswer: (answer: any) => Promise<void>;
}

export const usePromptStore = create<PromptState>((set, get) => ({
  sessionId: null,
  mode: null,
  currentStep: null,
  loading: false,

  startSession: async (input) => {
    set({ loading: true });
    try {
      const res = await promptAPI.startSession(input);
      set({ sessionId: res.data.sessionId, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  selectMode: async (mode) => {
    const { sessionId } = get();
    if (!sessionId) return;
    
    set({ loading: true });
    try {
      const res = await promptAPI.selectInputMode(sessionId, mode);
      set({ 
        mode: mode as any,
        currentStep: res.data.guidedStep,
        loading: false 
      });
    } catch (error) {
      set({ loading: false });
    }
  },

  submitAnswer: async (answer) => {
    const { sessionId } = get();
    if (!sessionId) return;
    
    set({ loading: true });
    try {
      const res = await promptAPI.submitAnswer(sessionId, answer);
      set({ 
        currentStep: res.data.nextStep,
        loading: false 
      });
    } catch (error) {
      set({ loading: false });
    }
  }
}));
```

### 步骤 4: 创建第一个组件（10 分钟）

创建 `src/components/prompt/ModeSelector.tsx`:

```typescript
import React from 'react';
import { Card } from 'antd';
import { usePromptStore } from '../../stores/promptStore';

export const ModeSelector: React.FC = () => {
  const selectMode = usePromptStore(state => state.selectMode);

  const modes = [
    {
      value: 'layered_guided',
      title: '🎯 分层填空式',
      description: '三层渐进式选择，清晰有序'
    },
    {
      value: 'guided',
      title: '📋 平铺填空式',
      description: '逐步填写，简单直接'
    }
  ];

  return (
    <div style={{ padding: '24px' }}>
      <h2>选择输入模式</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        {modes.map(mode => (
          <Card
            key={mode.value}
            hoverable
            onClick={() => selectMode(mode.value)}
            style={{ cursor: 'pointer' }}
          >
            <h3>{mode.title}</h3>
            <p>{mode.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};
```

### 步骤 5: 测试运行

创建 `.env.development`:

```env
VITE_API_BASE_URL=http://localhost:3001
```

运行开发服务器:

```bash
npm run dev
```

## 📦 完整示例项目

### 最小可运行版本

创建 `src/App.tsx`:

```typescript
import React, { useState } from 'react';
import { Input, Button, Card, Space } from 'antd';
import { usePromptStore } from './stores/promptStore';
import { ModeSelector } from './components/prompt/ModeSelector';

function App() {
  const [userInput, setUserInput] = useState('');
  const { sessionId, currentStep, startSession, submitAnswer, loading } = usePromptStore();

  const handleStart = async () => {
    await startSession(userInput);
  };

  const handleAnswer = async (answer: string) => {
    await submitAnswer(answer);
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Sora Prompt Builder</h1>

      {!sessionId && (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Input.TextArea
            placeholder="请输入您的描述，例如：一个女孩在学校天台看夕阳"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            rows={4}
          />
          <Button type="primary" onClick={handleStart} loading={loading}>
            开始
          </Button>
        </Space>
      )}

      {sessionId && !currentStep && <ModeSelector />}

      {currentStep && (
        <Card>
          <h3>{currentStep.question}</h3>
          {currentStep.hint && <p style={{ color: '#666' }}>{currentStep.hint}</p>}
          
          <Space direction="vertical" style={{ width: '100%', marginTop: '16px' }}>
            {currentStep.options.map((option: any) => (
              <Button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                block
                loading={loading}
              >
                {option.label}
                {option.description && (
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {option.description}
                  </div>
                )}
              </Button>
            ))}
          </Space>
        </Card>
      )}
    </div>
  );
}

export default App;
```

## 🎯 下一步优化

### 1. 添加进度显示

```typescript
// src/components/prompt/ProgressBar.tsx
export const ProgressBar: React.FC<{ percentage: number }> = ({ percentage }) => {
  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ 
        height: '8px', 
        background: '#f0f0f0', 
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
          transition: 'width 0.5s ease'
        }} />
      </div>
      <div style={{ textAlign: 'center', marginTop: '8px', color: '#666' }}>
        {percentage}% 完成
      </div>
    </div>
  );
};
```

### 2. 添加动画效果

```bash
npm install framer-motion
```

```typescript
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  {/* 你的内容 */}
</motion.div>
```

### 3. 添加错误处理

```typescript
const [error, setError] = useState<string | null>(null);

try {
  await startSession(userInput);
} catch (err) {
  setError(err.message);
  message.error('操作失败，请重试');
}
```

## 📚 参考资源

- [Zustand 文档](https://github.com/pmndrs/zustand)
- [Ant Design 文档](https://ant.design/)
- [Framer Motion 文档](https://www.framer.com/motion/)
- [Vite 文档](https://vitejs.dev/)

## 🐛 常见问题

### Q: API 请求失败？
A: 检查后端服务是否启动，确认 `.env` 中的 API 地址正确

### Q: 类型错误？
A: 确保安装了 `@types/node`，并在 `tsconfig.json` 中配置正确

### Q: 样式不生效？
A: 确保导入了 Ant Design 的 CSS：`import 'antd/dist/reset.css'`

## ✅ 检查清单

- [ ] 依赖安装完成
- [ ] 目录结构创建
- [ ] 类型定义完成
- [ ] API 服务配置
- [ ] Store 创建完成
- [ ] 基础组件实现
- [ ] 开发服务器运行
- [ ] 能够完成基本流程

---

**预计时间**: 30-60 分钟  
**难度**: ⭐⭐⭐ (中等)  
**前置要求**: React、TypeScript 基础知识

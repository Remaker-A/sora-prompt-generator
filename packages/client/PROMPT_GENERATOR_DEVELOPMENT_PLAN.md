# Prompt 生成器前端开发方案

## 📋 项目概述

**目标：** 开发一个 Web 界面，让用户通过图形界面使用 Prompt 智能生成系统

**开发周期：** 2-3 周

**技术栈：**
- React 18 + TypeScript
- Tailwind CSS
- Zustand (状态管理)
- React Query (数据获取)
- Framer Motion (动画)

## 🎯 开发阶段

### Phase 1: 基础架构 (3-4天)

#### 1.1 项目设置
- [ ] 安装必要依赖
- [ ] 配置 Tailwind CSS
- [ ] 设置路由
- [ ] 创建基础布局

#### 1.2 类型定义
- [ ] 定义 Prompt 生成相关类型
- [ ] 定义 API 请求/响应类型
- [ ] 定义组件 Props 类型

#### 1.3 API 服务层
- [ ] 创建 API 客户端
- [ ] 实现自动生成 API
- [ ] 实现填空式生成 API
- [ ] 错误处理

### Phase 2: 核心组件 (5-6天)

#### 2.1 布局组件
- [ ] 主页面布局 (PromptGeneratorPage)
- [ ] 左侧栏 (Sidebar)
- [ ] 中间主区域 (MainPanel)
- [ ] 右侧预览区 (PreviewPanel)

#### 2.2 模式选择
- [ ] 模式选择器组件 (ModeSelector)
- [ ] 模式切换逻辑
- [ ] 模式说明提示

#### 2.3 场景输入
- [ ] 场景输入组件 (SceneInput)
- [ ] 输入验证
- [ ] 示例按钮
- [ ] 字数统计

#### 2.4 自动生成模式
- [ ] 自动生成面板 (AutoModePanel)
- [ ] 分析结果展示 (AnalysisResult)
- [ ] 加载状态
- [ ] 错误处理

#### 2.5 填空式生成模式
- [ ] 填空式面板 (GuidedModePanel)
- [ ] 步骤卡片 (StepCard)
- [ ] 选项卡片 (OptionCard)
- [ ] 进度指示器 (ProgressIndicator)
- [ ] 步骤导航

#### 2.6 预览和结果
- [ ] 预览面板 (PreviewPanel)
- [ ] 统计信息卡片 (StatisticsCard)
- [ ] 复制按钮
- [ ] 下载功能

### Phase 3: 状态管理 (2-3天)

#### 3.1 Store 设计
- [ ] Prompt 生成器 Store
- [ ] 历史记录 Store
- [ ] UI 状态 Store

#### 3.2 数据流
- [ ] 模式切换逻辑
- [ ] 生成流程状态
- [ ] 历史记录管理

### Phase 4: 增强功能 (3-4天)

#### 4.1 历史记录
- [ ] 历史记录列表 (HistoryList)
- [ ] 保存到历史
- [ ] 从历史加载
- [ ] 删除历史

#### 4.2 用户体验
- [ ] 加载动画
- [ ] 过渡效果
- [ ] 错误提示
- [ ] 成功提示

#### 4.3 快捷操作
- [ ] 快捷键支持
- [ ] 快速示例
- [ ] 一键复制

### Phase 5: 测试和优化 (2-3天)

#### 5.1 测试
- [ ] 单元测试
- [ ] 集成测试
- [ ] E2E 测试

#### 5.2 优化
- [ ] 性能优化
- [ ] 代码优化
- [ ] 响应式适配

#### 5.3 文档
- [ ] 使用文档
- [ ] 开发文档
- [ ] API 文档

## 📁 文件结构

```
packages/client/src/
├── pages/
│   └── PromptGeneratorPage.tsx          # 主页面
│
├── components/
│   └── prompt-generator/
│       ├── layout/
│       │   ├── Sidebar.tsx              # 左侧栏
│       │   ├── MainPanel.tsx            # 中间主区域
│       │   └── PreviewPanel.tsx         # 右侧预览区
│       │
│       ├── mode/
│       │   ├── ModeSelector.tsx         # 模式选择器
│       │   ├── AutoModePanel.tsx        # 自动模式面板
│       │   └── GuidedModePanel.tsx      # 填空模式面板
│       │
│       ├── input/
│       │   ├── SceneInput.tsx           # 场景输入
│       │   └── ExampleButton.tsx        # 示例按钮
│       │
│       ├── guided/
│       │   ├── StepCard.tsx             # 步骤卡片
│       │   ├── OptionCard.tsx           # 选项卡片
│       │   ├── ProgressIndicator.tsx    # 进度指示器
│       │   └── StepNavigation.tsx       # 步骤导航
│       │
│       ├── result/
│       │   ├── AnalysisResult.tsx       # 分析结果
│       │   ├── PromptPreview.tsx        # Prompt 预览
│       │   ├── StatisticsCard.tsx       # 统计卡片
│       │   └── ActionButtons.tsx        # 操作按钮
│       │
│       └── history/
│           ├── HistoryList.tsx          # 历史列表
│           └── HistoryItem.tsx          # 历史项
│
├── hooks/
│   ├── usePromptGenerator.ts            # 生成逻辑
│   ├── useAutoMode.ts                   # 自动模式
│   ├── useGuidedMode.ts                 # 填空模式
│   ├── useHistory.ts                    # 历史记录
│   └── useKeyboardShortcuts.ts          # 快捷键
│
├── services/
│   └── promptGeneratorAPI.ts            # API 服务
│
├── stores/
│   ├── promptGeneratorStore.ts          # 主 Store
│   ├── historyStore.ts                  # 历史 Store
│   └── uiStore.ts                       # UI Store
│
├── types/
│   ├── promptGenerator.ts               # 类型定义
│   └── api.ts                           # API 类型
│
└── utils/
    ├── clipboard.ts                     # 剪贴板工具
    ├── download.ts                      # 下载工具
    └── validation.ts                    # 验证工具
```

## 🔧 详细任务清单

### Task 1: 项目设置和基础架构

**文件：** `packages/client/package.json`

```bash
# 安装依赖
npm install zustand react-query framer-motion
npm install -D @types/node
```

**文件：** `packages/client/tailwind.config.js`

```javascript
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#8B5CF6',
        // ... 其他颜色
      }
    }
  }
}
```

### Task 2: 类型定义

**文件：** `packages/client/src/types/promptGenerator.ts`

```typescript
export type GenerationMode = 'auto' | 'guided';

export interface SceneInput {
  text: string;
  mode: GenerationMode;
}

export interface AutoGenerationResult {
  prompt: string;
  analysis: {
    detected: string[];
    missing: string[];
    confidence: number;
  };
  statistics: {
    wordCount: number;
    charCount: number;
    qualityScore: number;
  };
  suggestions: string[];
}

export interface GuidedStep {
  id: string;
  index: number;
  question: string;
  options: string[];
  hint?: string;
  required: boolean;
  defaultValue?: string;
}

export interface GuidedSession {
  sessionId: string;
  steps: GuidedStep[];
  currentStepIndex: number;
  answers: Record<string, string>;
  completed: boolean;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  input: string;
  mode: GenerationMode;
  result: string;
}
```

### Task 3: API 服务层

**文件：** `packages/client/src/services/promptGeneratorAPI.ts`

```typescript
import axios from 'axios';

const API_BASE = '/api/prompt-generator';

export const promptGeneratorAPI = {
  // 自动生成
  async autoGenerate(input: string) {
    const response = await axios.post(`${API_BASE}/auto`, { input });
    return response.data;
  },

  // 开始填空式生成
  async startGuidedSession(input: string) {
    const response = await axios.post(`${API_BASE}/guided/start`, { input });
    return response.data;
  },

  // 提交填空答案
  async submitAnswer(sessionId: string, answer: string) {
    const response = await axios.post(`${API_BASE}/guided/answer`, {
      sessionId,
      answer
    });
    return response.data;
  },

  // 生成最终 Prompt
  async generatePrompt(sessionId: string) {
    const response = await axios.post(`${API_BASE}/guided/generate`, {
      sessionId
    });
    return response.data;
  }
};
```

### Task 4: 状态管理

**文件：** `packages/client/src/stores/promptGeneratorStore.ts`

```typescript
import create from 'zustand';

interface PromptGeneratorState {
  // 模式
  mode: 'auto' | 'guided';
  setMode: (mode: 'auto' | 'guided') => void;

  // 输入
  sceneInput: string;
  setSceneInput: (input: string) => void;

  // 结果
  result: string | null;
  setResult: (result: string) => void;

  // 加载状态
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // 错误
  error: string | null;
  setError: (error: string | null) => void;

  // 填空式会话
  guidedSession: any | null;
  setGuidedSession: (session: any) => void;

  // 重置
  reset: () => void;
}

export const usePromptGeneratorStore = create<PromptGeneratorState>((set) => ({
  mode: 'auto',
  setMode: (mode) => set({ mode }),

  sceneInput: '',
  setSceneInput: (input) => set({ sceneInput: input }),

  result: null,
  setResult: (result) => set({ result }),

  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),

  error: null,
  setError: (error) => set({ error }),

  guidedSession: null,
  setGuidedSession: (session) => set({ guidedSession: session }),

  reset: () => set({
    sceneInput: '',
    result: null,
    error: null,
    guidedSession: null
  })
}));
```

### Task 5: 核心 Hook

**文件：** `packages/client/src/hooks/usePromptGenerator.ts`

```typescript
import { useState } from 'react';
import { usePromptGeneratorStore } from '../stores/promptGeneratorStore';
import { promptGeneratorAPI } from '../services/promptGeneratorAPI';

export const usePromptGenerator = () => {
  const {
    mode,
    sceneInput,
    setResult,
    setIsLoading,
    setError
  } = usePromptGeneratorStore();

  const generate = async () => {
    if (!sceneInput.trim()) {
      setError('请输入场景描述');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      if (mode === 'auto') {
        const result = await promptGeneratorAPI.autoGenerate(sceneInput);
        setResult(result.prompt);
      } else {
        // 填空式模式逻辑
        const session = await promptGeneratorAPI.startGuidedSession(sceneInput);
        // 处理会话...
      }
    } catch (error) {
      setError('生成失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  return { generate };
};
```

## 🎨 组件实现示例

### 模式选择器

**文件：** `packages/client/src/components/prompt-generator/mode/ModeSelector.tsx`

```typescript
import React from 'react';
import { usePromptGeneratorStore } from '../../../stores/promptGeneratorStore';

export const ModeSelector: React.FC = () => {
  const { mode, setMode } = usePromptGeneratorStore();

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-gray-700">生成模式</h3>
      
      <button
        onClick={() => setMode('auto')}
        className={`w-full p-4 rounded-lg border-2 text-left transition ${
          mode === 'auto'
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">⚡</span>
          <div>
            <div className="font-medium">自动生成</div>
            <div className="text-sm text-gray-500">快速智能补全</div>
          </div>
        </div>
      </button>

      <button
        onClick={() => setMode('guided')}
        className={`w-full p-4 rounded-lg border-2 text-left transition ${
          mode === 'guided'
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎯</span>
          <div>
            <div className="font-medium">填空式生成</div>
            <div className="text-sm text-gray-500">精确控制细节</div>
          </div>
        </div>
      </button>
    </div>
  );
};
```

## 📅 开发时间表

### Week 1
- Day 1-2: 项目设置、类型定义、API 服务层
- Day 3-4: 基础布局、模式选择器
- Day 5: 场景输入组件

### Week 2
- Day 1-2: 自动生成模式完整实现
- Day 3-5: 填空式生成模式完整实现

### Week 3
- Day 1-2: 预览面板、历史记录
- Day 3-4: 测试、优化、响应式
- Day 5: 文档、部署准备

## ✅ 验收标准

### 功能完整性
- [ ] 可以切换自动/填空模式
- [ ] 自动模式可以生成 Prompt
- [ ] 填空模式可以逐步填写
- [ ] 可以查看实时预览
- [ ] 可以复制结果
- [ ] 可以保存历史

### 用户体验
- [ ] 界面美观、现代
- [ ] 交互流畅、响应快
- [ ] 错误提示清晰
- [ ] 加载状态明确

### 代码质量
- [ ] TypeScript 类型完整
- [ ] 组件结构清晰
- [ ] 代码可维护
- [ ] 有必要的注释

### 性能
- [ ] 首屏加载 < 2s
- [ ] 交互响应 < 100ms
- [ ] 无明显卡顿

## 🚀 下一步行动

1. **立即开始：** 创建基础文件结构
2. **第一个 PR：** 完成项目设置和类型定义
3. **第二个 PR：** 完成基础布局和模式选择器
4. **持续迭代：** 按照 Phase 逐步实现

---

**准备好开始开发了！** 🎯

# 分层填空式系统 - 前端集成方案

## 📋 目录

1. [架构设计](#架构设计)
2. [技术栈选择](#技术栈选择)
3. [组件设计](#组件设计)
4. [状态管理](#状态管理)
5. [API 集成](#api-集成)
6. [实施计划](#实施计划)

## 🏗️ 架构设计

### 整体架构

```
┌─────────────────────────────────────────────────────────┐
│                    用户界面层                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ 模式选择页面 │  │ 填空交互页面 │  │ 结果预览页面 │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    组件层                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ ModeSelector │  │LayeredBuilder│  │ProgressBar   │  │
│  │ OptionCard   │  │ StepNavigator│  │ PreviewPanel │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    状态管理层                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ promptStore  │  │ sessionStore │  │ uiStore      │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    服务层                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ promptAPI    │  │ sessionAPI   │  │ storageAPI   │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    后端 API                              │
│         /api/v1/prompts/interactive/*                    │
└─────────────────────────────────────────────────────────┘
```

### 数据流

```
用户输入
    ↓
UI 组件触发事件
    ↓
Store 更新状态
    ↓
API 服务调用后端
    ↓
后端处理并返回
    ↓
Store 更新状态
    ↓
UI 组件重新渲染
```

## 🛠️ 技术栈选择

### 核心框架
- **React 18+** - 主框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具

### 状态管理
- **Zustand** - 轻量级状态管理（推荐）
- 或 **Redux Toolkit** - 复杂应用

### UI 组件库
- **Ant Design** - 企业级 UI（推荐）
- 或 **Material-UI** - Material Design
- 或 **Tailwind CSS** - 原子化 CSS

### 动画库
- **Framer Motion** - 流畅动画
- **React Spring** - 物理动画

### HTTP 客户端
- **Axios** - HTTP 请求

### 工具库
- **React Hook Form** - 表单管理
- **React Query** - 数据获取和缓存
- **Day.js** - 日期处理


## 🎨 组件设计

### 1. 页面级组件

#### PromptBuilderPage
主页面组件，管理整个流程

```tsx
// packages/client/src/pages/PromptBuilderPage.tsx
import React from 'react';
import { ModeSelector } from '../components/prompt/ModeSelector';
import { LayeredBuilder } from '../components/prompt/LayeredBuilder';
import { FlatBuilder } from '../components/prompt/FlatBuilder';
import { ResultPreview } from '../components/prompt/ResultPreview';
import { usePromptStore } from '../stores/promptStore';

export const PromptBuilderPage: React.FC = () => {
  const { stage, mode } = usePromptStore();

  return (
    <div className="prompt-builder-page">
      {stage === 'mode_selection' && <ModeSelector />}
      {stage === 'filling' && mode === 'layered_guided' && <LayeredBuilder />}
      {stage === 'filling' && mode === 'guided' && <FlatBuilder />}
      {stage === 'preview' && <ResultPreview />}
    </div>
  );
};
```

### 2. 核心组件

#### ModeSelector - 模式选择器
```tsx
// packages/client/src/components/prompt/ModeSelector.tsx
interface ModeSelectorProps {
  onSelect: (mode: 'layered_guided' | 'guided' | 'auto') => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelect }) => {
  const modes = [
    {
      value: 'layered_guided',
      icon: '🎯',
      title: '分层填空式',
      description: '三层渐进式选择，清晰有序',
      recommended: true
    },
    {
      value: 'guided',
      icon: '📋',
      title: '平铺填空式',
      description: '逐步填写，简单直接'
    },
    {
      value: 'auto',
      icon: '⚡',
      title: '自动生成',
      description: '快速生成，省时省力'
    }
  ];

  return (
    <div className="mode-selector">
      <h2>选择输入模式</h2>
      <div className="mode-cards">
        {modes.map(mode => (
          <ModeCard
            key={mode.value}
            {...mode}
            onClick={() => onSelect(mode.value)}
          />
        ))}
      </div>
    </div>
  );
};
```

#### LayeredBuilder - 分层构建器
```tsx
// packages/client/src/components/prompt/LayeredBuilder.tsx
export const LayeredBuilder: React.FC = () => {
  const { currentStep, currentLayer, progress } = usePromptStore();

  return (
    <div className="layered-builder">
      <ProgressIndicator 
        currentLayer={currentLayer}
        percentage={progress.percentage}
      />
      
      <BreadcrumbNav />
      
      <StepContent step={currentStep} />
      
      <NavigationControls />
      
      <PreviewPanel />
    </div>
  );
};
```

#### ProgressIndicator - 进度指示器
```tsx
// packages/client/src/components/prompt/ProgressIndicator.tsx
interface ProgressIndicatorProps {
  currentLayer: number;
  percentage: number;
  totalLayers?: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentLayer,
  percentage,
  totalLayers = 3
}) => {
  return (
    <div className="progress-indicator">
      <div className="layer-dots">
        {Array.from({ length: totalLayers }).map((_, i) => (
          <div 
            key={i}
            className={`dot ${i + 1 <= currentLayer ? 'active' : ''}`}
          >
            {i + 1}
          </div>
        ))}
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <div className="progress-text">
        第 {currentLayer} 层 / 共 {totalLayers} 层 - {percentage}% 完成
      </div>
    </div>
  );
};
```

#### StepContent - 步骤内容
```tsx
// packages/client/src/components/prompt/StepContent.tsx
interface StepContentProps {
  step: UnifiedStep;
  onAnswer: (answer: string | string[]) => void;
}

export const StepContent: React.FC<StepContentProps> = ({ step, onAnswer }) => {
  const [selected, setSelected] = useState<string | string[]>(
    step.layer && step.layer < 3 ? [] : ''
  );

  const isMultiSelect = step.layer && step.layer < 3;

  return (
    <div className="step-content">
      <div className="step-header">
        <h3>{step.question}</h3>
        {step.hint && <p className="hint">{step.hint}</p>}
      </div>

      <div className="options-grid">
        {step.options.map(option => (
          <OptionCard
            key={option.value}
            option={option}
            selected={
              isMultiSelect
                ? (selected as string[]).includes(option.value)
                : selected === option.value
            }
            onSelect={() => handleSelect(option.value)}
            multiSelect={isMultiSelect}
          />
        ))}
      </div>
    </div>
  );
};
```

#### OptionCard - 选项卡片
```tsx
// packages/client/src/components/prompt/OptionCard.tsx
interface OptionCardProps {
  option: UnifiedOption;
  selected: boolean;
  onSelect: () => void;
  multiSelect?: boolean;
}

export const OptionCard: React.FC<OptionCardProps> = ({
  option,
  selected,
  onSelect,
  multiSelect
}) => {
  return (
    <motion.div
      className={`option-card ${selected ? 'selected' : ''}`}
      onClick={onSelect}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {option.icon && <span className="icon">{option.icon}</span>}
      
      <div className="content">
        <h4>{option.label}</h4>
        {option.description && (
          <p className="description">{option.description}</p>
        )}
      </div>
      
      <div className="selector">
        {multiSelect ? (
          <Checkbox checked={selected} />
        ) : (
          <Radio checked={selected} />
        )}
      </div>
    </motion.div>
  );
};
```

#### NavigationControls - 导航控制
```tsx
// packages/client/src/components/prompt/NavigationControls.tsx
export const NavigationControls: React.FC = () => {
  const { canGoBack, canSkip, handleBack, handleSkip, handleNext } = 
    usePromptStore();

  return (
    <div className="navigation-controls">
      <Button
        onClick={handleBack}
        disabled={!canGoBack}
        icon={<ArrowLeftOutlined />}
      >
        上一步
      </Button>

      {canSkip && (
        <Button onClick={handleSkip} type="text">
          跳过
        </Button>
      )}

      <Button
        onClick={handleNext}
        type="primary"
        icon={<ArrowRightOutlined />}
      >
        下一步
      </Button>
    </div>
  );
};
```

#### PreviewPanel - 预览面板
```tsx
// packages/client/src/components/prompt/PreviewPanel.tsx
export const PreviewPanel: React.FC = () => {
  const { answers, selectedDimensions } = usePromptStore();

  return (
    <div className="preview-panel">
      <h4>已选择的内容</h4>
      
      <div className="selected-dimensions">
        {selectedDimensions.map(dim => (
          <Tag key={dim} color="blue">{dim}</Tag>
        ))}
      </div>

      <Collapse>
        {Object.entries(answers).map(([key, value]) => (
          <Panel header={key} key={key}>
            <div className="answer-item">
              {Array.isArray(value) ? value.join(', ') : value}
            </div>
          </Panel>
        ))}
      </Collapse>
    </div>
  );
};
```


## 📦 状态管理

### Zustand Store 设计

```typescript
// packages/client/src/stores/promptStore.ts
import create from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { promptAPI } from '../services/promptAPI';

interface PromptState {
  // 会话信息
  sessionId: string | null;
  mode: 'layered_guided' | 'guided' | 'auto' | null;
  stage: 'input' | 'mode_selection' | 'filling' | 'preview' | 'completed';
  
  // 当前步骤
  currentStep: UnifiedStep | null;
  currentLayer: number;
  
  // 进度信息
  progress: {
    currentStep: number;
    totalSteps: number;
    percentage: number;
    selectedDimensions?: string[];
  };
  
  // 答案
  answers: Record<string, any>;
  
  // UI 状态
  loading: boolean;
  error: string | null;
  
  // Actions
  startSession: (userInput: string) => Promise<void>;
  selectMode: (mode: 'layered_guided' | 'guided' | 'auto') => Promise<void>;
  submitAnswer: (answer: string | string[]) => Promise<void>;
  goBack: () => Promise<void>;
  skipStep: () => Promise<void>;
  getProgress: () => Promise<void>;
  generatePrompt: () => Promise<void>;
  reset: () => void;
}

export const usePromptStore = create<PromptState>()(
  devtools(
    persist(
      (set, get) => ({
        // 初始状态
        sessionId: null,
        mode: null,
        stage: 'input',
        currentStep: null,
        currentLayer: 1,
        progress: {
          currentStep: 0,
          totalSteps: 0,
          percentage: 0
        },
        answers: {},
        loading: false,
        error: null,

        // 开始会话
        startSession: async (userInput: string) => {
          set({ loading: true, error: null });
          try {
            const response = await promptAPI.startSession(userInput);
            set({
              sessionId: response.data.sessionId,
              stage: 'mode_selection',
              loading: false
            });
          } catch (error) {
            set({ error: error.message, loading: false });
          }
        },

        // 选择模式
        selectMode: async (mode) => {
          const { sessionId } = get();
          if (!sessionId) return;

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.selectInputMode(sessionId, mode);
            set({
              mode,
              stage: 'filling',
              currentStep: response.data.guidedStep,
              loading: false
            });
          } catch (error) {
            set({ error: error.message, loading: false });
          }
        },

        // 提交答案
        submitAnswer: async (answer) => {
          const { sessionId } = get();
          if (!sessionId) return;

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.submitAnswer(sessionId, answer);
            
            // 更新答案记录
            const currentStep = get().currentStep;
            if (currentStep) {
              const key = generateAnswerKey(currentStep);
              set(state => ({
                answers: { ...state.answers, [key]: answer }
              }));
            }

            if (response.data.completed) {
              set({ stage: 'preview', loading: false });
            } else {
              set({
                currentStep: response.data.nextStep,
                currentLayer: response.data.newLayer || get().currentLayer,
                loading: false
              });
              
              // 更新进度
              get().getProgress();
            }
          } catch (error) {
            set({ error: error.message, loading: false });
          }
        },

        // 返回上一步
        goBack: async () => {
          const { sessionId } = get();
          if (!sessionId) return;

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.goBack(sessionId);
            set({
              currentStep: response.data.previousStep,
              loading: false
            });
          } catch (error) {
            set({ error: error.message, loading: false });
          }
        },

        // 跳过步骤
        skipStep: async () => {
          const { sessionId } = get();
          if (!sessionId) return;

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.skipStep(sessionId);
            if (response.data.completed) {
              set({ stage: 'preview', loading: false });
            } else {
              set({
                currentStep: response.data.nextStep,
                loading: false
              });
            }
          } catch (error) {
            set({ error: error.message, loading: false });
          }
        },

        // 获取进度
        getProgress: async () => {
          const { sessionId } = get();
          if (!sessionId) return;

          try {
            const response = await promptAPI.getProgress(sessionId);
            set({ progress: response.data });
          } catch (error) {
            console.error('Failed to get progress:', error);
          }
        },

        // 生成 Prompt
        generatePrompt: async () => {
          const { sessionId } = get();
          if (!sessionId) return;

          set({ loading: true, error: null });
          try {
            await promptAPI.selectGenerationMode(sessionId, 'single');
            const response = await promptAPI.generatePrompt(sessionId);
            set({
              stage: 'completed',
              loading: false
            });
            return response.data;
          } catch (error) {
            set({ error: error.message, loading: false });
          }
        },

        // 重置
        reset: () => {
          set({
            sessionId: null,
            mode: null,
            stage: 'input',
            currentStep: null,
            currentLayer: 1,
            progress: {
              currentStep: 0,
              totalSteps: 0,
              percentage: 0
            },
            answers: {},
            loading: false,
            error: null
          });
        }
      }),
      {
        name: 'prompt-storage',
        partialize: (state) => ({
          sessionId: state.sessionId,
          mode: state.mode,
          answers: state.answers
        })
      }
    )
  )
);

// 辅助函数
function generateAnswerKey(step: UnifiedStep): string {
  if (step.subDimension) {
    return `${step.dimension}.${step.subDimension}.${step.field}`;
  } else if (step.dimension) {
    return `${step.dimension}.${step.field}`;
  } else {
    return step.field;
  }
}
```

## 🔌 API 集成

### API 服务层

```typescript
// packages/client/src/services/promptAPI.ts
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api/v1/prompts/interactive`,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 可以在这里添加认证 token
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message;
    return Promise.reject(new Error(message));
  }
);

export const promptAPI = {
  // 开始会话
  startSession: (userInput: string) => {
    return apiClient.post('/start', { userInput });
  },

  // 选择输入模式
  selectInputMode: (sessionId: string, inputMode: string) => {
    return apiClient.post('/select-input-mode', { sessionId, inputMode });
  },

  // 提交答案
  submitAnswer: (sessionId: string, answer: string | string[]) => {
    return apiClient.post('/submit-answer', { sessionId, answer });
  },

  // 返回上一步
  goBack: (sessionId: string) => {
    return apiClient.post('/go-back', { sessionId });
  },

  // 跳过步骤
  skipStep: (sessionId: string) => {
    return apiClient.post('/skip-step', { sessionId });
  },

  // 获取进度
  getProgress: (sessionId: string) => {
    return apiClient.get(`/progress/${sessionId}`);
  },

  // 选择生成模式
  selectGenerationMode: (sessionId: string, generationMode: string) => {
    return apiClient.post('/select-generation-mode', { sessionId, generationMode });
  },

  // 生成 Prompt
  generatePrompt: (sessionId: string) => {
    return apiClient.post('/generate', { sessionId });
  },

  // 获取会话状态
  getSessionStatus: (sessionId: string) => {
    return apiClient.get(`/status/${sessionId}`);
  },

  // 取消会话
  cancelSession: (sessionId: string) => {
    return apiClient.delete(`/session/${sessionId}`);
  }
};
```

### React Query 集成（可选）

```typescript
// packages/client/src/hooks/usePromptSession.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { promptAPI } from '../services/promptAPI';

export const usePromptSession = (sessionId: string | null) => {
  const queryClient = useQueryClient();

  // 获取进度
  const { data: progress } = useQuery({
    queryKey: ['progress', sessionId],
    queryFn: () => promptAPI.getProgress(sessionId!),
    enabled: !!sessionId,
    refetchInterval: 5000 // 每 5 秒刷新一次
  });

  // 提交答案
  const submitAnswerMutation = useMutation({
    mutationFn: (answer: string | string[]) => 
      promptAPI.submitAnswer(sessionId!, answer),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progress', sessionId] });
    }
  });

  // 返回上一步
  const goBackMutation = useMutation({
    mutationFn: () => promptAPI.goBack(sessionId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progress', sessionId] });
    }
  });

  return {
    progress,
    submitAnswer: submitAnswerMutation.mutate,
    goBack: goBackMutation.mutate,
    isLoading: submitAnswerMutation.isPending || goBackMutation.isPending
  };
};
```


## 🎨 样式设计

### CSS 模块化方案

```scss
// packages/client/src/styles/components/LayeredBuilder.module.scss
.layeredBuilder {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  .progressIndicator {
    margin-bottom: 24px;
    padding: 20px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

    .layerDots {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-bottom: 16px;

      .dot {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: #e0e0e0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        transition: all 0.3s ease;

        &.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: scale(1.2);
        }
      }
    }

    .progressBar {
      height: 8px;
      background: #e0e0e0;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 8px;

      .progressFill {
        height: 100%;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        transition: width 0.5s ease;
      }
    }

    .progressText {
      text-align: center;
      color: #666;
      font-size: 14px;
    }
  }

  .stepContent {
    flex: 1;
    padding: 32px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    overflow-y: auto;

    .stepHeader {
      margin-bottom: 32px;

      h3 {
        font-size: 24px;
        font-weight: 600;
        color: #333;
        margin-bottom: 8px;
      }

      .hint {
        color: #666;
        font-size: 14px;
      }
    }

    .optionsGrid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
    }
  }

  .navigationControls {
    display: flex;
    justify-content: space-between;
    margin-top: 24px;
    padding: 20px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
}

.optionCard {
  padding: 20px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;

  &:hover {
    border-color: #667eea;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
  }

  &.selected {
    border-color: #667eea;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  }

  .icon {
    font-size: 32px;
    margin-bottom: 12px;
    display: block;
  }

  .content {
    h4 {
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }

    .description {
      font-size: 14px;
      color: #666;
      line-height: 1.5;
    }
  }

  .selector {
    margin-top: 12px;
    display: flex;
    justify-content: flex-end;
  }
}
```

### Tailwind CSS 方案（替代）

```tsx
// 使用 Tailwind CSS 类名
<div className="flex flex-col h-screen p-6 bg-gradient-to-br from-purple-500 to-indigo-600">
  <div className="mb-6 p-5 bg-white rounded-xl shadow-lg">
    {/* Progress Indicator */}
  </div>
  
  <div className="flex-1 p-8 bg-white rounded-xl shadow-lg overflow-y-auto">
    {/* Step Content */}
  </div>
  
  <div className="flex justify-between mt-6 p-5 bg-white rounded-xl shadow-lg">
    {/* Navigation Controls */}
  </div>
</div>
```

## 🎬 动画设计

### Framer Motion 动画

```tsx
// packages/client/src/components/prompt/AnimatedStepContent.tsx
import { motion, AnimatePresence } from 'framer-motion';

export const AnimatedStepContent: React.FC = ({ step, children }) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step.stepId}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// 选项卡片动画
export const AnimatedOptionCard: React.FC = ({ option, ...props }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <OptionCard option={option} {...props} />
    </motion.div>
  );
};

// 进度条动画
export const AnimatedProgressBar: React.FC<{ percentage: number }> = ({ percentage }) => {
  return (
    <motion.div
      className="progress-fill"
      initial={{ width: 0 }}
      animate={{ width: `${percentage}%` }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    />
  );
};
```

## 📱 响应式设计

### 断点设计

```scss
// packages/client/src/styles/breakpoints.scss
$breakpoints: (
  'mobile': 320px,
  'tablet': 768px,
  'desktop': 1024px,
  'wide': 1440px
);

@mixin respond-to($breakpoint) {
  @media (min-width: map-get($breakpoints, $breakpoint)) {
    @content;
  }
}

// 使用示例
.optionsGrid {
  grid-template-columns: 1fr; // 移动端：1 列

  @include respond-to('tablet') {
    grid-template-columns: repeat(2, 1fr); // 平板：2 列
  }

  @include respond-to('desktop') {
    grid-template-columns: repeat(3, 1fr); // 桌面：3 列
  }

  @include respond-to('wide') {
    grid-template-columns: repeat(4, 1fr); // 宽屏：4 列
  }
}
```

### 移动端优化

```tsx
// packages/client/src/components/prompt/MobileLayeredBuilder.tsx
export const MobileLayeredBuilder: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  if (isMobile) {
    return (
      <div className="mobile-layered-builder">
        {/* 移动端专用布局 */}
        <MobileProgressIndicator />
        <MobileStepContent />
        <MobileNavigationControls />
      </div>
    );
  }

  return <LayeredBuilder />;
};
```

## 🔧 工具函数

### 类型定义

```typescript
// packages/client/src/types/prompt.ts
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
  preview?: string;
}

export interface PromptSession {
  sessionId: string;
  mode: 'layered_guided' | 'guided' | 'auto';
  stage: string;
  currentStep?: UnifiedStep;
  progress: {
    currentStep: number;
    totalSteps: number;
    percentage: number;
    currentLayer?: number;
    selectedDimensions?: string[];
  };
  answers: Record<string, any>;
}
```

### 工具函数

```typescript
// packages/client/src/utils/promptHelpers.ts

// 格式化答案显示
export const formatAnswer = (key: string, value: any): string => {
  if (Array.isArray(value)) {
    return value.join(', ');
  }
  return String(value);
};

// 获取维度图标
export const getDimensionIcon = (dimension: string): string => {
  const icons: Record<string, string> = {
    character: '👤',
    scene: '🌍',
    camera: '🎥',
    style: '🎨',
    action: '🎬'
  };
  return icons[dimension] || '📝';
};

// 获取层级名称
export const getLayerName = (layer: number): string => {
  const names = ['', '主维度', '子类别', '具体元素'];
  return names[layer] || '未知层级';
};

// 计算完成度颜色
export const getProgressColor = (percentage: number): string => {
  if (percentage < 30) return '#ff4d4f';
  if (percentage < 70) return '#faad14';
  return '#52c41a';
};

// 验证答案
export const validateAnswer = (
  step: UnifiedStep,
  answer: string | string[]
): { valid: boolean; message?: string } => {
  if (step.required && (!answer || (Array.isArray(answer) && answer.length === 0))) {
    return { valid: false, message: '此项为必填项' };
  }
  return { valid: true };
};
```


## 📅 实施计划

### 第一阶段：基础搭建（1-2 天）

#### Day 1: 项目配置和基础组件
- [ ] 安装依赖包
  ```bash
  npm install zustand axios framer-motion
  npm install -D @types/node
  ```
- [ ] 配置 TypeScript 类型
- [ ] 创建基础目录结构
- [ ] 实现 API 服务层
- [ ] 创建基础 Store

#### Day 2: 核心组件开发
- [ ] 实现 ModeSelector 组件
- [ ] 实现 ProgressIndicator 组件
- [ ] 实现 OptionCard 组件
- [ ] 实现 NavigationControls 组件

### 第二阶段：功能实现（2-3 天）

#### Day 3: 分层模式实现
- [ ] 实现 LayeredBuilder 组件
- [ ] 实现 StepContent 组件
- [ ] 实现层级切换逻辑
- [ ] 实现进度跟踪

#### Day 4: 平铺模式实现
- [ ] 实现 FlatBuilder 组件
- [ ] 实现线性流程逻辑
- [ ] 统一两种模式的接口

#### Day 5: 预览和结果
- [ ] 实现 PreviewPanel 组件
- [ ] 实现 ResultPreview 页面
- [ ] 实现 Prompt 生成功能
- [ ] 实现结果导出功能

### 第三阶段：优化和测试（2-3 天）

#### Day 6: UI/UX 优化
- [ ] 添加动画效果
- [ ] 优化响应式布局
- [ ] 添加加载状态
- [ ] 添加错误提示

#### Day 7: 功能测试
- [ ] 单元测试
- [ ] 集成测试
- [ ] E2E 测试
- [ ] 性能优化

#### Day 8: 文档和部署
- [ ] 编写使用文档
- [ ] 代码审查
- [ ] 部署到测试环境
- [ ] 用户验收测试

## 📂 目录结构

```
packages/client/
├── src/
│   ├── components/
│   │   ├── prompt/
│   │   │   ├── ModeSelector.tsx
│   │   │   ├── LayeredBuilder.tsx
│   │   │   ├── FlatBuilder.tsx
│   │   │   ├── ProgressIndicator.tsx
│   │   │   ├── StepContent.tsx
│   │   │   ├── OptionCard.tsx
│   │   │   ├── NavigationControls.tsx
│   │   │   ├── PreviewPanel.tsx
│   │   │   └── ResultPreview.tsx
│   │   └── common/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Loading.tsx
│   ├── pages/
│   │   ├── PromptBuilderPage.tsx
│   │   └── HomePage.tsx
│   ├── stores/
│   │   ├── promptStore.ts
│   │   └── uiStore.ts
│   ├── services/
│   │   ├── promptAPI.ts
│   │   └── storageAPI.ts
│   ├── hooks/
│   │   ├── usePromptSession.ts
│   │   ├── useMediaQuery.ts
│   │   └── useLocalStorage.ts
│   ├── utils/
│   │   ├── promptHelpers.ts
│   │   ├── validators.ts
│   │   └── formatters.ts
│   ├── types/
│   │   ├── prompt.ts
│   │   └── api.ts
│   ├── styles/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── variables.scss
│   │   └── global.scss
│   └── App.tsx
├── public/
├── package.json
└── vite.config.ts
```

## 🧪 测试策略

### 单元测试

```typescript
// packages/client/src/components/prompt/__tests__/OptionCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { OptionCard } from '../OptionCard';

describe('OptionCard', () => {
  const mockOption = {
    value: 'test',
    label: 'Test Option',
    description: 'Test Description'
  };

  it('renders correctly', () => {
    render(
      <OptionCard
        option={mockOption}
        selected={false}
        onSelect={() => {}}
      />
    );
    
    expect(screen.getByText('Test Option')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('calls onSelect when clicked', () => {
    const onSelect = jest.fn();
    render(
      <OptionCard
        option={mockOption}
        selected={false}
        onSelect={onSelect}
      />
    );
    
    fireEvent.click(screen.getByText('Test Option'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('shows selected state', () => {
    const { container } = render(
      <OptionCard
        option={mockOption}
        selected={true}
        onSelect={() => {}}
      />
    );
    
    expect(container.firstChild).toHaveClass('selected');
  });
});
```

### 集成测试

```typescript
// packages/client/src/pages/__tests__/PromptBuilderPage.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PromptBuilderPage } from '../PromptBuilderPage';
import { promptAPI } from '../../services/promptAPI';

jest.mock('../../services/promptAPI');

describe('PromptBuilderPage', () => {
  it('completes full flow', async () => {
    const user = userEvent.setup();
    
    // Mock API responses
    (promptAPI.startSession as jest.Mock).mockResolvedValue({
      data: { sessionId: 'test-session' }
    });
    
    render(<PromptBuilderPage />);
    
    // 输入用户描述
    const input = screen.getByPlaceholderText('请输入您的描述');
    await user.type(input, '一个女孩在学校天台看夕阳');
    await user.click(screen.getByText('开始'));
    
    // 选择模式
    await waitFor(() => {
      expect(screen.getByText('分层填空式')).toBeInTheDocument();
    });
    await user.click(screen.getByText('分层填空式'));
    
    // 验证进入填写阶段
    await waitFor(() => {
      expect(screen.getByText(/请选择要设置的内容维度/)).toBeInTheDocument();
    });
  });
});
```

### E2E 测试

```typescript
// packages/client/e2e/prompt-builder.spec.ts
import { test, expect } from '@playwright/test';

test('complete prompt building flow', async ({ page }) => {
  await page.goto('http://localhost:3000/prompt-builder');
  
  // 输入描述
  await page.fill('input[placeholder="请输入您的描述"]', '一个女孩在学校天台看夕阳');
  await page.click('button:has-text("开始")');
  
  // 选择分层模式
  await page.click('text=分层填空式');
  
  // 第一层：选择维度
  await page.click('text=角色设定');
  await page.click('text=场景环境');
  await page.click('button:has-text("下一步")');
  
  // 第二层：选择子类别
  await page.click('text=外貌特征');
  await page.click('button:has-text("下一步")');
  
  // 第三层：填写元素
  await page.click('text=青少年');
  await page.click('button:has-text("下一步")');
  
  // 验证进度
  const progress = await page.textContent('.progress-text');
  expect(progress).toContain('%');
});
```

## 🚀 部署配置

### 环境变量

```env
# .env.development
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_TITLE=Sora Prompt Builder
VITE_ENABLE_MOCK=false

# .env.production
VITE_API_BASE_URL=https://api.example.com
VITE_APP_TITLE=Sora Prompt Builder
VITE_ENABLE_MOCK=false
```

### Vite 配置

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@stores': path.resolve(__dirname, './src/stores'),
      '@services': path.resolve(__dirname, './src/services'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@types': path.resolve(__dirname, './src/types')
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['antd', 'framer-motion'],
          'state-vendor': ['zustand']
        }
      }
    }
  }
});
```

## 📊 性能优化

### 代码分割

```typescript
// 路由懒加载
import { lazy, Suspense } from 'react';

const PromptBuilderPage = lazy(() => import('./pages/PromptBuilderPage'));
const ResultPreview = lazy(() => import('./components/prompt/ResultPreview'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/prompt-builder" element={<PromptBuilderPage />} />
        <Route path="/result" element={<ResultPreview />} />
      </Routes>
    </Suspense>
  );
}
```

### 图片优化

```typescript
// 使用 WebP 格式
<img 
  src="/images/option.webp" 
  alt="Option" 
  loading="lazy"
/>

// 响应式图片
<picture>
  <source media="(min-width: 768px)" srcSet="/images/option-large.webp" />
  <source media="(min-width: 320px)" srcSet="/images/option-small.webp" />
  <img src="/images/option.webp" alt="Option" />
</picture>
```

### 缓存策略

```typescript
// Service Worker 配置
// public/sw.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('prompt-builder-v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/static/css/main.css',
        '/static/js/main.js'
      ]);
    })
  );
});
```

## 📝 总结

### 关键技术决策

1. **状态管理**: 选择 Zustand - 轻量、简单、TypeScript 友好
2. **UI 框架**: 选择 Ant Design - 企业级、组件丰富、文档完善
3. **动画库**: 选择 Framer Motion - 声明式、性能好、易用
4. **构建工具**: 选择 Vite - 快速、现代、开发体验好

### 开发优先级

1. **P0 (必须)**: 核心流程、基础组件、API 集成
2. **P1 (重要)**: 动画效果、响应式布局、错误处理
3. **P2 (优化)**: 性能优化、缓存策略、PWA 支持
4. **P3 (增强)**: 高级功能、主题切换、国际化

### 预期成果

- ✅ 完整的分层填空式交互流程
- ✅ 流畅的用户体验和动画效果
- ✅ 响应式设计，支持移动端
- ✅ 完善的错误处理和加载状态
- ✅ 高性能和良好的可维护性

---

**文档版本**: 1.0.0  
**最后更新**: 2025-10-30  
**维护者**: Development Team

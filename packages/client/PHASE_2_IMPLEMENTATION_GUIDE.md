# Phase 2: 核心组件实现指南

## 📋 概述

Phase 2 需要实现所有 UI 组件。由于组件数量较多，本文档提供完整的实现指南和代码模板。

## 🎯 实现策略

由于响应长度限制，建议采用以下策略：

### 策略 A：使用 Spec 工作流（推荐）
创建一个正式的 Spec 文件，使用 Kiro 的 Spec 工作流系统地实现所有组件。

**优点：**
- 系统化开发
- 进度可追踪
- 质量有保证
- 符合最佳实践

**步骤：**
1. 创建 `.kiro/specs/prompt-generator-ui/requirements.md`
2. 创建 `.kiro/specs/prompt-generator-ui/design.md`
3. 创建 `.kiro/specs/prompt-generator-ui/tasks.md`
4. 使用 Spec 工作流逐个实现任务

### 策略 B：分批实现
将组件分成多个批次，每次实现 2-3 个组件。

**批次划分：**
- 批次 1: 布局组件（3个）
- 批次 2: 模式和输入（2个）
- 批次 3: 自动生成（2个）
- 批次 4: 填空式生成（4个）
- 批次 5: 预览和历史（3个）

### 策略 C：骨架优先
先创建所有组件的基础骨架，然后逐步完善功能。

## 📦 组件清单

### 必需组件（14个）

#### 1. 布局组件（3个）
- [ ] `PromptGeneratorPage.tsx` - 主页面
- [ ] `Sidebar.tsx` - 左侧栏
- [ ] `MainPanel.tsx` - 中间主区域

#### 2. 模式和输入（2个）
- [ ] `ModeSelector.tsx` - 模式选择器
- [ ] `SceneInput.tsx` - 场景输入

#### 3. 自动生成（2个）
- [ ] `AutoModePanel.tsx` - 自动模式面板
- [ ] `AnalysisResult.tsx` - 分析结果

#### 4. 填空式生成（4个）
- [ ] `GuidedModePanel.tsx` - 填空模式面板
- [ ] `StepCard.tsx` - 步骤卡片
- [ ] `OptionCard.tsx` - 选项卡片
- [ ] `ProgressBar.tsx` - 进度条

#### 5. 预览和历史（3个）
- [ ] `PreviewPanel.tsx` - 预览面板
- [ ] `StatisticsCard.tsx` - 统计卡片
- [ ] `HistoryList.tsx` - 历史列表

## 🎨 组件模板

### 模板 1: 基础组件

```typescript
import React from 'react';

interface ComponentNameProps {
  // Props 定义
}

export const ComponentName: React.FC<ComponentNameProps> = (props) => {
  return (
    <div className="component-container">
      {/* 组件内容 */}
    </div>
  );
};
```

### 模板 2: 带 Store 的组件

```typescript
import React from 'react';
import { usePromptGeneratorStore } from '../../stores/promptGeneratorStore';

export const ComponentName: React.FC = () => {
  const { state, action } = usePromptGeneratorStore();

  return (
    <div className="component-container">
      {/* 组件内容 */}
    </div>
  );
};
```

### 模板 3: 带 Hook 的组件

```typescript
import React from 'react';
import { usePromptGenerator } from '../../hooks/usePromptGenerator';

export const ComponentName: React.FC = () => {
  const { generate } = usePromptGenerator();

  const handleAction = () => {
    // 处理逻辑
  };

  return (
    <div className="component-container">
      {/* 组件内容 */}
    </div>
  );
};
```

## 📝 详细实现说明

### 1. PromptGeneratorPage（主页面）

**职责：** 整体布局和组件组合

**关键点：**
- 三栏布局
- 响应式设计
- 状态管理集成

**依赖：**
- Sidebar
- MainPanel
- PreviewPanel

### 2. ModeSelector（模式选择器）

**职责：** 切换自动/填空模式

**关键点：**
- 单选按钮组
- 选中状态高亮
- 模式切换确认

**Store：** `usePromptGeneratorStore`

### 3. SceneInput（场景输入）

**职责：** 输入场景描述

**关键点：**
- 多行文本框
- 字数统计
- 输入验证
- 示例按钮

**Store：** `usePromptGeneratorStore`

### 4. AutoModePanel（自动模式面板）

**职责：** 自动生成模式界面

**关键点：**
- 显示分析结果
- 显示生成的 Prompt
- 加载状态
- 错误处理

**Hook：** `usePromptGenerator`

### 5. GuidedModePanel（填空模式面板）

**职责：** 填空式生成界面

**关键点：**
- 步骤展示
- 进度指示
- 步骤导航
- 答案提交

**Hook：** `useGuidedMode`

### 6. PreviewPanel（预览面板）

**职责：** 实时预览生成结果

**关键点：**
- Prompt 展示
- 统计信息
- 复制/下载按钮
- 保存到历史

**Utils：** `clipboard`, `download`

## 🔧 开发工具

### Tailwind CSS 类名参考

```css
/* 布局 */
.container: max-w-7xl mx-auto px-4
.flex: display: flex
.grid: display: grid

/* 间距 */
.p-4: padding: 1rem
.m-4: margin: 1rem
.space-y-4: gap: 1rem (vertical)

/* 颜色 */
.bg-white: background-color: white
.text-gray-700: color: gray-700
.border-blue-500: border-color: blue-500

/* 交互 */
.hover:bg-gray-100: hover background
.transition: transition effects
.cursor-pointer: cursor pointer
```

### 常用 Hooks

```typescript
// 状态管理
const { mode, setMode } = usePromptGeneratorStore();

// 生成逻辑
const { generate } = usePromptGenerator();

// 填空模式
const { submitAnswer, getCurrentStep } = useGuidedMode();

// 历史记录
const { items, addItem } = useHistoryStore();
```

## ✅ 验收标准

### 功能完整性
- [ ] 所有组件都已创建
- [ ] 组件可以正常渲染
- [ ] 状态管理正常工作
- [ ] API 调用正常

### 用户体验
- [ ] 界面美观
- [ ] 交互流畅
- [ ] 错误提示清晰
- [ ] 加载状态明确

### 代码质量
- [ ] TypeScript 类型完整
- [ ] 组件结构清晰
- [ ] 代码可维护
- [ ] 有必要的注释

## 🚀 建议的实现顺序

### 第一批：基础布局
1. PromptGeneratorPage
2. Sidebar
3. MainPanel

### 第二批：核心功能
4. ModeSelector
5. SceneInput
6. PreviewPanel

### 第三批：自动模式
7. AutoModePanel
8. AnalysisResult
9. StatisticsCard

### 第四批：填空模式
10. GuidedModePanel
11. StepCard
12. OptionCard
13. ProgressBar

### 第五批：增强功能
14. HistoryList

## 📚 参考资源

- [UI 设计文档](./PROMPT_GENERATOR_UI_DESIGN.md)
- [开发计划](./PROMPT_GENERATOR_DEVELOPMENT_PLAN.md)
- [Phase 1 完成文档](./PHASE_1_COMPLETE.md)

## 🎯 下一步行动

**推荐：使用 Spec 工作流**

创建 Spec 文件来系统地实现 Phase 2：

```bash
# 创建 Spec 目录
mkdir -p .kiro/specs/prompt-generator-ui

# 创建 Spec 文件
# - requirements.md
# - design.md  
# - tasks.md
```

然后使用 Kiro 的 Spec 工作流逐个实现任务。

---

**准备好开始实现了！** 🎨

你希望我：
1. 创建 Spec 文件来系统实现？
2. 直接开始创建第一批组件？
3. 先创建所有组件骨架？

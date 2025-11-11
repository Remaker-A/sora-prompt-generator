# 组件库文档

## 📚 组件总览

### 页面组件
- [PromptBuilderPage](#promptbuilderpage) - 主页面
- [ResultPreviewPage](#resultpreviewpage) - 结果预览页

### 核心组件
- [ModeSelector](#modeselector) - 模式选择器
- [LayeredBuilder](#layeredbuilder) - 分层构建器
- [FlatBuilder](#flatbuilder) - 平铺构建器

### UI 组件
- [ProgressIndicator](#progressindicator) - 进度指示器
- [StepContent](#stepcontent) - 步骤内容
- [OptionCard](#optioncard) - 选项卡片
- [NavigationControls](#navigationcontrols) - 导航控制
- [PreviewPanel](#previewpanel) - 预览面板

---

## 页面组件

### PromptBuilderPage

主页面组件，管理整个 Prompt 构建流程。

**Props**: 无

**使用示例**:
```tsx
import { PromptBuilderPage } from './pages/PromptBuilderPage';

function App() {
  return <PromptBuilderPage />;
}
```

**状态管理**:
- 使用 `usePromptStore` 管理全局状态
- 根据 `stage` 渲染不同的子组件

---

## 核心组件

### ModeSelector

模式选择器，让用户选择输入模式。

**Props**:
```typescript
interface ModeSelectorProps {
  onSelect?: (mode: 'layered_guided' | 'guided' | 'auto') => void;
}
```

**使用示例**:
```tsx
<ModeSelector onSelect={(mode) => console.log('Selected:', mode)} />
```

**特性**:
- 三种模式：分层填空、平铺填空、自动生成
- 卡片式布局
- 悬停效果
- 推荐标签

---

### LayeredBuilder

分层构建器，实现三层渐进式选择。

**Props**: 无（从 Store 获取状态）

**使用示例**:
```tsx
<LayeredBuilder />
```

**子组件**:
- ProgressIndicator - 显示当前层级和进度
- BreadcrumbNav - 面包屑导航
- StepContent - 当前步骤内容
- NavigationControls - 导航按钮
- PreviewPanel - 实时预览

**特性**:
- 三层结构：主维度 → 子类别 → 具体元素
- 实时进度跟踪
- 支持回退
- 答案预览

---

### FlatBuilder

平铺构建器，实现线性逐步填写。

**Props**: 无（从 Store 获取状态）

**使用示例**:
```tsx
<FlatBuilder />
```

**特性**:
- 线性流程
- 简单直接
- 进度条显示
- 字段完成记录

---

## UI 组件

### ProgressIndicator

进度指示器，显示当前进度和层级。

**Props**:
```typescript
interface ProgressIndicatorProps {
  currentLayer: number;
  percentage: number;
  totalLayers?: number;
  mode?: 'layered' | 'flat';
}
```

**使用示例**:
```tsx
<ProgressIndicator 
  currentLayer={2}
  percentage={45}
  totalLayers={3}
  mode="layered"
/>
```

**样式变体**:
- **分层模式**: 显示层级圆点 + 进度条
- **平铺模式**: 仅显示进度条

---

### StepContent

步骤内容组件，显示当前问题和选项。

**Props**:
```typescript
interface StepContentProps {
  step: UnifiedStep;
  onAnswer: (answer: string | string[]) => void;
  loading?: boolean;
}
```

**使用示例**:
```tsx
<StepContent 
  step={currentStep}
  onAnswer={(answer) => handleSubmit(answer)}
  loading={isSubmitting}
/>
```

**特性**:
- 自动识别多选/单选
- 选项网格布局
- 提示信息显示
- 加载状态

---

### OptionCard

选项卡片，用于显示单个选项。

**Props**:
```typescript
interface OptionCardProps {
  option: UnifiedOption;
  selected: boolean;
  onSelect: () => void;
  multiSelect?: boolean;
  disabled?: boolean;
}
```

**使用示例**:
```tsx
<OptionCard
  option={{
    value: 'teen',
    label: '青少年',
    description: '13-17岁，青春活力',
    icon: '👦'
  }}
  selected={false}
  onSelect={() => handleSelect('teen')}
  multiSelect={false}
/>
```

**特性**:
- 图标支持
- 描述文本
- 选中状态
- 悬停动画
- 多选/单选模式

**样式状态**:
- `default` - 默认状态
- `hover` - 悬停状态
- `selected` - 选中状态
- `disabled` - 禁用状态

---

### NavigationControls

导航控制组件，提供上一步、跳过、下一步按钮。

**Props**:
```typescript
interface NavigationControlsProps {
  onBack?: () => void;
  onSkip?: () => void;
  onNext?: () => void;
  canGoBack?: boolean;
  canSkip?: boolean;
  loading?: boolean;
}
```

**使用示例**:
```tsx
<NavigationControls
  onBack={handleBack}
  onSkip={handleSkip}
  onNext={handleNext}
  canGoBack={currentStep > 0}
  canSkip={!currentStep.required}
  loading={isSubmitting}
/>
```

**按钮说明**:
- **上一步**: 返回上一个步骤（仅分层模式）
- **跳过**: 跳过当前非必填项
- **下一步**: 提交答案并继续

---

### PreviewPanel

预览面板，显示已选择的内容。

**Props**:
```typescript
interface PreviewPanelProps {
  answers: Record<string, any>;
  selectedDimensions?: string[];
  onEdit?: (key: string) => void;
}
```

**使用示例**:
```tsx
<PreviewPanel
  answers={answers}
  selectedDimensions={['character', 'scene']}
  onEdit={(key) => handleEdit(key)}
/>
```

**特性**:
- 折叠面板展示
- 维度标签
- 编辑功能
- 实时更新

---

## 工具组件

### Loading

加载指示器。

**Props**:
```typescript
interface LoadingProps {
  size?: 'small' | 'default' | 'large';
  tip?: string;
  fullscreen?: boolean;
}
```

**使用示例**:
```tsx
<Loading size="large" tip="正在生成..." fullscreen />
```

---

### ErrorBoundary

错误边界组件。

**Props**:
```typescript
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error) => void;
}
```

**使用示例**:
```tsx
<ErrorBoundary fallback={<ErrorFallback />}>
  <YourComponent />
</ErrorBoundary>
```

---

## 组件组合示例

### 完整的分层流程

```tsx
function LayeredPromptFlow() {
  return (
    <div className="layered-flow">
      <ProgressIndicator 
        currentLayer={2}
        percentage={45}
        mode="layered"
      />
      
      <StepContent
        step={currentStep}
        onAnswer={handleAnswer}
      />
      
      <NavigationControls
        onBack={handleBack}
        onNext={handleNext}
        canGoBack={true}
      />
      
      <PreviewPanel
        answers={answers}
        selectedDimensions={dimensions}
      />
    </div>
  );
}
```

### 简单的平铺流程

```tsx
function FlatPromptFlow() {
  return (
    <div className="flat-flow">
      <ProgressIndicator 
        percentage={60}
        mode="flat"
      />
      
      <StepContent
        step={currentStep}
        onAnswer={handleAnswer}
      />
      
      <NavigationControls
        onNext={handleNext}
        canSkip={!currentStep.required}
      />
    </div>
  );
}
```

---

## 样式主题

### 颜色变量

```scss
$primary-color: #667eea;
$secondary-color: #764ba2;
$success-color: #52c41a;
$warning-color: #faad14;
$error-color: #ff4d4f;

$text-primary: #333;
$text-secondary: #666;
$text-disabled: #999;

$bg-primary: #ffffff;
$bg-secondary: #f5f5f5;
$bg-hover: #f0f0f0;
```

### 间距变量

```scss
$spacing-xs: 4px;
$spacing-sm: 8px;
$spacing-md: 16px;
$spacing-lg: 24px;
$spacing-xl: 32px;
```

### 圆角变量

```scss
$border-radius-sm: 4px;
$border-radius-md: 8px;
$border-radius-lg: 12px;
```

---

## 最佳实践

### 1. 组件拆分

```tsx
// ❌ 不好：一个大组件
function BigComponent() {
  return (
    <div>
      {/* 100+ 行代码 */}
    </div>
  );
}

// ✅ 好：拆分成小组件
function ParentComponent() {
  return (
    <div>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}
```

### 2. Props 类型定义

```tsx
// ❌ 不好：使用 any
function Component({ data }: { data: any }) {}

// ✅ 好：明确的类型定义
interface ComponentProps {
  data: {
    id: string;
    name: string;
  };
}
function Component({ data }: ComponentProps) {}
```

### 3. 状态管理

```tsx
// ❌ 不好：过多的 useState
const [a, setA] = useState();
const [b, setB] = useState();
const [c, setC] = useState();

// ✅ 好：使用 Store 或 useReducer
const { a, b, c } = usePromptStore();
```

### 4. 性能优化

```tsx
// ✅ 使用 memo 避免不必要的重渲染
export const OptionCard = React.memo(({ option, selected, onSelect }) => {
  return <div onClick={onSelect}>{option.label}</div>;
});

// ✅ 使用 useCallback 缓存函数
const handleSelect = useCallback((value) => {
  submitAnswer(value);
}, [submitAnswer]);
```

---

**文档版本**: 1.0.0  
**最后更新**: 2025-10-30

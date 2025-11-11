# Prompt生成系统接口文档

## 概述

本目录包含Prompt生成系统的核心接口定义，特别是为**多次生成模式**（序列生成）预留的扩展接口。

## 接口架构

```
┌─────────────────────────────────────────────────────────────┐
│                    用户/应用层                                │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              PromptGenerationManager                         │
│  (统一管理单次生成和序列生成)                                  │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
┌──────────────────────┐    ┌──────────────────────────┐
│ SingleGeneration     │    │ SequenceGeneration       │
│ Strategy             │    │ Strategy                 │
│ (单次生成)            │    │ (序列生成)                │
└──────────────────────┘    └──────────────────────────┘
                                        │
                    ┌───────────────────┼───────────────────┐
                    ▼                   ▼                   ▼
        ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
        │ IConsistency     │ │ ISequence        │ │ 其他扩展接口      │
        │ Tracker          │ │ Generator        │ │ (预留)           │
        │ (一致性跟踪)      │ │ (序列生成)        │ │                  │
        └──────────────────┘ └──────────────────┘ └──────────────────┘
                    │                   │
                    ▼                   ▼
        ┌──────────────────────────────────────────┐
        │      后续集成的服务                        │
        │  - ConsistencyValidatorService           │
        │  - GPTOptimizerService                   │
        │  - PromptOptimizerService                │
        └──────────────────────────────────────────┘
```

## 核心接口

### 1. ISequenceGenerator

**文件**: `ISequenceGenerator.ts`

**用途**: 定义序列生成的标准接口

**核心方法**:
- `initialize(options)` - 初始化序列生成器
- `generateSegment(input)` - 生成单个片段
- `generateSequence(inputs)` - 批量生成整个序列
- `regenerateSegment(segmentId, components)` - 重新生成特定片段
- `insertSegment(afterSegmentId, input)` - 插入新片段
- `validateSequenceConsistency(projectId)` - 验证序列一致性 ⚠️ 预留
- `optimizeSequenceConsistency(projectId)` - 优化序列一致性 ⚠️ 预留

**状态**: ✅ 已实现基础功能，⚠️ 部分方法预留待集成

### 2. IConsistencyTracker

**文件**: `IConsistencyTracker.ts`

**用途**: 跟踪和管理片段间的一致性

**核心方法**:
- `initialize(projectId)` - 初始化跟踪器
- `recordSegmentState(segmentId, state)` - 记录片段状态
- `getPreviousState(currentSegmentId)` - 获取前一片段状态
- `extractConsistencyAnchors(state)` - 提取一致性锚点
- `validateConsistency(current, previous)` - 验证一致性
- `getAllAnchors(projectId)` - 获取所有锚点
- `updateAnchor(anchor)` - 更新锚点

**当前实现**: `ConsistencyTrackerPlaceholder` - 占位实现

**状态**: ⚠️ 占位实现，待与 `ConsistencyValidatorService` 集成

## 数据结构

### SegmentState

片段状态，包含：
- `characterState` - 角色状态（位置、姿势、表情、服装）
- `sceneState` - 场景状态（位置、时间、光线、天气）
- `cameraState` - 镜头状态（类型、角度、位置、运动）
- `actionState` - 动作状态（当前动作、进度）

### ConsistencyAnchor

一致性锚点，用于确保关键特征保持一致：
- `type` - 类型（character/scene/style/lighting）
- `key` - 键名
- `value` - 值
- `priority` - 优先级（1-10）
- `mustPreserve` - 是否必须保持

### SequenceSegmentOutput

序列片段输出：
- `prompt` - 生成的prompt
- `negativePrompt` - 负面prompt
- `metadata` - 元数据（质量分数、一致性分数等）
- `state` - 片段状态
- `consistencyInfo` - 一致性信息（可选）
- `transitionInfo` - 过渡信息

## 使用示例

### 单次生成模式

```typescript
import { PromptGenerationManager, GenerationMode } from './prompt';

const manager = new PromptGenerationManager();

const result = manager.generate({
  mode: GenerationMode.SINGLE,
  components: {
    character: { /* ... */ },
    scene: { /* ... */ },
    camera: { /* ... */ }
  }
});

console.log(result.prompt);
```

### 序列生成模式

```typescript
import { PromptGenerationManager, GenerationMode } from './prompt';

const manager = new PromptGenerationManager();

// 初始化序列
const sequenceStrategy = new SequenceGenerationStrategy();
await sequenceStrategy.initialize({
  projectId: 'project_001',
  totalSegments: 3,
  enableConsistencyTracking: true
});

// 生成序列
const results = await manager.batchGenerate([
  {
    mode: GenerationMode.SEQUENCE,
    components: { /* 第1段 */ },
    context: { currentSegment: { id: 'seg_001', index: 0 } }
  },
  {
    mode: GenerationMode.SEQUENCE,
    components: { /* 第2段 */ },
    context: { currentSegment: { id: 'seg_002', index: 1 } }
  },
  {
    mode: GenerationMode.SEQUENCE,
    components: { /* 第3段 */ },
    context: { currentSegment: { id: 'seg_003', index: 2 } }
  }
]);

// 查看一致性分数
results.forEach(r => {
  console.log(`Segment ${r.segmentId}: Consistency Score = ${r.metadata.consistencyScore}`);
});
```

## 扩展计划

### 阶段1: 当前状态 ✅

- [x] 定义核心接口
- [x] 实现基础的序列生成
- [x] 实现占位的一致性跟踪器
- [x] 支持状态记录和传递

### 阶段2: 一致性系统集成 🔄

- [ ] 集成 `ConsistencyValidatorService`
- [ ] 实现完整的一致性验证逻辑
- [ ] 实现一致性问题检测和报告
- [ ] 添加自动修复建议

### 阶段3: GPT优化集成 📋

- [ ] 集成 `GPTOptimizerService`
- [ ] 实现智能prompt优化
- [ ] 实现一致性自动优化
- [ ] 添加批量优化功能

### 阶段4: 高级特性 📋

- [ ] 实现片段插入和删除
- [ ] 实现智能过渡生成
- [ ] 添加自定义一致性规则
- [ ] 实现A/B测试支持

## 接口设计原则

1. **开放封闭原则**: 接口对扩展开放，对修改封闭
2. **依赖倒置**: 依赖抽象接口而非具体实现
3. **单一职责**: 每个接口只负责一个明确的功能
4. **接口隔离**: 客户端不应依赖它不需要的接口
5. **预留扩展**: 为未来功能预留接口方法

## 注意事项

⚠️ **重要提示**:

1. 当前 `IConsistencyTracker` 使用的是占位实现 `ConsistencyTrackerPlaceholder`
2. 一致性验证和优化方法目前返回占位数据
3. 在集成真实的一致性系统前，这些方法会输出日志提示
4. 接口设计已经完成，可以安全地使用基础功能
5. 后续集成不会破坏现有的API

## 贡献指南

如果要扩展接口或实现新功能：

1. 先在接口文件中定义方法签名
2. 在实现类中添加占位实现（如果需要）
3. 更新本README文档
4. 添加使用示例
5. 标注实现状态（✅ 已完成 / ⚠️ 占位 / 📋 计划中）

## 相关文档

- [PromptBuilder API](../PromptBuilder.ts)
- [GenerationMode](../GenerationMode.ts)
- [SingleGenerationStrategy](../SingleGenerationStrategy.ts)
- [SequenceGenerationStrategy](../SequenceGenerationStrategy.ts)

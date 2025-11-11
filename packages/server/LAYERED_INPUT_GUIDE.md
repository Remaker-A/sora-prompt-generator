# 分层填空式输入流程设计

## 设计理念

采用"从大到小、从粗到细"的分层选择方式，让用户逐步细化prompt内容：

```
第一层：选择主维度 (What to set)
    ↓
第二层：选择子类别 (Which aspects)
    ↓
第三层：填写具体元素 (Detailed values)
```

## 三层结构

### 第一层：主维度选择

用户首先选择要设置的内容维度（可多选）：

- **👤 角色设定** - 设置角色的外貌、性格、服装等特征
- **🌍 场景环境** - 设置场景位置、氛围、光线等环境要素
- **🎥 镜头语言** - 设置镜头类型、角度、运动等拍摄参数
- **🎨 风格情绪** - 设置艺术风格、色调、情绪氛围等
- **🎬 动作表演** - 设置角色动作、表情、互动等表演细节

### 第二层：子类别选择

在每个选定的主维度内，选择要填写的子类别：

#### 角色设定的子类别
- **外貌特征** - 年龄、脸型、眼睛、发型、体型等
- **性格特征** - 性格类型、气质、特点等
- **服装配饰** - 服装类型、颜色、配饰等
- **表情神态** - 面部表情、眼神、姿态等

#### 场景环境的子类别
- **场景位置** - 室内/室外、具体地点等
- **环境氛围** - 时间、天气、季节等
- **光线效果** - 光源类型、光线强度、阴影等
- **场景细节** - 背景元素、道具、装饰等

#### 镜头语言的子类别
- **镜头类型** - 特写、中景、全景、远景等
- **拍摄角度** - 平视、仰视、俯视等
- **镜头运动** - 静止、推拉、摇移等
- **焦点设置** - 景深、焦点对象等

#### 风格情绪的子类别
- **艺术风格** - 动漫、写实、特定艺术家风格等
- **情绪氛围** - 欢快、忧郁、紧张、浪漫等
- **色调** - 暖色调、冷色调、高饱和度等
- **画质要求** - 高质量、电影级、细节程度等

### 第三层：具体元素填写

在每个子类别下，填写具体的元素值，每个选项都有：
- **值** - 实际的选项值
- **标签** - 用户友好的显示名称
- **描述** - 详细说明，帮助用户理解

## 使用流程示例

### 示例 1：创建一个校园场景

```
第一层：选择主维度
→ 用户选择：[角色设定, 场景环境, 镜头语言]

第二层：角色设定 - 选择子类别
→ 用户选择：[外貌特征, 服装配饰]

第三层：外貌特征 - 填写具体元素
→ 年龄段：青少年 (13-17岁)
→ 发色：黑色
→ 发型：马尾
→ 眼睛颜色：棕色

第三层：服装配饰 - 填写具体元素
→ 服装类型：校服
→ 服装主色调：蓝色系

第二层：场景环境 - 选择子类别
→ 用户选择：[场景位置, 环境氛围]

第三层：场景位置 - 填写具体元素
→ 场景类型：室外场景
→ 具体位置：学校天台

第三层：环境氛围 - 填写具体元素
→ 时间段：傍晚
→ 天气状况：晴朗

第二层：镜头语言 - 选择子类别
→ 用户选择：[镜头类型]

第三层：镜头类型 - 填写具体元素
→ 镜头景别：中景 (Medium Shot)

完成！
```

### 示例 2：快速创建（最小化流程）

```
第一层：选择主维度
→ 用户选择：[角色设定, 场景环境]

第二层：角色设定
→ 用户选择：[外貌特征]
→ 填写：年龄=青少年, 发色=棕色, 发型=长发

第二层：场景环境
→ 用户选择：[场景位置]
→ 填写：类型=室内, 位置=教室

完成！（其他使用默认值）
```

## 优势

1. **渐进式引导** - 从宏观到微观，逐步细化
2. **灵活可选** - 用户可以只填写关心的维度
3. **清晰结构** - 三层结构让选择过程有条理
4. **减少认知负担** - 每次只需关注当前层级的选择
5. **可回退** - 支持返回上一步修改
6. **智能默认** - 非必填项有合理的默认值

## API 使用示例

```typescript
import { LayeredGuidedInputManager } from './LayeredGuidedInputManager';

const manager = new LayeredGuidedInputManager();

// 1. 开始会话
const session = manager.startSession('一个女孩在教室里');

// 2. 获取第一步（选择主维度）
const step1 = manager.getCurrentStep(session.sessionId);
console.log(step1.question); // "请选择要设置的内容维度（可多选）"
console.log(step1.options);  // [角色设定, 场景环境, 镜头语言, ...]

// 3. 提交答案：选择角色和场景
const result1 = manager.submitAnswer(session.sessionId, ['character', 'scene']);

// 4. 获取第二步（角色的子类别）
const step2 = result1.nextStep;
console.log(step2.question); // "角色设定 - 请选择要填写的子类别（可多选）"

// 5. 继续填写...
const result2 = manager.submitAnswer(session.sessionId, ['appearance', 'clothing']);

// 6. 查看进度
const progress = manager.getProgress(session.sessionId);
console.log(progress); 
// {
//   currentLayer: 3,
//   currentStep: 5,
//   totalSteps: 12,
//   percentage: 42,
//   selectedDimensions: ['character', 'scene']
// }

// 7. 完成后获取最终答案
if (result.completed) {
  const answers = manager.getFinalAnswers(session.sessionId);
  console.log(answers);
  // {
  //   'character.appearance.age': 'teen',
  //   'character.appearance.hairColor': 'black',
  //   'scene.location.specificLocation': 'classroom',
  //   ...
  // }
}
```

## 前端集成建议

### UI 布局

```
┌─────────────────────────────────────┐
│  进度指示器                          │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  第 2 层 / 共 3 层  (42% 完成)       │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  当前维度：👤 角色设定               │
│                                      │
│  请选择要填写的子类别（可多选）      │
│                                      │
│  ☐ 外貌特征                          │
│     年龄、脸型、眼睛、发型、体型等   │
│                                      │
│  ☐ 性格特征                          │
│     性格类型、气质、特点等           │
│                                      │
│  ☐ 服装配饰                          │
│     服装类型、颜色、配饰等           │
│                                      │
│  ☐ 表情神态                          │
│     面部表情、眼神、姿态等           │
│                                      │
│  [← 上一步]  [跳过]  [下一步 →]     │
└─────────────────────────────────────┘
```

### 视觉反馈

- 使用图标区分不同维度
- 显示当前层级和进度
- 高亮已选择的选项
- 提供选项描述的悬浮提示
- 支持键盘快捷键导航

## 与现有系统集成

分层填空管理器可以与现有的 `PromptBuilder` 无缝集成：

```typescript
// 获取填空完成的答案
const answers = manager.getFinalAnswers(sessionId);

// 转换为 PromptBuilder 可用的格式
const promptData = {
  character: {
    age: answers['character.appearance.age'],
    hair: {
      color: answers['character.appearance.hairColor'],
      style: answers['character.appearance.hairStyle']
    },
    clothing: answers['character.clothing.clothingType']
  },
  scene: {
    location: answers['scene.location.specificLocation'],
    timeOfDay: answers['scene.atmosphere.timeOfDay']
  },
  camera: {
    shotType: answers['camera.shotType.shotType']
  }
};

// 使用 PromptBuilder 生成最终 prompt
const builder = new PromptBuilder();
const finalPrompt = builder.build(promptData);
```

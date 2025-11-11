# Prompt智能构建系统

这是一个基于6大维度的智能Prompt构建系统，用于生成高质量的视频生成提示词。

## 核心组件

### 1. ElementLibrary（元素库）
包含6大维度的预定义元素：
- **角色维度**：面部特征、发型、体型、服装
- **场景环境维度**：空间构成、环境氛围、色彩调色板
- **镜头语言维度**：镜头类型、角度、运动
- **风格与情绪维度**：艺术风格、情绪氛围
- **动作与表演维度**：角色动作、微表情
- **时间与连续性维度**：时间线、状态变化

### 2. TemplateSystem（模板系统）
提供预定义的提示词模板：
- `characterIntroduction` - 角色介绍模板
- `sceneEstablishment` - 场景建立模板
- `actionSequence` - 动作序列模板
- `cameraMovement` - 镜头运动模板
- `emotionalAtmosphere` - 情绪氛围模板
- `completeScene` - 完整场景模板（综合）

### 3. PromptBuilder（构建器）
核心构建器，提供流式API：

```typescript
import { createPromptBuilder } from './prompt';

const builder = createPromptBuilder();

// 设置角色
builder.setCharacter({
  face: {
    age: 'youngAdult',
    eyeColor: 'blue'
  },
  hair: {
    color: 'black',
    style: 'long'
  }
});

// 设置场景
builder.setScene('classroom', {
  timeOfDay: 'morning',
  weather: { condition: 'clear' },
  lighting: { primary: 'natural' }
});

// 设置镜头
builder.setCamera({
  shotType: { name: 'medium shot', description: '' },
  angle: { vertical: 'eye level', horizontal: 'center' }
});

// 设置风格
builder.setStyle({
  artStyle: {
    primary: 'anime style',
    reference: 'Studio Ghibli',
    specifics: ['highly detailed'],
    quality: ['high quality', '4K']
  }
});

// 构建提示词
const prompt = builder.build({
  useNaturalLanguage: false,
  includeQualityTags: true,
  includeTechnicalSpecs: false,
  separator: ', '
});

console.log(prompt);
```

## 使用示例

### 基础用法

```typescript
import { PromptBuilder } from './prompt/PromptBuilder';

const builder = new PromptBuilder();

builder
  .setCharacter({ /* ... */ })
  .setScene('classroom')
  .setCamera({ /* ... */ })
  .setStyle({ /* ... */ })
  .addCustomElement('cinematic lighting');

const prompt = builder.build();
```

### 使用模板

```typescript
const prompt = builder.build({
  template: 'completeScene',
  includeQualityTags: true
});
```

### 获取模板建议

```typescript
import { TemplateSystem } from './prompt/TemplateSystem';

const suggestions = TemplateSystem.suggestTemplates({
  hasCharacter: true,
  hasScene: true,
  hasAction: false,
  hasCamera: true
});

console.log(suggestions); // 返回推荐的模板列表
```

## 集成到服务

`PromptGeneratorService` 已经集成了智能构建系统：

```typescript
// 在 PromptGeneratorService 中
const builder = new PromptBuilder();

// 从数据库模型转换为构建器格式
builder.setCharacter(this.convertToCharacterAppearance(character));
builder.setScene(sceneType, this.convertToSceneAtmosphere(scene));
builder.setCamera(this.convertToCameraSpecification(input));
builder.setStyle(this.convertToStyleAndMood(stylePrefs, scene));

// 生成最终prompt
const prompt = builder.build({
  useNaturalLanguage: false,
  includeQualityTags: true,
  includeTechnicalSpecs: false
});
```

## 优势

1. **结构化**：基于6大维度的系统化方法
2. **可扩展**：易于添加新的元素和模板
3. **类型安全**：完整的TypeScript类型定义
4. **灵活性**：支持自定义元素和模板
5. **一致性**：确保生成的prompt格式统一
6. **可维护**：清晰的模块划分和职责分离

## 未来扩展

- [ ] 添加更多预定义模板
- [ ] 支持多语言prompt生成
- [ ] 添加prompt验证和优化建议
- [ ] 集成GPT优化器进行智能增强
- [ ] 支持prompt版本管理和A/B测试

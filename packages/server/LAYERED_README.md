# 分层填空式 Prompt 生成系统

> 一个渐进式、结构化的 Prompt 构建方案，让用户从大维度到小元素逐步细化选择

## 🌟 特点

- **三层渐进式结构** - 从"选择维度"到"选择类别"再到"填写元素"
- **灵活可控** - 用户决定填写深度，可快速完成或详细设置
- **实时反馈** - 显示当前层级、进度和已选内容
- **支持回退** - 可以返回上一步修改选择
- **完全集成** - 与现有系统无缝协作，向后兼容

## 📁 文件结构

```
packages/server/
├── src/
│   ├── prompt/
│   │   ├── LayeredGuidedInputManager.ts    ⭐ 核心管理器
│   │   ├── InputMode.ts                     更新：添加分层模式
│   │   └── InteractiveFlowManager.ts        更新：集成分层管理器
│   └── routes/
│       └── prompts.ts                       更新：添加交互式 API
│
├── 📖 文档
│   ├── LAYERED_INPUT_GUIDE.md              详细使用指南
│   ├── LAYERED_API_GUIDE.md                REST API 文档
│   ├── LAYERED_FLOW_DIAGRAM.md             流程可视化
│   ├── LAYERED_UI_DESIGN.md                UI 设计建议
│   ├── INTEGRATION_SUMMARY.md              集成摘要
│   ├── QUICK_START.md                      快速开始
│   └── LAYERED_README.md                   本文档
│
└── 🧪 测试
    ├── demo-layered-input.js               基础演示
    └── test-layered-integration.js         集成测试
```

## 🚀 快速开始

### 1. 运行演示

```bash
# 基础演示
node packages/server/demo-layered-input.js

# 完整集成测试
node packages/server/test-layered-integration.js
```

### 2. 使用代码

```javascript
const { InteractiveFlowManager } = require('./src/prompt/InteractiveFlowManager');

const manager = new InteractiveFlowManager();

// 开始流程
const session = manager.startFlow('一个女孩在学校天台看夕阳');

// 选择分层模式
manager.selectInputMode(session.sessionId, 'layered_guided');

// 第一层：选择主维度
manager.submitGuidedAnswer(session.sessionId, ['character', 'scene']);

// 继续填写...
```

### 3. 使用 API

```bash
# 开始流程
POST /api/v1/prompts/interactive/start
{
  "userInput": "一个女孩在学校天台看夕阳"
}

# 选择分层模式
POST /api/v1/prompts/interactive/select-input-mode
{
  "sessionId": "...",
  "inputMode": "layered_guided"
}

# 提交答案
POST /api/v1/prompts/interactive/submit-answer
{
  "sessionId": "...",
  "answer": ["character", "scene"]
}
```

## 📖 核心概念

### 三层结构

```
第一层：选择主维度 (What to set)
  👤 角色设定 | 🌍 场景环境 | 🎥 镜头语言 | 🎨 风格情绪 | 🎬 动作表演
         ↓
第二层：选择子类别 (Which aspects)
  角色 → 外貌特征 | 性格特征 | 服装配饰 | 表情神态
  场景 → 场景位置 | 环境氛围 | 光线效果 | 场景细节
         ↓
第三层：填写具体元素 (Detailed values)
  外貌 → 年龄段 | 发色 | 发型 | 眼睛颜色...
  位置 → 场景类型 | 具体位置...
```

### 输入模式

| 模式 | 说明 | 推荐度 |
|------|------|--------|
| `layered_guided` | 分层填空式 - 三层渐进选择 | ⭐⭐⭐⭐⭐ |
| `guided` | 平铺填空式 - 传统逐步填写 | ⭐⭐⭐ |
| `auto` | 自动生成 - 系统自动补全 | ⭐⭐⭐⭐ |

## 🔌 API 端点

基础路径: `/api/v1/prompts/interactive`

| 端点 | 方法 | 功能 |
|------|------|------|
| `/start` | POST | 开始交互流程 |
| `/select-input-mode` | POST | 选择输入模式 |
| `/submit-answer` | POST | 提交答案 |
| `/go-back` | POST | 返回上一步 ⭐ |
| `/progress/:sessionId` | GET | 获取进度 ⭐ |
| `/select-generation-mode` | POST | 选择生成模式 |
| `/generate` | POST | 生成最终 prompt |
| `/status/:sessionId` | GET | 获取会话状态 |
| `/session/:sessionId` | DELETE | 取消会话 |
| `/active-sessions` | GET | 获取活跃会话 |

⭐ = 分层模式独有功能

## 💡 使用场景

### 场景 1: 快速创建

```
选择 2 个维度 → 填写 5-8 个元素 → 完成
耗时: 约 2-3 分钟
```

### 场景 2: 详细创建

```
选择 4-5 个维度 → 填写 20-30 个元素 → 完成
耗时: 约 5-10 分钟
```

### 场景 3: 自动生成

```
输入描述 → 选择自动模式 → 确认 → 完成
耗时: 约 30 秒
```

## 🎨 前端集成

### React 示例

```tsx
import { useState } from 'react';

function LayeredPromptBuilder() {
  const [sessionId, setSessionId] = useState('');
  const [currentStep, setCurrentStep] = useState(null);

  const startFlow = async (input: string) => {
    const res = await fetch('/api/v1/prompts/interactive/start', {
      method: 'POST',
      body: JSON.stringify({ userInput: input })
    });
    const data = await res.json();
    setSessionId(data.data.sessionId);
  };

  const submitAnswer = async (answer: any) => {
    const res = await fetch('/api/v1/prompts/interactive/submit-answer', {
      method: 'POST',
      body: JSON.stringify({ sessionId, answer })
    });
    const data = await res.json();
    setCurrentStep(data.data.nextStep);
  };

  return (
    <div>
      {/* 渲染当前步骤 */}
      {currentStep && (
        <div>
          <h3>{currentStep.question}</h3>
          {currentStep.options.map(opt => (
            <button onClick={() => submitAnswer(opt.value)}>
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
```

## 📚 文档导航

### 新手入门
- 👉 **[QUICK_START.md](QUICK_START.md)** - 5 分钟快速上手

### 详细文档
- **[LAYERED_INPUT_GUIDE.md](LAYERED_INPUT_GUIDE.md)** - 完整使用指南和 API 说明
- **[LAYERED_API_GUIDE.md](LAYERED_API_GUIDE.md)** - REST API 详细文档
- **[LAYERED_FLOW_DIAGRAM.md](LAYERED_FLOW_DIAGRAM.md)** - 流程可视化和示例
- **[LAYERED_UI_DESIGN.md](LAYERED_UI_DESIGN.md)** - 前端 UI 设计建议

### 开发文档
- **[INTEGRATION_SUMMARY.md](INTEGRATION_SUMMARY.md)** - 集成工作摘要
- **[LAYERED_SYSTEM_COMPLETE.md](../LAYERED_SYSTEM_COMPLETE.md)** - 完成报告

## 🧪 测试

```bash
# 运行基础演示
node demo-layered-input.js

# 运行集成测试
node test-layered-integration.js

# 启动 API 服务器
npm run dev
```

## 🔧 配置

### 自定义元素

修改 `LayeredGuidedInputManager.ts` 中的 `generateLayer3Steps()` 方法：

```typescript
private generateLayer3Steps(dimension: DimensionLayer, subDimension: string): LayeredStep[] {
  const steps: LayeredStep[] = [];
  
  // 添加自定义元素
  if (dimension === DimensionLayer.CHARACTER && subDimension === 'appearance') {
    steps.push({
      layer: 3,
      dimension,
      subDimension,
      field: 'customField',
      question: '自定义问题',
      options: [
        { value: 'option1', label: '选项1', description: '描述1' },
        { value: 'option2', label: '选项2', description: '描述2' }
      ],
      required: true
    });
  }
  
  return steps;
}
```

## 🤝 贡献

欢迎贡献！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 许可证

本项目采用 MIT 许可证

## 📞 支持

- 📖 查看文档: [LAYERED_INPUT_GUIDE.md](LAYERED_INPUT_GUIDE.md)
- 🐛 报告问题: GitHub Issues
- 💬 讨论: GitHub Discussions

## 🎉 致谢

感谢所有为这个项目做出贡献的开发者！

---

**版本**: 1.0.0  
**最后更新**: 2025-10-30  
**状态**: ✅ 生产就绪

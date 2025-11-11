# 分层填空式系统 - 快速开始

## 🚀 5 分钟快速上手

### 1. 运行演示

```bash
# 进入服务器目录
cd packages/server

# 运行分层填空演示
node demo-layered-input.js

# 运行完整集成测试
node test-layered-integration.js
```

### 2. 启动 API 服务

```bash
# 安装依赖
npm install

# 启动服务器
npm run dev

# 服务器将运行在 http://localhost:3001
```

### 3. 测试 API

使用 Postman、curl 或任何 HTTP 客户端：

```bash
# 1. 开始流程
curl -X POST http://localhost:3001/api/v1/prompts/interactive/start \
  -H "Content-Type: application/json" \
  -d '{"userInput": "一个女孩在学校天台看夕阳"}'

# 保存返回的 sessionId

# 2. 选择分层模式
curl -X POST http://localhost:3001/api/v1/prompts/interactive/select-input-mode \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "YOUR_SESSION_ID", "inputMode": "layered_guided"}'

# 3. 提交第一层答案
curl -X POST http://localhost:3001/api/v1/prompts/interactive/submit-answer \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "YOUR_SESSION_ID", "answer": ["character", "scene"]}'

# ... 继续填写
```

## 📖 核心概念

### 三层结构

```
第一层：选择主维度 (What to set)
  - 角色设定、场景环境、镜头语言、风格情绪、动作表演

第二层：选择子类别 (Which aspects)
  - 每个维度下的具体方面

第三层：填写具体元素 (Detailed values)
  - 每个方面的具体值
```

### 输入模式

1. **分层填空式** (`layered_guided`) - 推荐
   - 三层渐进式选择
   - 清晰的层级结构
   - 支持回退

2. **平铺填空式** (`guided`)
   - 传统的逐步填写
   - 线性流程

3. **自动生成** (`auto`)
   - 系统自动补全
   - 快速生成

## 💻 代码示例

### Node.js

```javascript
const { InteractiveFlowManager } = require('./src/prompt/InteractiveFlowManager');

const manager = new InteractiveFlowManager();

// 开始流程
const session = manager.startFlow('一个女孩在学校天台看夕阳');
console.log('Session ID:', session.sessionId);

// 选择分层模式
const modeResult = manager.selectInputMode(session.sessionId, 'layered_guided');
console.log('First step:', modeResult.guidedStep.question);

// 提交答案
const answerResult = manager.submitGuidedAnswer(
  session.sessionId,
  ['character', 'scene', 'camera', 'style']
);

// 继续填写...
```

### JavaScript (前端)

```javascript
// 开始流程
const startResponse = await fetch('/api/v1/prompts/interactive/start', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ userInput: '一个女孩在学校天台看夕阳' })
});

const { sessionId } = (await startResponse.json()).data;

// 选择分层模式
await fetch('/api/v1/prompts/interactive/select-input-mode', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ sessionId, inputMode: 'layered_guided' })
});

// 提交答案
await fetch('/api/v1/prompts/interactive/submit-answer', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    sessionId,
    answer: ['character', 'scene', 'camera', 'style']
  })
});
```

### React 组件示例

```tsx
import { useState, useEffect } from 'react';

function LayeredPromptBuilder() {
  const [sessionId, setSessionId] = useState('');
  const [currentStep, setCurrentStep] = useState(null);
  const [progress, setProgress] = useState(null);

  // 开始流程
  const startFlow = async (userInput: string) => {
    const res = await fetch('/api/v1/prompts/interactive/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userInput })
    });
    const data = await res.json();
    setSessionId(data.data.sessionId);
  };

  // 选择模式
  const selectMode = async (mode: string) => {
    const res = await fetch('/api/v1/prompts/interactive/select-input-mode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, inputMode: mode })
    });
    const data = await res.json();
    setCurrentStep(data.data.guidedStep);
  };

  // 提交答案
  const submitAnswer = async (answer: any) => {
    const res = await fetch('/api/v1/prompts/interactive/submit-answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, answer })
    });
    const data = await res.json();
    
    if (data.data.completed) {
      // 进入生成模式选择
      selectGenerationMode();
    } else {
      setCurrentStep(data.data.nextStep);
    }
  };

  // 获取进度
  const fetchProgress = async () => {
    const res = await fetch(`/api/v1/prompts/interactive/progress/${sessionId}`);
    const data = await res.json();
    setProgress(data.data);
  };

  return (
    <div className="layered-prompt-builder">
      {/* 进度指示器 */}
      {progress && (
        <div className="progress">
          <div className="progress-bar" style={{ width: `${progress.percentage}%` }} />
          <span>第 {progress.currentLayer} 层 - {progress.percentage}% 完成</span>
        </div>
      )}

      {/* 当前步骤 */}
      {currentStep && (
        <div className="current-step">
          <h3>{currentStep.question}</h3>
          {currentStep.hint && <p className="hint">{currentStep.hint}</p>}
          
          <div className="options">
            {currentStep.options.map(opt => (
              <button
                key={opt.value}
                onClick={() => submitAnswer(opt.value)}
                className="option-button"
              >
                <span className="label">{opt.label}</span>
                <span className="description">{opt.description}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 导航按钮 */}
      <div className="navigation">
        <button onClick={goBack}>← 上一步</button>
        <button onClick={skip}>跳过</button>
        <button onClick={() => submitAnswer(selectedAnswer)}>下一步 →</button>
      </div>
    </div>
  );
}
```

## 📚 完整文档

- **使用指南**: `LAYERED_INPUT_GUIDE.md`
- **流程图**: `LAYERED_FLOW_DIAGRAM.md`
- **UI 设计**: `LAYERED_UI_DESIGN.md`
- **API 文档**: `LAYERED_API_GUIDE.md`
- **集成摘要**: `INTEGRATION_SUMMARY.md`

## 🎯 典型使用场景

### 场景 1: 快速创建（最小化）

```
用户输入 → 选择分层模式 → 选择 2 个维度 → 填写 5-8 个元素 → 完成
总耗时: 约 2-3 分钟
```

### 场景 2: 详细创建（完整）

```
用户输入 → 选择分层模式 → 选择 4-5 个维度 → 填写 20-30 个元素 → 完成
总耗时: 约 5-10 分钟
```

### 场景 3: 自动生成（最快）

```
用户输入 → 选择自动模式 → 确认 → 完成
总耗时: 约 30 秒
```

## 🔧 常见问题

### Q: 如何返回上一步？

A: 仅分层模式支持，调用 `/go-back` API 或使用 `goBackStep()` 方法。

### Q: 如何查看当前进度？

A: 调用 `/progress/:sessionId` API 或使用 `getProgress()` 方法。

### Q: 会话会过期吗？

A: 当前会话存储在内存中，服务器重启后会丢失。建议在 30 分钟内完成。

### Q: 可以保存草稿吗？

A: 当前版本不支持，这是待开发的功能。

### Q: 如何自定义元素选项？

A: 修改 `LayeredGuidedInputManager.ts` 中的 `generateLayer3Steps()` 方法。

## 🎨 UI 组件库推荐

- **进度条**: `react-step-progress-bar`
- **选项卡**: `@headlessui/react`
- **动画**: `framer-motion`
- **图标**: `react-icons`

## 📞 获取帮助

- 查看完整文档: `LAYERED_INPUT_GUIDE.md`
- 查看 API 文档: `LAYERED_API_GUIDE.md`
- 运行演示: `node demo-layered-input.js`
- 运行测试: `node test-layered-integration.js`

## 🎉 下一步

1. ✅ 运行演示了解基本流程
2. ✅ 阅读 API 文档了解接口
3. ✅ 查看 UI 设计建议
4. ✅ 开始前端集成
5. ✅ 添加自定义元素

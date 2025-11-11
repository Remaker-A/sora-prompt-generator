# 分层填空式 Prompt 生成 API 指南

## 概述

交互式 Prompt 生成 API 支持三种输入模式：
1. **分层填空式** (`layered_guided`) - 推荐，按照"大维度→子类别→具体元素"的三层结构引导
2. **平铺填空式** (`guided`) - 传统的逐步填写方式
3. **自动生成** (`auto`) - 系统自动补全

## API 端点

基础路径: `/api/v1/prompts/interactive`

### 1. 开始交互流程

**POST** `/start`

开始一个新的交互式 prompt 生成会话。

**请求体:**
```json
{
  "userInput": "一个女孩在学校天台看夕阳"
}
```

**响应:**
```json
{
  "success": true,
  "data": {
    "sessionId": "flow_1234567890_abc123",
    "stage": "input_mode_selection",
    "message": "您的输入: \"一个女孩在学校天台看夕阳\"...",
    "options": [
      {
        "value": "layered_guided",
        "label": "1. 分层填空式生成 (推荐)",
        "description": "按照\"大维度→子类别→具体元素\"的三层结构引导填写，清晰有序"
      },
      {
        "value": "guided",
        "label": "2. 平铺填空式生成",
        "description": "系统引导您逐步填写各维度元素，精确控制每个细节"
      },
      {
        "value": "auto",
        "label": "3. 自动生成",
        "description": "系统自动匹配和补全元素，快速生成完整prompt"
      }
    ]
  }
}
```

### 2. 选择输入模式

**POST** `/select-input-mode`

选择使用哪种输入模式。

**请求体:**
```json
{
  "sessionId": "flow_1234567890_abc123",
  "inputMode": "layered_guided"
}
```

**响应（分层模式）:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "stage": "guided_input",
    "message": "开始分层填空式生成，请按层级填写信息:\n第一层：选择要设置的主维度",
    "guidedStep": {
      "layer": 1,
      "field": "dimensions",
      "question": "请选择要设置的内容维度（可多选）",
      "options": [
        {
          "value": "character",
          "label": "👤 角色设定",
          "description": "设置角色的外貌、性格、服装等特征"
        },
        {
          "value": "scene",
          "label": "🌍 场景环境",
          "description": "设置场景位置、氛围、光线等环境要素"
        },
        {
          "value": "camera",
          "label": "🎥 镜头语言",
          "description": "设置镜头类型、角度、运动等拍摄参数"
        },
        {
          "value": "style",
          "label": "🎨 风格情绪",
          "description": "设置艺术风格、色调、情绪氛围等"
        },
        {
          "value": "action",
          "label": "🎬 动作表演",
          "description": "设置角色动作、表情、互动等表演细节"
        }
      ],
      "required": true,
      "hint": "建议至少选择\"角色设定\"和\"场景环境\"两个维度"
    }
  }
}
```

### 3. 提交答案

**POST** `/submit-answer`

提交当前步骤的答案。

**请求体（第一层 - 多选）:**
```json
{
  "sessionId": "flow_1234567890_abc123",
  "answer": ["character", "scene", "camera", "style"]
}
```

**请求体（第二层 - 多选）:**
```json
{
  "sessionId": "flow_1234567890_abc123",
  "answer": ["appearance", "clothing"]
}
```

**请求体（第三层 - 单选）:**
```json
{
  "sessionId": "flow_1234567890_abc123",
  "answer": "teen"
}
```

**响应（层级变化时）:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "nextStep": {
      "layer": 2,
      "dimension": "character",
      "field": "characterSubDimensions",
      "question": "角色设定 - 请选择要填写的子类别（可多选）",
      "options": [
        {
          "value": "appearance",
          "label": "外貌特征",
          "description": "年龄、脸型、眼睛、发型、体型等"
        },
        {
          "value": "personality",
          "label": "性格特征",
          "description": "性格类型、气质、特点等"
        },
        {
          "value": "clothing",
          "label": "服装配饰",
          "description": "服装类型、颜色、配饰等"
        },
        {
          "value": "expression",
          "label": "表情神态",
          "description": "面部表情、眼神、姿态等"
        }
      ],
      "required": true,
      "hint": "外貌特征是角色的基础，建议优先填写"
    },
    "layerChanged": true,
    "newLayer": 2,
    "message": "✅ 已进入第 2 层：子类别"
  }
}
```

**响应（完成时）:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "completed": true
  }
}
```

### 4. 返回上一步

**POST** `/go-back`

返回到上一个步骤（仅分层模式支持）。

**请求体:**
```json
{
  "sessionId": "flow_1234567890_abc123"
}
```

**响应:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "previousStep": {
      "layer": 2,
      "dimension": "character",
      "field": "characterSubDimensions",
      "question": "角色设定 - 请选择要填写的子类别（可多选）",
      "options": [...]
    }
  }
}
```

### 5. 获取进度

**GET** `/progress/:sessionId`

获取当前填写进度（仅分层模式支持）。

**响应:**
```json
{
  "success": true,
  "data": {
    "currentLayer": 3,
    "currentStep": 8,
    "totalSteps": 15,
    "percentage": 53,
    "selectedDimensions": ["character", "scene", "camera", "style"]
  }
}
```

### 6. 选择生成模式

**POST** `/select-generation-mode`

在填空完成后，选择生成模式。

**请求体:**
```json
{
  "sessionId": "flow_1234567890_abc123",
  "generationMode": "single"
}
```

可选值:
- `single` - 单次生成
- `sequence` - 序列生成

**响应:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "stage": "confirmation",
    "message": "已选择: 单次生成模式\n\n请确认以下信息:",
    "preview": "📋 配置摘要:\n   输入模式: 分层填空式生成\n   生成模式: 单次生成\n   原始输入: \"一个女孩在学校天台看夕阳\"\n\n📊 填写进度: 100%\n   选择的维度: character, scene, camera, style\n\n📝 填写的信息:\n   character.appearance.age: teen\n   character.appearance.hairColor: black\n   ..."
  }
}
```

### 7. 生成最终 Prompt

**POST** `/generate`

确认信息并生成最终的 prompt。

**请求体:**
```json
{
  "sessionId": "flow_1234567890_abc123"
}
```

**响应:**
```json
{
  "success": true,
  "data": {
    "success": true,
    "prompt": "A teenage girl with long black hair, wearing a school uniform, standing on a school rooftop during sunset, medium shot, eye level angle, anime style, peaceful mood, warm color tones, high quality, 4K",
    "negativePrompt": "low quality, blurry, distorted, ugly, bad anatomy, extra limbs",
    "metadata": {
      "generationMode": "single",
      "inputMode": "layered_guided",
      "characterAge": "teen",
      "sceneType": "rooftop",
      "timeOfDay": "evening",
      "artStyle": "anime"
    },
    "message": "✅ Prompt生成完成！"
  }
}
```

### 8. 获取会话状态

**GET** `/status/:sessionId`

获取会话的当前状态。

**响应:**
```json
{
  "success": true,
  "data": {
    "exists": true,
    "stage": "guided_input",
    "progress": "2/5 - 选择生成模式"
  }
}
```

### 9. 取消会话

**DELETE** `/session/:sessionId`

取消并清除会话。

**响应:**
```json
{
  "success": true,
  "message": "Session cancelled"
}
```

### 10. 获取活跃会话

**GET** `/active-sessions`

获取所有活跃的会话列表。

**响应:**
```json
{
  "success": true,
  "data": {
    "count": 2,
    "sessions": [
      {
        "sessionId": "flow_1234567890_abc123",
        "stage": "guided_input",
        "inputMode": "layered_guided",
        "createdAt": "2025-10-30T10:30:00.000Z"
      },
      {
        "sessionId": "flow_0987654321_xyz789",
        "stage": "confirmation",
        "inputMode": "auto",
        "createdAt": "2025-10-30T10:25:00.000Z"
      }
    ]
  }
}
```

## 完整流程示例

### 分层填空式流程

```javascript
// 1. 开始流程
const startRes = await fetch('/api/v1/prompts/interactive/start', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ userInput: '一个女孩在学校天台看夕阳' })
});
const { sessionId } = (await startRes.json()).data;

// 2. 选择分层填空模式
await fetch('/api/v1/prompts/interactive/select-input-mode', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ sessionId, inputMode: 'layered_guided' })
});

// 3. 第一层：选择主维度
await fetch('/api/v1/prompts/interactive/submit-answer', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    sessionId,
    answer: ['character', 'scene', 'camera', 'style']
  })
});

// 4. 第二层：角色的子类别
await fetch('/api/v1/prompts/interactive/submit-answer', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    sessionId,
    answer: ['appearance', 'clothing']
  })
});

// 5. 继续填写其他维度的子类别...

// 6. 第三层：填写具体元素
await fetch('/api/v1/prompts/interactive/submit-answer', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ sessionId, answer: 'teen' })
});

// 7. 继续填写直到完成...

// 8. 选择生成模式
await fetch('/api/v1/prompts/interactive/select-generation-mode', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ sessionId, generationMode: 'single' })
});

// 9. 生成最终 prompt
const finalRes = await fetch('/api/v1/prompts/interactive/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ sessionId })
});
const { prompt, negativePrompt } = (await finalRes.json()).data;

console.log('Generated Prompt:', prompt);
```

## 错误处理

所有 API 端点在出错时返回统一的错误格式：

```json
{
  "success": false,
  "message": "错误描述"
}
```

常见错误码：
- `400` - 请求参数错误
- `404` - 会话不存在
- `500` - 服务器内部错误

## 注意事项

1. **会话管理**: 会话存储在内存中，服务器重启后会丢失
2. **超时**: 建议在 30 分钟内完成填写流程
3. **并发**: 每个会话独立，支持多用户同时使用
4. **答案格式**: 
   - 第一层和第二层通常是多选（数组）
   - 第三层通常是单选（字符串）
5. **返回上一步**: 仅分层模式支持，平铺模式不支持

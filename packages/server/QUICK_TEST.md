# Prompt生成系统 - 快速测试

## ⚡ 一键测试

```bash
cd packages/server

# 交互式测试（推荐）
npm run test:prompt

# 自动生成模式
npm run test:prompt:auto -- --input "一个女孩在花园里"

# 填空式生成模式
npm run test:prompt:guided -- --input "女孩走进花园"
```

## 🎯 两种模式对比

| 模式 | 命令 | 特点 | 适用场景 |
|------|------|------|---------|
| ⚡ 自动生成 | `npm run test:prompt:auto` | 快速、智能补全、即时生成 | 快速原型、测试、简单场景 |
| 🎯 填空式生成 | `npm run test:prompt:guided` | 精确控制、逐步填写、质量更高 | 专业制作、复杂场景、精细控制 |

## 📝 输入示例

```bash
# 简单描述
--input "女孩在花园里"

# 详细描述
--input "一个18岁的女孩，长长的黑发，穿着白色连衣裙，在下午的花园里闻花香"

# 带动作
--input "女孩拿着伞在雨中的街道上走"

# 带情感
--input "男孩在教室里思考，表情专注"
```

## 🔧 完整参数

```bash
npm run test:prompt -- \
  --mode <auto|guided> \
  --input "场景描述"
```

## 📊 输出说明

### 自动生成模式
- ✅ 完整 Prompt 文本
- 📊 置信度分数 (0-100)
- 🔍 检测到的元素
- 🤖 自动补全的维度
- 💡 优化建议

### 填空式生成模式
- ✅ 完整 Prompt 文本
- 📝 逐步填写过程
- 📊 质量分数 (0-100)
- 🎯 精确控制每个细节
- ⭐ 更高的生成质量

## 💡 使用建议

### 自动生成模式
**优点：**
- ⚡ 快速便捷，即时生成
- 🤖 智能补全缺失信息
- 🧪 适合快速测试和原型

**适合：**
- 快速验证想法
- 简单场景生成
- 批量测试
- 初学者使用

### 填空式生成模式
**优点：**
- 🎯 精确控制每个细节
- 📝 逐步引导填写
- ⭐ 生成质量更高
- 🎨 适合专业制作

**适合：**
- 正式项目制作
- 复杂场景描述
- 需要精细控制
- 专业用户使用

## 🚀 快速开始

### 1. 首次使用（推荐交互式）
```bash
npm run test:prompt
```
按提示选择模式和输入描述

### 2. 快速测试自动模式
```bash
npm run test:prompt:auto -- --input "一个女孩在花园里"
```

### 3. 体验填空式模式
```bash
npm run test:prompt:guided -- --input "女孩在教室思考"
```
然后按提示逐步填写各个维度

## 📖 示例对比

### 输入
```
一个女孩拿着伞在街上走
```

### 自动生成模式输出
```
⏳ 正在自动生成...

📄 生成的Prompt:
A young adult with long black hair, brown eyes, wearing casual wear...
[系统自动补全所有缺失维度]

📊 统计信息:
   置信度: 75/100
   检测到: 3 个元素
   自动补全: 5 个维度

💡 建议:
   - 系统自动补全了 5 个缺失维度
   - 建议提供更多细节以获得更精确的结果
```

### 填空式生成模式输出
```
📝 开始填空式生成流程...

步骤 1/11: 请选择角色年龄
   选项: 1. child 2. teen 3. youngAdult...
   [用户选择]

步骤 2/11: 请选择发型
   [用户选择]

...

✅ 填写完成！

📄 生成的Prompt:
A young adult with long black hair, brown eyes, wearing casual dress...
[根据用户选择精确生成]

📊 统计信息:
   填写步骤: 11
   质量分数: 95/100
```

---

**详细文档：** [PROMPT_TEST_GUIDE.md](./PROMPT_TEST_GUIDE.md)

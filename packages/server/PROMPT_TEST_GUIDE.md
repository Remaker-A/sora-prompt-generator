# Prompt生成系统测试指南

## 📋 概述

这个测试脚本提供了一个交互式界面，方便你随时测试 Prompt 生成系统的两种生成模式：
- **单次生成模式**：专注于生成高质量的单个 prompt
- **序列生成模式**：保持角色和场景的一致性，适合连续视频生成

## 🚀 快速开始

### 1. 交互式模式（推荐）

```bash
cd packages/server
npm run test:prompt
```

这将启动交互式界面，引导你完成以下步骤：
1. 选择生成模式（单次/序列）
2. 输入场景描述
3. 查看输入分析
4. 生成并查看结果

### 2. 快速单次生成

```bash
npm run test:prompt:single -- --input "一个女孩在花园里"
```

### 3. 快速序列生成

```bash
npm run test:prompt:sequence -- --input "女孩走进花园" --segments 3
```

## 📖 使用示例

### 示例1：交互式测试单次生成

```bash
npm run test:prompt
```

**交互流程：**
```
🎬 Prompt生成系统 - 交互式测试工具
================================================================================

📋 步骤1: 选择生成模式
================================================================================

请选择生成模式:

  1. 🎯 单次生成模式
     - 专注于单个高质量prompt
     - 适合独立场景、测试、单张图片
     - 快速生成，不考虑连续性

  2. 🔗 序列生成模式
     - 保持角色和场景一致性
     - 适合连续视频、故事叙述
     - 自动跟踪状态和过渡

  0. 退出

请输入选项 (1/2/0): 1

📋 步骤2: 输入场景描述
================================================================================

请输入场景描述（中文或英文）:

示例:
  - 一个女孩拿着伞在街上走
  - 男孩在教室里思考
  - 女孩在花园里闻花香

场景描述: 一个女孩拿着伞在街上走

📋 步骤3: 分析输入
================================================================================

✅ 检测到的元素:
   - 角色
   - 场景
   - 动作
   - 配饰

⚠️ 缺失的维度:
   (无)

🎨 步骤4: 生成Prompt (单次模式)
================================================================================

⏳ 正在生成...

--------------------------------------------------------------------------------
📄 生成的Prompt:

A young woman with long flowing black hair, bright expressive eyes, wearing 
casual elegant clothing. She has a gentle demeanor and graceful movements.

Walking with umbrella on the street during golden hour. The street has urban 
architecture, pedestrian walkways, and natural lighting.

Soft golden hour lighting creates warm, gentle illumination with long shadows. 
Color tone: warm 3200K golden light. Clear sky with soft clouds.

Medium shot (waist up), from eye level, smooth tracking camera following the 
subject. Rule of thirds composition with subject slightly off-center.

Realistic anime style, Makoto Shinkai inspired, with photorealistic lighting 
and detailed rendering. 4K resolution, cinematic color grading, highly detailed.
--------------------------------------------------------------------------------

📊 统计信息:
   模式: SINGLE
   单词数: 125
   字符数: 687
   质量分数: 95/100
   包含维度: character, scene, action, lighting, camera, style

是否继续测试？(y/n): n

👋 感谢使用！
```

### 示例2：快速序列生成

```bash
npm run test:prompt -- --mode sequence --input "女孩在教室思考" --segments 3
```

**输出：**
```
📝 输入: 女孩在教室思考
🎯 模式: 序列生成

🎬 片段 1/3
--------------------------------------------------------------------------------
A young woman with long flowing black hair, bright expressive eyes, wearing 
casual elegant clothing. She has a gentle demeanor and graceful movements.

Thinking in classroom during afternoon. The classroom has wooden desks, 
blackboard, and natural lighting...

📊 统计信息:
   单词数: 132
   质量分数: 93/100
   一致性分数: 98/100 ⭐

🔗 连续性数据:
   角色状态: {"position":"seated","expression":"thoughtful"}...

🎬 片段 2/3
--------------------------------------------------------------------------------
[继续显示第2段...]

🎬 片段 3/3
--------------------------------------------------------------------------------
[继续显示第3段...]

✅ 序列生成完成！
   总片段数: 3
   平均质量: 93/100
   平均一致性: 98/100
```

## 🎯 两种模式对比

### 单次生成模式

**特点：**
- ✅ 专注于单个 prompt 的质量
- ✅ 包含完整的6大维度描述
- ✅ 快速生成，不考虑连续性
- ✅ 独立优化每个元素

**适用场景：**
- 📸 独立场景生成
- 🧪 测试和实验
- 🎞️ 单张图片/短视频
- 🎨 不需要连续性的内容

**示例命令：**
```bash
npm run test:prompt:single -- --input "女孩在花园里"
```

### 序列生成模式

**特点：**
- ✅ 保持角色特征一致性
- ✅ 维护场景连续性
- ✅ 自动跟踪状态和过渡
- ✅ 提供一致性评分
- ✅ 生成过渡提示

**适用场景：**
- 🎬 连续视频生成
- 📖 故事叙述
- 🎭 角色动画
- 🔗 需要保持一致性的多段内容

**示例命令：**
```bash
npm run test:prompt:sequence -- --input "女孩走进花园" --segments 5
```

## 📝 输入示例

### 中文输入
```
一个女孩拿着伞在街上走
男孩在教室里思考
女孩在花园里闻花香
年轻人在咖啡厅看书
```

### 英文输入
```
A girl walking in the garden
Boy thinking in classroom
Woman reading in library
Young man running in park
```

### 详细描述
```
一个18岁的女孩，长长的金色头发，穿着白色校服，在夜晚的教室里思考
A young woman with long black hair, wearing casual dress, walking with umbrella on rainy street
```

## 🔧 命令行参数

### 完整参数列表

```bash
npm run test:prompt -- [选项]
```

**选项：**
- `--mode <single|sequence>` - 生成模式
- `--input <描述>` - 场景描述
- `--segments <数量>` - 序列模式的片段数量（1-10）

### 参数组合示例

```bash
# 单次生成，自定义输入
npm run test:prompt -- --mode single --input "女孩在海边"

# 序列生成，5个片段
npm run test:prompt -- --mode sequence --input "女孩走进森林" --segments 5

# 只指定模式，其他交互式输入
npm run test:prompt -- --mode sequence
```

## 📊 输出说明

### 单次生成输出

```
📄 生成的Prompt:
[完整的 prompt 文本]

📊 统计信息:
   模式: SINGLE
   单词数: 125
   字符数: 687
   质量分数: 95/100
   包含维度: character, scene, action, lighting, camera, style
```

### 序列生成输出

```
🎬 片段 1/3: segment_001

[Prompt 预览...]

📊 统计信息:
   单词数: 132
   质量分数: 93/100
   一致性分数: 98/100 ⭐

🔗 连续性数据:
   角色状态: {...}
   过渡提示: Next segment should continue from...

✅ 序列生成完成！
   总片段数: 3
   平均质量: 93/100
   平均一致性: 98/100
```

## 💡 使用技巧

### 1. 选择合适的模式

**使用单次模式：**
- 生成单张宣传图
- 测试不同风格效果
- 快速原型验证
- 独立的短视频片段

**使用序列模式：**
- 生成连续故事视频
- 角色动画序列
- 需要保持一致性的多段内容
- 长视频分段生成

### 2. 优化输入描述

**基础描述：**
```
女孩在花园里
```

**详细描述（推荐）：**
```
一个18岁的女孩，长长的黑发，穿着白色连衣裙，在下午的花园里闻花香
```

**包含更多细节：**
```
一个年轻女孩，金色长发，蓝色眼睛，穿着校服，在夜晚的教室里思考数学问题，表情专注
```

### 3. 序列生成最佳实践

**片段数量建议：**
- 短视频（10-30秒）：3-5 个片段
- 中等视频（30-60秒）：5-8 个片段
- 长视频（1-3分钟）：8-15 个片段

**保持一致性：**
- 在所有片段中使用相同的角色描述
- 保持场景的连续性
- 注意时间和光线的变化

## 🐛 故障排除

### 问题1：命令找不到

**错误：**
```
'npm' 不是内部或外部命令
```

**解决：**
确保已安装 Node.js 和 npm，并且在正确的目录下运行命令：
```bash
cd packages/server
npm run test:prompt
```

### 问题2：TypeScript 错误

**错误：**
```
Cannot find module 'tsx'
```

**解决：**
安装依赖：
```bash
npm install
```

### 问题3：生成结果为空

**原因：**
输入描述过于简单或系统无法识别

**解决：**
使用更详细的描述，包含角色、场景、动作等元素

## 📚 相关文档

- [Prompt系统指南](./PROMPT_SYSTEM_GUIDE.md)
- [双模式系统说明](./src/prompt/DUAL_MODE_SYSTEM.md)
- [API文档](./API.md)
- [快速开始](./QUICK_START.md)

## 🎉 总结

这个测试脚本提供了一个简单易用的界面来测试 Prompt 生成系统。无论你是想快速测试单个场景，还是生成连续的视频序列，都可以通过简单的命令完成。

**推荐工作流程：**
1. 使用交互模式熟悉系统功能
2. 使用快速命令进行批量测试
3. 根据需求选择合适的生成模式
4. 优化输入描述以获得更好的结果

祝你使用愉快！🚀

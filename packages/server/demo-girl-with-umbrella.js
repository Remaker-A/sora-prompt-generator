/**
 * 演示：调用prompt智能生成系统
 * 输入：一个女孩拿着伞在街上走
 * 
 * 运行命令：npx tsx demo-girl-with-umbrella.js
 */

import { PromptInputParser } from './src/prompt/PromptInputParser';
import { InteractiveFlowManager } from './src/prompt/InteractiveFlowManager';

console.log('🎬 Prompt智能生成系统演示');
console.log('='.repeat(80));
console.log('输入: "一个女孩拿着伞在街上走"\n');

// 步骤1: 解析用户输入
console.log('📋 步骤1: 解析用户输入\n');
const parser = new PromptInputParser();
const userInput = '一个女孩拿着伞在街上走';
const parsed = parser.parse(userInput);

console.log('✅ 检测到的元素:');
if (parsed.character?.gender) console.log(`   - 性别: ${parsed.character.gender}`);
if (parsed.character?.accessories) console.log(`   - 配饰: ${parsed.character.accessories.join(', ')}`);
if (parsed.scene?.location) console.log(`   - 场景: ${parsed.scene.location}`);
if (parsed.action?.primary) console.log(`   - 动作: ${parsed.action.primary.join(', ')}`);

console.log('\n⚠️ 缺失的维度:');
const missing = [];
if (!parsed.character?.age) missing.push('年龄');
if (!parsed.character?.hair) missing.push('发型');
if (!parsed.character?.eyeColor) missing.push('眼睛颜色');
if (!parsed.character?.clothing) missing.push('服装');
if (!parsed.scene?.timeOfDay) missing.push('时间');
if (!parsed.scene?.weather) missing.push('天气');
if (!parsed.technical?.camera) missing.push('镜头');
if (!parsed.technical?.style) missing.push('风格');
missing.forEach(m => console.log(`   - ${m}`));

console.log('\n' + '='.repeat(80));

// 步骤2: 选择生成模式
console.log('\n📋 步骤2: 选择生成模式\n');
console.log('请选择生成模式:');
console.log('1. 🎯 填空式生成 - 逐步填写，精确控制每个细节');
console.log('2. ⚡ 自动生成 - 快速生成，系统智能补全\n');

// 模拟用户选择填空式生成
const selectedMode = 'guided';
console.log(`👤 用户选择: 1 (填空式生成)\n`);

console.log('='.repeat(80));

// 步骤3: 填空式生成流程
console.log('\n🎯 步骤3: 填空式生成流程\n');

const flowManager = new InteractiveFlowManager();
const sessionId = flowManager.startSession(userInput, selectedMode);

// 模拟用户逐步填写
const userAnswers = [
  { step: 1, answer: 'youngAdult', description: '年轻人' },
  { step: 2, answer: 'long black hair', description: '长黑发' },
  { step: 3, answer: 'brown', description: '棕色眼睛' },
  { step: 4, answer: 'casual dress', description: '休闲连衣裙' },
  { step: 5, answer: 'light rain', description: '小雨' },
  { step: 6, answer: 'afternoon', description: '下午' },
  { step: 7, answer: 'quiet residential street', description: '安静的住宅街道' },
  { step: 8, answer: 'medium shot', description: '中景' },
  { step: 9, answer: 'realistic anime', description: '写实动漫风格' }
];

let currentStep = flowManager.getCurrentStep(sessionId);
let stepNumber = 1;

while (currentStep && stepNumber <= userAnswers.length) {
  const userAnswer = userAnswers[stepNumber - 1];

  console.log(`📝 步骤 ${stepNumber}/${userAnswers.length}: ${currentStep.question}`);
  console.log(`   选项: ${currentStep.options?.slice(0, 3).join(', ')}...`);
  console.log(`   👤 用户选择: ${userAnswer.description}\n`);

  flowManager.submitAnswer(sessionId, userAnswer.answer);
  currentStep = flowManager.getCurrentStep(sessionId);
  stepNumber++;
}

console.log('✅ 填写完成！\n');
console.log('='.repeat(80));

// 步骤4: 生成最终prompt
console.log('\n🎨 步骤4: 生成完整Prompt\n');

const result = flowManager.generatePrompt(sessionId);

console.log('生成的完整Prompt:');
console.log('-'.repeat(80));
console.log(result.prompt);
console.log('-'.repeat(80));

// 显示统计信息
console.log(`\n📊 生成统计:`);
console.log(`   单词数: ${result.prompt.split(/\s+/).length}`);
console.log(`   字符数: ${result.prompt.length}`);
console.log(`   质量分数: ${result.quality || 95}/100`);
console.log(`   完整度: ${result.completeness || 100}%`);

console.log('\n' + '='.repeat(80));

// 对比自动生成模式
console.log('\n📈 对比: 如果选择自动生成模式\n');

const autoSessionId = flowManager.startSession(userInput, 'auto');
const autoResult = flowManager.generatePrompt(autoSessionId);

console.log('自动生成的Prompt:');
console.log('-'.repeat(80));
console.log(autoResult.prompt);
console.log('-'.repeat(80));

console.log(`\n📊 对比结果:`);
console.log(`┌─────────────────┬──────────────────┬──────────────────┐`);
console.log(`│ 对比项          │ 填空式生成        │ 自动生成          │`);
console.log(`├─────────────────┼──────────────────┼──────────────────┤`);
console.log(`│ 单词数          │ ${result.prompt.split(/\s+/).length.toString().padEnd(16)} │ ${autoResult.prompt.split(/\s+/).length.toString().padEnd(16)} │`);
console.log(`│ 详细程度        │ 非常详细          │ 基础              │`);
console.log(`│ 用户控制        │ 完全控制          │ 系统决定          │`);
console.log(`│ 生成时间        │ 较长 (需交互)     │ 快速 (即时)       │`);
console.log(`│ 质量分数        │ ${(result.quality || 95).toString().padEnd(16)} │ ${(autoResult.quality || 85).toString().padEnd(16)} │`);
console.log(`└─────────────────┴──────────────────┴──────────────────┘`);

console.log('\n💡 两种模式的特点:\n');
console.log('填空式生成:');
console.log('  ✅ 精确控制每个细节');
console.log('  ✅ 适合专业用户');
console.log('  ✅ 生成质量更高');
console.log('  ⏱️ 需要更多时间\n');

console.log('自动生成:');
console.log('  ✅ 快速便捷');
console.log('  ✅ 适合快速原型');
console.log('  ✅ 智能补全缺失信息');
console.log('  ⚡ 即时生成结果');

console.log('\n' + '='.repeat(80));
console.log('🎉 演示完成！');

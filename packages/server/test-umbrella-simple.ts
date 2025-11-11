/**
 * 简化演示：prompt智能生成系统
 * 输入：一个女孩拿着伞在街上走
 * 
 * 运行命令：npx tsx test-umbrella-simple.ts
 */

import { PromptInputParser } from './src/prompt/PromptInputParser';
import { UnifiedGuidedInputManager } from './src/prompt/UnifiedGuidedInputManager';
import { InputMode } from './src/prompt/InputMode';
import { PromptBuilder } from './src/prompt/PromptBuilder';

console.log('🎬 Prompt智能生成系统演示');
console.log('='.repeat(80));
console.log('输入: "一个女孩拿着伞在街上走"\n');

const userInput = '一个女孩拿着伞在街上走';

// 步骤1: 解析用户输入
console.log('📋 步骤1: 解析用户输入\n');
const parsed = PromptInputParser.parse({ text: userInput });
const report = PromptInputParser.generateReport(parsed);
console.log(report);

console.log('\n' + '='.repeat(80));

// 步骤2: 选择生成模式
console.log('\n📋 步骤2: 选择生成模式\n');
console.log('1. 🎯 分层填空式生成 - 按大维度→子类别→具体元素的三层结构');
console.log('2. 📝 平铺填空式生成 - 传统的逐步填写方式');
console.log('3. ⚡ 自动生成 - 系统自动补全\n');
console.log('👤 用户选择: 1 (分层填空式生成)\n');

console.log('='.repeat(80));

// 步骤3: 分层填空式生成流程
console.log('\n🎯 步骤3: 分层填空式生成流程\n');

const manager = new UnifiedGuidedInputManager();
const session = manager.startSession(userInput, InputMode.LAYERED_GUIDED);

console.log(`会话ID: ${session.sessionId}`);
console.log(`模式: ${session.mode === InputMode.LAYERED_GUIDED ? '分层填空式' : '平铺填空式'}\n`);

// 模拟用户填写 - 第一层：选择维度
console.log('【第一层：选择主维度】\n');

let currentStep = manager.getCurrentStep(session.sessionId);
if (currentStep) {
  console.log(`问题: ${currentStep.question}`);
  console.log(`选项:`);
  currentStep.options?.forEach((opt, idx) => {
    console.log(`  ${idx + 1}. ${opt}`);
  });
  console.log(`\n👤 用户选择: character (角色)\n`);
  manager.submitAnswer(session.sessionId, 'character');
}

// 第二层：选择子类别
console.log('【第二层：选择子类别】\n');

currentStep = manager.getCurrentStep(session.sessionId);
if (currentStep) {
  console.log(`问题: ${currentStep.question}`);
  console.log(`选项:`);
  currentStep.options?.forEach((opt, idx) => {
    console.log(`  ${idx + 1}. ${opt}`);
  });
  console.log(`\n👤 用户选择: age (年龄)\n`);
  manager.submitAnswer(session.sessionId, 'age');
}

// 第三层：选择具体元素
console.log('【第三层：选择具体元素】\n');

currentStep = manager.getCurrentStep(session.sessionId);
if (currentStep) {
  console.log(`问题: ${currentStep.question}`);
  console.log(`选项:`);
  currentStep.options?.forEach((opt, idx) => {
    console.log(`  ${idx + 1}. ${opt}`);
  });
  console.log(`\n👤 用户选择: youngAdult (年轻人)\n`);
  manager.submitAnswer(session.sessionId, 'youngAdult');
}

// 继续填写其他维度...
console.log('【继续填写其他维度】\n');
console.log('(为简化演示，这里跳过其他步骤的详细展示)\n');

// 模拟快速填写剩余步骤
const quickAnswers = [
  'character', 'hair', 'long black hair',
  'character', 'clothing', 'casual dress',
  'scene', 'location', 'street',
  'scene', 'weather', 'light rain',
  'scene', 'timeOfDay', 'afternoon',
  'technical', 'camera', 'medium shot',
  'technical', 'style', 'realistic anime'
];

for (const answer of quickAnswers) {
  currentStep = manager.getCurrentStep(session.sessionId);
  if (currentStep) {
    manager.submitAnswer(session.sessionId, answer);
  }
}

console.log('✅ 填写完成！\n');
console.log('='.repeat(80));

// 步骤4: 生成最终prompt
console.log('\n🎨 步骤4: 生成完整Prompt\n');

const answers = manager.getFinalAnswers(session.sessionId);
console.log('收集到的答案:');
console.log(JSON.stringify(answers, null, 2));
console.log();

const builder = new PromptBuilder();
const finalPrompt = builder.build(answers || {});

console.log('生成的完整Prompt:');
console.log('-'.repeat(80));
console.log(finalPrompt);
console.log('-'.repeat(80));

// 显示统计信息
console.log(`\n📊 生成统计:`);
console.log(`   单词数: ${finalPrompt.split(/\s+/).length}`);
console.log(`   字符数: ${finalPrompt.length}`);

console.log('\n' + '='.repeat(80));

// 对比平铺模式
console.log('\n📈 对比: 平铺填空式模式\n');

const flatSession = manager.startSession(userInput, InputMode.GUIDED);
console.log(`平铺模式会话ID: ${flatSession.sessionId}`);
console.log(`模式: 平铺填空式\n`);

// 在平铺模式下，直接按顺序填写
const flatUserAnswers = [
  'youngAdult',
  'long black hair',
  'brown',
  'casual dress',
  'light rain',
  'afternoon',
  'street',
  'medium shot',
  'realistic anime'
];

console.log('【平铺模式：逐步填写】\n');
for (let i = 0; i < flatUserAnswers.length; i++) {
  currentStep = manager.getCurrentStep(flatSession.sessionId);
  if (currentStep) {
    console.log(`步骤 ${i + 1}: ${currentStep.question}`);
    console.log(`👤 答案: ${flatUserAnswers[i]}\n`);
    manager.submitAnswer(flatSession.sessionId, flatUserAnswers[i]);
  }
}

const flatAnswers = manager.getFinalAnswers(flatSession.sessionId);
const flatPrompt = builder.build(flatAnswers || {});

console.log('平铺模式生成的Prompt:');
console.log('-'.repeat(80));
console.log(flatPrompt);
console.log('-'.repeat(80));

console.log(`\n📊 对比结果:`);
console.log(`┌─────────────────┬──────────────────┬──────────────────┐`);
console.log(`│ 对比项          │ 分层填空式        │ 平铺填空式        │`);
console.log(`├─────────────────┼──────────────────┼──────────────────┤`);
console.log(`│ 单词数          │ ${finalPrompt.split(/\s+/).length.toString().padEnd(16)} │ ${flatPrompt.split(/\s+/).length.toString().padEnd(16)} │`);
console.log(`│ 填写体验        │ 结构清晰          │ 线性简单          │`);
console.log(`│ 适用场景        │ 复杂prompt        │ 简单prompt        │`);
console.log(`│ 学习曲线        │ 需要理解结构      │ 容易上手          │`);
console.log(`└─────────────────┴──────────────────┴──────────────────┘`);

console.log('\n💡 两种填空模式的特点:\n');
console.log('分层填空式:');
console.log('  ✅ 结构化思维，先选维度再选细节');
console.log('  ✅ 适合复杂场景，不会遗漏');
console.log('  ✅ 可以灵活跳过某些维度');
console.log('  📚 需要理解三层结构\n');

console.log('平铺填空式:');
console.log('  ✅ 线性流程，简单直接');
console.log('  ✅ 适合快速填写');
console.log('  ✅ 容易上手');
console.log('  ⚠️ 步骤较多时可能感觉冗长');

console.log('\n' + '='.repeat(80));
console.log('🎉 演示完成！');

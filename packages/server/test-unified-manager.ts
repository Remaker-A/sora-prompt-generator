/**
 * 统一引导输入管理器测试
 * 测试分层和平铺两种模式的合并功能
 * 
 * 运行命令：npx tsx test-unified-manager.ts
 */

import { UnifiedGuidedInputManager } from './src/prompt/UnifiedGuidedInputManager';
import { InputMode } from './src/prompt/InputMode';

console.log('='.repeat(70));
console.log('统一引导输入管理器测试');
console.log('='.repeat(70));
console.log();

const manager = new UnifiedGuidedInputManager();

// 测试场景 1: 分层模式
console.log('📋 测试场景 1: 分层填空式模式');
console.log('━'.repeat(70));

const layeredSession = manager.startSession('一个女孩在学校天台看夕阳', InputMode.LAYERED_GUIDED);
console.log('✅ 分层会话创建成功');
console.log(`   会话ID: ${layeredSession.sessionId}`);
console.log(`   模式: ${layeredSession.mode}`);
console.log(`   当前层级: ${layeredSession.currentLayer}`);

// 获取第一步
let currentStep = manager.getCurrentStep(layeredSession.sessionId);
if (currentStep) {
  console.log(`\n📝 第一步: ${currentStep.question}`);
  console.log(`   层级: ${currentStep.layer}`);
  console.log(`   选项数量: ${currentStep.options.length}`);
  
  // 提交第一层答案
  const result1 = manager.submitAnswer(layeredSession.sessionId, ['character', 'scene', 'style']);
  console.log(`\n✅ 第一层答案提交: ${result1.success}`);
  console.log(`   层级变化: ${result1.layerChanged}`);
  console.log(`   新层级: ${result1.newLayer}`);
  console.log(`   模式信息: ${JSON.stringify(result1.modeInfo)}`);
}

// 获取进度
let progress = manager.getProgress(layeredSession.sessionId);
if (progress) {
  console.log(`\n📊 分层模式进度:`);
  console.log(`   模式: ${progress.mode}`);
  console.log(`   当前层级: ${progress.currentLayer}/${progress.totalLayers}`);
  console.log(`   步骤: ${progress.currentStep}/${progress.totalSteps}`);
  console.log(`   完成度: ${progress.percentage}%`);
  console.log(`   选择的维度: ${progress.selectedDimensions?.join(', ')}`);
}

console.log('\n' + '━'.repeat(70));
console.log('📋 测试场景 2: 平铺填空式模式');
console.log('━'.repeat(70));

// 测试场景 2: 平铺模式
const flatSession = manager.startSession('一个女孩在学校天台看夕阳', InputMode.GUIDED);
console.log('✅ 平铺会话创建成功');
console.log(`   会话ID: ${flatSession.sessionId}`);
console.log(`   模式: ${flatSession.mode}`);

// 获取第一步
currentStep = manager.getCurrentStep(flatSession.sessionId);
if (currentStep) {
  console.log(`\n📝 第一步: ${currentStep.question}`);
  console.log(`   模式: ${currentStep.mode}`);
  console.log(`   选项数量: ${currentStep.options.length}`);
  
  // 提交几个答案
  let result = manager.submitAnswer(flatSession.sessionId, 'teen');
  console.log(`\n✅ 答案 1 提交: ${result.success}`);
  
  if (result.nextStep) {
    result = manager.submitAnswer(flatSession.sessionId, 'long');
    console.log(`✅ 答案 2 提交: ${result.success}`);
  }
  
  if (result.nextStep) {
    result = manager.submitAnswer(flatSession.sessionId, 'black');
    console.log(`✅ 答案 3 提交: ${result.success}`);
  }
}

// 获取进度
progress = manager.getProgress(flatSession.sessionId);
if (progress) {
  console.log(`\n📊 平铺模式进度:`);
  console.log(`   模式: ${progress.mode}`);
  console.log(`   步骤: ${progress.currentStep}/${progress.totalSteps}`);
  console.log(`   完成度: ${progress.percentage}%`);
  console.log(`   已完成字段: ${progress.completedFields?.join(', ')}`);
}

console.log('\n' + '━'.repeat(70));
console.log('📋 测试场景 3: 模式切换');
console.log('━'.repeat(70));

// 测试场景 3: 模式切换
const switchSession = manager.startSession('测试模式切换', InputMode.LAYERED_GUIDED);
console.log('✅ 创建分层会话用于切换测试');

const switchResult = manager.switchMode(switchSession.sessionId, InputMode.GUIDED);
console.log(`\n✅ 模式切换结果: ${switchResult.success}`);
console.log(`   消息: ${switchResult.message}`);
if (switchResult.newSession) {
  console.log(`   新会话ID: ${switchResult.newSession.sessionId}`);
  console.log(`   新模式: ${switchResult.newSession.mode}`);
}

console.log('\n' + '━'.repeat(70));
console.log('📋 测试场景 4: 会话管理');
console.log('━'.repeat(70));

// 测试场景 4: 会话管理
const activeSessions = manager.getActiveSessions();
console.log(`✅ 活跃会话数量: ${activeSessions.length}`);

activeSessions.forEach((session, index) => {
  console.log(`   会话 ${index + 1}:`);
  console.log(`     ID: ${session.sessionId}`);
  console.log(`     模式: ${session.mode}`);
  console.log(`     创建时间: ${session.createdAt.toLocaleString()}`);
  console.log(`     更新时间: ${session.updatedAt.toLocaleString()}`);
});

// 获取会话摘要
const summary = manager.getSessionSummary(layeredSession.sessionId);
if (summary) {
  console.log(`\n📝 分层会话摘要:`);
  console.log(`   会话ID: ${summary.sessionId}`);
  console.log(`   模式: ${summary.mode}`);
  console.log(`   原始输入: ${summary.originalInput}`);
  console.log(`   选择的维度: ${summary.selectedDimensions?.join(', ')}`);
  console.log(`   当前层级: ${summary.currentLayer}`);
  console.log(`   进度: ${summary.progress}`);
  console.log(`   完成状态: ${summary.completed}`);
  console.log(`   答案数量: ${Object.keys(summary.answers).length}`);
}

console.log('\n' + '━'.repeat(70));
console.log('📋 测试场景 5: 回退功能（仅分层模式）');
console.log('━'.repeat(70));

// 测试场景 5: 回退功能
const backResult = manager.goBack(layeredSession.sessionId);
console.log(`✅ 回退结果: ${backResult.success}`);
if (backResult.success && backResult.previousStep) {
  console.log(`   回退到步骤: ${backResult.previousStep.question}`);
  console.log(`   步骤层级: ${backResult.previousStep.layer}`);
}

// 尝试在平铺模式中回退（应该失败）
const flatBackResult = manager.goBack(flatSession.sessionId);
console.log(`\n✅ 平铺模式回退结果: ${flatBackResult.success}`);
console.log(`   消息: ${flatBackResult.message}`);

console.log('\n' + '━'.repeat(70));
console.log('📋 功能对比总结');
console.log('━'.repeat(70));

console.log('\n🔄 分层模式特性:');
console.log('   ✅ 三层渐进式选择');
console.log('   ✅ 支持多选（第一、二层）');
console.log('   ✅ 支持回退功能');
console.log('   ✅ 层级进度跟踪');
console.log('   ✅ 维度选择记录');

console.log('\n📋 平铺模式特性:');
console.log('   ✅ 线性逐步填写');
console.log('   ✅ 单选模式');
console.log('   ✅ 简单进度跟踪');
console.log('   ✅ 字段完成记录');
console.log('   ❌ 不支持回退');

console.log('\n🎯 统一管理器优势:');
console.log('   ✅ 单一接口支持两种模式');
console.log('   ✅ 统一的会话管理');
console.log('   ✅ 一致的 API 设计');
console.log('   ✅ 模式切换支持');
console.log('   ✅ 向后兼容');

console.log('\n' + '='.repeat(70));
console.log('✨ 统一管理器测试完成！');
console.log('='.repeat(70));
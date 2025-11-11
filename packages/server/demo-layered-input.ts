/**
 * 分层填空式输入流程演示
 * 展示从大维度到小元素的渐进式选择过程
 * 
 * 运行命令：npx tsx demo-layered-input.ts
 */

import { LayeredGuidedInputManager } from './src/prompt/LayeredGuidedInputManager';

// 创建管理器实例
const manager = new LayeredGuidedInputManager();

console.log('='.repeat(60));
console.log('分层填空式 Prompt 构建演示');
console.log('='.repeat(60));
console.log();

// 开始会话
const session = manager.startSession('一个女孩在学校天台看夕阳');

console.log('📝 原始输入:', session.originalInput);
console.log('🆔 会话ID:', session.sessionId);
console.log();

// 模拟用户交互流程
function simulateUserFlow() {
  let stepCount = 0;

  // 第一层：选择主维度
  console.log('━'.repeat(60));
  console.log('第一层：选择主维度');
  console.log('━'.repeat(60));
  
  let currentStep = manager.getCurrentStep(session.sessionId);
  if (currentStep) {
    stepCount++;
    console.log(`\n步骤 ${stepCount}: ${currentStep.question}`);
    console.log('可选项:');
    currentStep.options.forEach((opt, idx) => {
      console.log(`  ${idx + 1}. ${opt.label}`);
      console.log(`     ${opt.description}`);
    });
    
    // 用户选择：角色、场景、镜头、风格
    console.log('\n✅ 用户选择: [角色设定, 场景环境, 镜头语言, 风格情绪]');
    const result1 = manager.submitAnswer(session.sessionId, ['character', 'scene', 'camera', 'style']);
    
    if (result1.layerChanged) {
      console.log(`\n🎯 进入第 ${result1.newLayer} 层`);
    }
  }

  // 第二层：角色设定的子类别
  console.log('\n' + '━'.repeat(60));
  console.log('第二层：角色设定 - 选择子类别');
  console.log('━'.repeat(60));
  
  currentStep = manager.getCurrentStep(session.sessionId);
  if (currentStep) {
    stepCount++;
    console.log(`\n步骤 ${stepCount}: ${currentStep.question}`);
    console.log('可选项:');
    currentStep.options.forEach((opt, idx) => {
      console.log(`  ${idx + 1}. ${opt.label} - ${opt.description}`);
    });
    
    console.log('\n✅ 用户选择: [外貌特征, 服装配饰]');
    manager.submitAnswer(session.sessionId, ['appearance', 'clothing']);
  }

  // 第二层：场景环境的子类别
  console.log('\n' + '━'.repeat(60));
  console.log('第二层：场景环境 - 选择子类别');
  console.log('━'.repeat(60));
  
  currentStep = manager.getCurrentStep(session.sessionId);
  if (currentStep) {
    stepCount++;
    console.log(`\n步骤 ${stepCount}: ${currentStep.question}`);
    console.log('可选项:');
    currentStep.options.forEach((opt, idx) => {
      console.log(`  ${idx + 1}. ${opt.label} - ${opt.description}`);
    });
    
    console.log('\n✅ 用户选择: [场景位置, 环境氛围]');
    manager.submitAnswer(session.sessionId, ['location', 'atmosphere']);
  }

  // 第二层：镜头语言的子类别
  console.log('\n' + '━'.repeat(60));
  console.log('第二层：镜头语言 - 选择子类别');
  console.log('━'.repeat(60));
  
  currentStep = manager.getCurrentStep(session.sessionId);
  if (currentStep) {
    stepCount++;
    console.log(`\n步骤 ${stepCount}: ${currentStep.question}`);
    console.log('可选项:');
    currentStep.options.forEach((opt, idx) => {
      console.log(`  ${idx + 1}. ${opt.label} - ${opt.description}`);
    });
    
    console.log('\n✅ 用户选择: [镜头类型, 拍摄角度]');
    manager.submitAnswer(session.sessionId, ['shotType', 'angle']);
  }

  // 第二层：风格情绪的子类别
  console.log('\n' + '━'.repeat(60));
  console.log('第二层：风格情绪 - 选择子类别');
  console.log('━'.repeat(60));
  
  currentStep = manager.getCurrentStep(session.sessionId);
  if (currentStep) {
    stepCount++;
    console.log(`\n步骤 ${stepCount}: ${currentStep.question}`);
    console.log('可选项:');
    currentStep.options.forEach((opt, idx) => {
      console.log(`  ${idx + 1}. ${opt.label} - ${opt.description}`);
    });
    
    console.log('\n✅ 用户选择: [艺术风格, 情绪氛围]');
    const result = manager.submitAnswer(session.sessionId, ['artStyle', 'mood']);
    
    if (result.layerChanged) {
      console.log(`\n🎯 进入第 ${result.newLayer} 层 - 开始填写具体元素`);
    }
  }

  // 第三层：填写具体元素
  console.log('\n' + '━'.repeat(60));
  console.log('第三层：填写具体元素');
  console.log('━'.repeat(60));

  // 显示进度
  let progress = manager.getProgress(session.sessionId);
  if (progress) {
    console.log(`\n📊 当前进度: ${progress.currentStep}/${progress.totalSteps} (${progress.percentage}%)`);
  }

  // 继续填写所有第三层的元素
  let completed = false;
  while (!completed) {
    currentStep = manager.getCurrentStep(session.sessionId);
    if (!currentStep) break;

    stepCount++;
    console.log(`\n步骤 ${stepCount}: ${currentStep.question}`);
    console.log(`维度: ${currentStep.dimension} > ${currentStep.subDimension}`);
    console.log('可选项:');
    currentStep.options.forEach((opt, idx) => {
      console.log(`  ${idx + 1}. ${opt.label}${opt.description ? ' - ' + opt.description : ''}`);
    });

    // 自动选择第一个选项（模拟用户选择）
    const selectedValue = currentStep.options[0].value;
    console.log(`✅ 用户选择: ${currentStep.options[0].label}`);
    
    const result = manager.submitAnswer(session.sessionId, selectedValue);
    completed = result.completed || false;

    // 显示进度
    progress = manager.getProgress(session.sessionId);
    if (progress) {
      console.log(`📊 进度: ${progress.currentStep}/${progress.totalSteps} (${progress.percentage}%)`);
    }
  }

  // 显示最终结果
  console.log('\n' + '='.repeat(60));
  console.log('✨ 填写完成！');
  console.log('='.repeat(60));

  const finalAnswers = manager.getFinalAnswers(session.sessionId);
  console.log('\n📋 最终答案:');
  console.log(JSON.stringify(finalAnswers, null, 2));

  // 显示摘要
  const summary = manager.getSessionSummary(session.sessionId);
  if (summary) {
    console.log('\n📝 会话摘要:');
    console.log(`  原始输入: ${summary.originalInput}`);
    console.log(`  选择的维度: ${summary.selectedDimensions.join(', ')}`);
    console.log(`  完成状态: ${summary.completed ? '✅ 已完成' : '⏳ 进行中'}`);
    console.log(`  总步骤数: ${stepCount}`);
  }
}

// 运行演示
try {
  simulateUserFlow();
} catch (error) {
  console.error('❌ 演示过程出错:', error.message);
  console.error(error.stack);
}

console.log('\n' + '='.repeat(60));
console.log('演示结束');
console.log('='.repeat(60));
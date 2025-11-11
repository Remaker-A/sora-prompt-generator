/**
 * 分层填空式集成测试
 * 测试分层管理器与现有系统的集成
 * 
 * 运行命令：npx tsx test-layered-integration.ts
 */

import { InteractiveFlowManager } from './src/prompt/InteractiveFlowManager';

console.log('='.repeat(70));
console.log('分层填空式系统集成测试');
console.log('='.repeat(70));
console.log();

const manager = new InteractiveFlowManager();

// 测试场景：用户想创建一个校园青春场景
const userInput = '一个女孩在学校天台看夕阳';

console.log('📝 用户输入:', userInput);
console.log();

// 步骤 1: 开始流程
console.log('━'.repeat(70));
console.log('步骤 1: 开始交互流程');
console.log('━'.repeat(70));

const startResult = manager.startFlow(userInput);
console.log('\n' + startResult.message);
console.log('\n可选的输入模式:');
startResult.options.forEach(opt => {
  console.log(`  ${opt.label}`);
  console.log(`     ${opt.description}`);
});

// 步骤 2: 选择分层填空式
console.log('\n' + '━'.repeat(70));
console.log('步骤 2: 选择分层填空式生成');
console.log('━'.repeat(70));

const selectModeResult = manager.selectInputMode(startResult.sessionId, 'layered_guided');
console.log('\n✅', selectModeResult.message);

if (selectModeResult.guidedStep) {
  const step = selectModeResult.guidedStep;
  console.log(`\n问题: ${step.question}`);
  if (step.hint) console.log(`提示: ${step.hint}`);
  console.log('\n可选项:');
  step.options.forEach((opt: any, idx: number) => {
    console.log(`  ${idx + 1}. ${opt.label}`);
    console.log(`     ${opt.description}`);
  });
}

// 步骤 3: 第一层 - 选择主维度
console.log('\n' + '━'.repeat(70));
console.log('步骤 3: 第一层 - 选择主维度');
console.log('━'.repeat(70));

console.log('\n用户选择: [角色设定, 场景环境, 镜头语言, 风格情绪]');
const layer1Result = manager.submitGuidedAnswer(
  startResult.sessionId,
  ['character', 'scene', 'camera', 'style']
);

if (layer1Result.success) {
  console.log('✅', layer1Result.message || '已提交');
  
  if (layer1Result.nextStep) {
    const step = layer1Result.nextStep;
    console.log(`\n下一步: ${step.question}`);
    if (step.hint) console.log(`提示: ${step.hint}`);
    console.log('\n可选项:');
    step.options.forEach((opt: any, idx: number) => {
      console.log(`  ${idx + 1}. ${opt.label} - ${opt.description}`);
    });
  }
}

// 步骤 4: 第二层 - 角色设定的子类别
console.log('\n' + '━'.repeat(70));
console.log('步骤 4: 第二层 - 角色设定的子类别');
console.log('━'.repeat(70));

console.log('\n用户选择: [外貌特征, 服装配饰]');
const layer2_1Result = manager.submitGuidedAnswer(
  startResult.sessionId,
  ['appearance', 'clothing']
);

if (layer2_1Result.success && layer2_1Result.nextStep) {
  console.log('✅ 已提交');
  console.log(`\n下一步: ${layer2_1Result.nextStep.question}`);
}

// 步骤 5: 第二层 - 场景环境的子类别
console.log('\n' + '━'.repeat(70));
console.log('步骤 5: 第二层 - 场景环境的子类别');
console.log('━'.repeat(70));

console.log('\n用户选择: [场景位置, 环境氛围]');
const layer2_2Result = manager.submitGuidedAnswer(
  startResult.sessionId,
  ['location', 'atmosphere']
);

if (layer2_2Result.success && layer2_2Result.nextStep) {
  console.log('✅ 已提交');
  console.log(`\n下一步: ${layer2_2Result.nextStep.question}`);
}

// 步骤 6: 第二层 - 镜头语言的子类别
console.log('\n' + '━'.repeat(70));
console.log('步骤 6: 第二层 - 镜头语言的子类别');
console.log('━'.repeat(70));

console.log('\n用户选择: [镜头类型]');
const layer2_3Result = manager.submitGuidedAnswer(
  startResult.sessionId,
  ['shotType']
);

if (layer2_3Result.success && layer2_3Result.nextStep) {
  console.log('✅ 已提交');
  if (layer2_3Result.layerChanged) {
    console.log(`🎯 ${layer2_3Result.message}`);
  }
  console.log(`\n下一步: ${layer2_3Result.nextStep.question}`);
}

// 步骤 7: 第二层 - 风格情绪的子类别
console.log('\n' + '━'.repeat(70));
console.log('步骤 7: 第二层 - 风格情绪的子类别');
console.log('━'.repeat(70));

console.log('\n用户选择: [艺术风格, 情绪氛围]');
const layer2_4Result = manager.submitGuidedAnswer(
  startResult.sessionId,
  ['artStyle', 'mood']
);

if (layer2_4Result.success) {
  console.log('✅ 已提交');
  if (layer2_4Result.layerChanged) {
    console.log(`🎯 ${layer2_4Result.message}`);
  }
}

// 查看进度
const progress = manager.getProgress(startResult.sessionId);
if (progress) {
  console.log('\n📊 当前进度:');
  console.log(`   层级: 第 ${progress.currentLayer} 层`);
  console.log(`   步骤: ${progress.currentStep}/${progress.totalSteps}`);
  console.log(`   完成度: ${progress.percentage}%`);
  console.log(`   已选维度: ${progress.selectedDimensions.join(', ')}`);
}

// 步骤 8-N: 第三层 - 填写具体元素（自动填写剩余步骤）
console.log('\n' + '━'.repeat(70));
console.log('步骤 8+: 第三层 - 填写具体元素（快速模式）');
console.log('━'.repeat(70));

let stepCount = 8;
let completed = false;

while (!completed && stepCount < 50) {
  // 获取当前步骤
  const status = manager.getSessionStatus(startResult.sessionId);
  if (!status.exists || status.stage === 'generation_mode_selection') {
    completed = true;
    break;
  }

  // 模拟用户快速选择第一个选项
  const result = manager.submitGuidedAnswer(
    startResult.sessionId,
    'default' // 使用默认值或第一个选项
  );
  
  if (result.completed) {
    completed = true;
    console.log(`\n✅ 第 ${stepCount} 步: 填写完成！`);
    break;
  }
  
  if (result.success && result.nextStep) {
    if (stepCount % 3 === 0) {
      console.log(`\n📝 第 ${stepCount} 步: ${result.nextStep.question}`);
      console.log(`   选择: ${result.nextStep.options?.[0]?.label || '默认值'}`);
    }
  }
  
  stepCount++;
}

// 检查是否进入生成模式选择阶段
const finalStatus = manager.getSessionStatus(startResult.sessionId);
if (finalStatus.stage === 'generation_mode_selection') {
  console.log('\n✅ 填空阶段完成，进入生成模式选择');
  
  // 步骤 N: 选择生成模式
  console.log('\n' + '━'.repeat(70));
  console.log('步骤 N: 选择生成模式');
  console.log('━'.repeat(70));

  const genModeResult = manager.selectGenerationMode(startResult.sessionId, 'single');
  console.log('\n✅', genModeResult.message);
  console.log('\n' + genModeResult.preview);

  // 步骤 N+1: 确认并生成
  console.log('\n' + '━'.repeat(70));
  console.log('步骤 N+1: 确认并生成最终 Prompt');
  console.log('━'.repeat(70));

  const finalResult = manager.confirmAndGenerate(startResult.sessionId);

  if (finalResult.success) {
    console.log('\n✅', finalResult.message);
    console.log('\n' + '='.repeat(70));
    console.log('生成的 Prompt:');
    console.log('='.repeat(70));
    console.log(finalResult.prompt);
    console.log('\n' + '='.repeat(70));
    console.log('Negative Prompt:');
    console.log('='.repeat(70));
    console.log(finalResult.negativePrompt);
    
    console.log('\n📊 元数据:');
    console.log(JSON.stringify(finalResult.metadata, null, 2));
  }
}

// 显示会话状态
console.log('\n' + '━'.repeat(70));
console.log('会话状态');
console.log('━'.repeat(70));

const status = manager.getSessionStatus(startResult.sessionId);
console.log(`\n会话存在: ${status.exists}`);
console.log(`当前阶段: ${status.stage}`);
console.log(`进度: ${status.progress}`);

console.log('\n' + '='.repeat(70));
console.log('测试完成');
console.log('='.repeat(70));
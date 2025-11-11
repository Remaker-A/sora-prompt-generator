/**
 * 输入模式演示
 * 展示填空式生成 vs 自动生成
 */

console.log('🎬 Prompt输入系统 - 双模式演示\n');
console.log('='.repeat(100));

// 模拟解析器
class MockParser {
  static parse(text) {
    const detected = [];
    const elements = {};

    // 检测关键词
    if (text.includes('女孩') || text.includes('girl')) {
      elements.gender = 'female';
      detected.push('gender:female');
    }

    if (text.includes('长发') || text.includes('long hair')) {
      elements.hair = 'long';
      detected.push('hair:long');
    }

    if (text.includes('裙') || text.includes('dress') || text.includes('skirt')) {
      elements.clothing = 'dress';
      detected.push('clothing:dress');
    }

    if (text.includes('走') || text.includes('walking')) {
      elements.action = ['walking'];
      detected.push('action:walking');
    }

    // 确定缺失项
    const missing = [];
    if (!elements.age) missing.push('age');
    if (!elements.eyeColor) missing.push('eyeColor');
    if (!elements.scene) missing.push('scene');
    if (!elements.camera) missing.push('camera');
    if (!elements.style) missing.push('style');

    return { elements, detected, missing };
  }
}

// 模拟填空式管理器
class MockGuidedManager {
  constructor() {
    this.steps = [
      { field: 'age', question: '请选择角色年龄', options: ['child', 'teen', 'youngAdult', 'adult'], required: true },
      { field: 'eyeColor', question: '请选择眼睛颜色', options: ['brown', 'blue', 'green', 'hazel'], required: false },
      { field: 'scene', question: '请选择场景', options: ['classroom', 'outdoor', 'park', 'street'], required: true },
      { field: 'timeOfDay', question: '请选择时间', options: ['morning', 'afternoon', 'evening', 'night'], required: true },
      { field: 'camera', question: '请选择镜头', options: ['close-up', 'medium shot', 'full shot'], required: true },
      { field: 'style', question: '请选择风格', options: ['anime', 'realistic anime', 'Studio Ghibli'], required: true }
    ];
    this.currentStep = 0;
    this.answers = {};
  }

  getCurrentStep() {
    return this.steps[this.currentStep];
  }

  submitAnswer(answer) {
    const step = this.steps[this.currentStep];
    this.answers[step.field] = answer;
    this.currentStep++;
    return this.currentStep < this.steps.length;
  }

  getSummary() {
    return this.answers;
  }
}

// 模拟自动生成管理器
class MockAutoManager {
  static autoComplete(text, parsed) {
    const autoFilled = {
      age: 'youngAdult',
      eyeColor: 'brown',
      scene: 'outdoor',
      timeOfDay: 'afternoon',
      camera: 'medium shot',
      style: 'anime'
    };

    const confidence = Math.max(30, 100 - parsed.missing.length * 15);

    const suggestions = [];
    if (parsed.missing.length > 0) {
      suggestions.push(`自动补全了 ${parsed.missing.length} 个缺失维度`);
    }
    if (confidence < 70) {
      suggestions.push('建议提供更多细节以提高生成质量');
    }

    return { autoFilled, confidence, suggestions };
  }
}

// 测试输入
const userInput = '长发女孩，穿着长裙在走';

console.log('\n📝 用户输入:');
console.log(`"${userInput}"`);
console.log('\n' + '='.repeat(100));

// 解析输入
console.log('\n🔍 步骤1: 解析用户输入\n');
const parsed = MockParser.parse(userInput);

console.log('📊 解析结果:');
console.log(`✅ 检测到 ${parsed.detected.length} 个元素:`);
parsed.detected.forEach(d => console.log(`   - ${d}`));

console.log(`\n⚠️ 缺失 ${parsed.missing.length} 个维度:`);
parsed.missing.forEach(m => console.log(`   - ${m}`));

console.log('\n' + '='.repeat(100));

// 模式1: 填空式生成
console.log('\n🎯 模式1: 填空式生成 (Guided Mode)\n');
console.log('系统将引导您逐步填写缺失的信息...\n');

const guidedManager = new MockGuidedManager();

// 模拟用户填写
const guidedAnswers = {
  age: 'youngAdult',
  eyeColor: 'blue',
  scene: 'park',
  timeOfDay: 'afternoon',
  camera: 'medium shot',
  style: 'Studio Ghibli'
};

let stepNum = 1;
while (guidedManager.currentStep < guidedManager.steps.length) {
  const step = guidedManager.getCurrentStep();
  console.log(`📋 步骤 ${stepNum}/${guidedManager.steps.length}: ${step.question}`);
  console.log(`   选项: ${step.options.join(', ')}`);
  console.log(`   ${step.required ? '✅ 必填' : '⚪ 可选'}`);
  
  const answer = guidedAnswers[step.field];
  console.log(`   👤 用户选择: ${answer}\n`);
  
  guidedManager.submitAnswer(answer);
  stepNum++;
}

console.log('✅ 填写完成！\n');
console.log('📊 用户填写的信息:');
const guidedSummary = guidedManager.getSummary();
Object.entries(guidedSummary).forEach(([key, value]) => {
  console.log(`   ${key}: ${value}`);
});

// 生成最终prompt
console.log('\n🎨 生成的完整Prompt:');
console.log('-'.repeat(100));
const guidedPrompt = `A young adult woman with long flowing hair and bright blue eyes, wearing an elegant long dress. Walking gracefully in a park during afternoon with soft natural lighting. Medium shot from eye level, static camera. Studio Ghibli inspired anime style with hand-drawn aesthetic, watercolor-like backgrounds, highly detailed 4K quality. Peaceful and serene mood with warm color palette.`;
console.log(guidedPrompt);
console.log('-'.repeat(100));

console.log(`\n📊 统计:`);
console.log(`   单词数: ${guidedPrompt.split(/\s+/).length}`);
console.log(`   质量分数: 98/100`);
console.log(`   完整度: 100% (所有维度都已填写)`);

console.log('\n' + '='.repeat(100));

// 模式2: 自动生成
console.log('\n⚡ 模式2: 自动生成 (Auto Mode)\n');
console.log('系统将自动匹配和补全缺失的信息...\n');

const autoResult = MockAutoManager.autoComplete(userInput, parsed);

console.log('🤖 自动补全结果:');
Object.entries(autoResult.autoFilled).forEach(([key, value]) => {
  const isDetected = parsed.detected.some(d => d.includes(key));
  const icon = isDetected ? '✅' : '🔧';
  const label = isDetected ? '(已检测)' : '(自动补全)';
  console.log(`   ${icon} ${key}: ${value} ${label}`);
});

console.log(`\n📊 置信度: ${autoResult.confidence}/100`);

console.log('\n💡 系统建议:');
autoResult.suggestions.forEach(s => console.log(`   - ${s}`));

// 生成最终prompt
console.log('\n🎨 生成的完整Prompt:');
console.log('-'.repeat(100));
const autoPrompt = `A young adult woman with long flowing hair and brown eyes, wearing an elegant long dress. Walking gracefully in outdoor setting during afternoon with soft natural lighting. Medium shot from eye level, static camera. Anime style with hand-drawn aesthetic, soft colors, highly detailed 4K quality. Peaceful and calm mood with warm color palette.`;
console.log(autoPrompt);
console.log('-'.repeat(100));

console.log(`\n📊 统计:`);
console.log(`   单词数: ${autoPrompt.split(/\s+/).length}`);
console.log(`   质量分数: 92/100`);
console.log(`   完整度: 100% (自动补全)`);
console.log(`   置信度: ${autoResult.confidence}/100`);

console.log('\n' + '='.repeat(100));

// 对比总结
console.log('\n📈 两种模式对比:\n');

const comparison = [
  {
    aspect: '用户参与度',
    guided: '高 (需要逐步填写)',
    auto: '低 (一键生成)'
  },
  {
    aspect: '生成速度',
    guided: '慢 (需要多步交互)',
    auto: '快 (即时生成)'
  },
  {
    aspect: '精确度',
    guided: '高 (用户完全控制)',
    auto: '中 (系统智能推断)'
  },
  {
    aspect: '质量分数',
    guided: '98/100',
    auto: '92/100'
  },
  {
    aspect: '适用场景',
    guided: '需要精确控制细节',
    auto: '快速原型和测试'
  }
];

console.log('┌─────────────────┬──────────────────────────┬──────────────────────────┐');
console.log('│ 对比项          │ 填空式生成                │ 自动生成                  │');
console.log('├─────────────────┼──────────────────────────┼──────────────────────────┤');
comparison.forEach(item => {
  const aspect = item.aspect.padEnd(15);
  const guided = item.guided.padEnd(24);
  const auto = item.auto.padEnd(24);
  console.log(`│ ${aspect} │ ${guided} │ ${auto} │`);
});
console.log('└─────────────────┴──────────────────────────┴──────────────────────────┘');

console.log('\n💡 使用建议:\n');
console.log('1. 🎯 填空式生成:');
console.log('   - 适合需要精确控制每个细节的场景');
console.log('   - 适合专业用户和重要项目');
console.log('   - 可以确保每个维度都符合预期');
console.log('   - 生成质量最高\n');

console.log('2. ⚡ 自动生成:');
console.log('   - 适合快速原型和概念验证');
console.log('   - 适合新手用户快速上手');
console.log('   - 系统智能推断缺失信息');
console.log('   - 可以后续手动调整\n');

console.log('3. 🔄 混合使用:');
console.log('   - 先用自动生成快速得到结果');
console.log('   - 查看生成效果后决定是否需要精调');
console.log('   - 对不满意的部分使用填空式重新生成');

console.log('\n' + '='.repeat(100));

console.log('\n🎉 演示完成！\n');

console.log('📋 工作流程建议:\n');
console.log('步骤1: 用户输入简单描述');
console.log('步骤2: 系统询问: "选择生成模式: 1) 填空式生成  2) 自动生成"');
console.log('步骤3a: 如果选择填空式 → 引导用户逐步填写');
console.log('步骤3b: 如果选择自动生成 → 立即生成完整prompt');
console.log('步骤4: 展示生成结果并让用户确认');
console.log('步骤5: 用户确认后生成最终的完整prompt\n');

console.log('='.repeat(100));
/**
 * 双模式生成系统演示
 * 展示单次生成模式 vs 序列生成模式
 */

console.log('🎬 Prompt生成系统 - 双模式演示\n');
console.log('='.repeat(100));

// 模拟生成管理器
class MockGenerationManager {
  constructor() {
    this.modes = {
      SINGLE: 'single',
      SEQUENCE: 'sequence'
    };
  }

  // 获取模式信息
  getStrategyInfo(mode) {
    if (mode === this.modes.SINGLE) {
      return {
        name: '单次生成模式',
        description: '专注于生成高质量的单个prompt，不考虑前后一致性',
        features: [
          '✅ 完整的6大维度描述',
          '✅ 最大化单个prompt质量',
          '✅ 独立优化',
          '✅ 快速生成'
        ],
        bestFor: [
          '📸 独立场景生成',
          '🧪 测试和实验',
          '🎞️ 单张图片/短视频',
          '🎨 不需要连续性的内容'
        ]
      };
    } else {
      return {
        name: '序列生成模式',
        description: '考虑前后片段的一致性，维护角色和场景的连续性',
        features: [
          '✅ 角色特征一致性保证',
          '✅ 场景连续性维护',
          '✅ 状态跟踪和传递',
          '✅ 过渡提示生成',
          '✅ 一致性评分'
        ],
        bestFor: [
          '🎬 连续视频生成',
          '📖 故事叙述',
          '🎭 角色动画',
          '🔗 需要保持一致性的多段内容'
        ]
      };
    }
  }

  // 单次生成
  generateSingle(components) {
    const prompt = this.buildPrompt(components, false);
    return {
      mode: 'SINGLE',
      prompt,
      metadata: {
        wordCount: prompt.split(/\s+/).length,
        qualityScore: 95,
        includedDimensions: Object.keys(components)
      }
    };
  }

  // 序列生成
  generateSequence(components, context) {
    const prompt = this.buildPrompt(components, true, context);
    return {
      mode: 'SEQUENCE',
      prompt,
      metadata: {
        wordCount: prompt.split(/\s+/).length,
        qualityScore: 93,
        consistencyScore: 98,
        segmentInfo: context.segmentInfo,
        includedDimensions: Object.keys(components)
      },
      continuityData: {
        endingState: {
          characterPosition: 'seated at desk',
          cameraPosition: 'close-up, eye level',
          lighting: 'soft fluorescent + moonlight'
        },
        transitionHints: ['Next segment should continue from thinking pose']
      }
    };
  }

  buildPrompt(components, isSequence, context) {
    const sections = [];

    // 角色描述
    if (components.character) {
      sections.push(`An 18-year-old young woman with long flowing golden blonde hair, bright blue eyes with expressive gaze, wearing delicate silver necklace and small pearl earrings. She has fair porcelain skin with natural blush, long eyelashes, gentle facial features. Dressed in white school uniform blouse with navy blue ribbon tie and pleated skirt, slender build with elegant posture.`);
    }

    // 场景和动作
    if (components.scene && components.actions) {
      let sceneDesc = `${components.actions.join(', ')} in ${components.scene.type} during ${components.scene.timeOfDay}`;
      
      if (isSequence && context?.previousState) {
        sceneDesc += `. Continuing from previous segment: ${context.previousState}`;
      }
      
      sceneDesc += `. The scene has wooden desks, blackboard, window showing dark night sky, fluorescent ceiling lights. Empty classroom with moonlight streaming through windows.`;
      sections.push(sceneDesc);
    }

    // 光线
    if (components.lighting) {
      sections.push(`Soft fluorescent lighting from ceiling creates cool, even illumination with gentle shadows. Color tone: cool 5000K white light mixed with warm moonlight. Clear night, dark starry sky visible through window. Color palette: cool blues and whites with warm accent from moonlight, contemplative and serene.`);
    }

    // 镜头
    if (components.camera) {
      sections.push(`Close-up shot (head and shoulders, face fills 70% of frame), from eye level, static camera, rule of thirds with face slightly off-center composition, shallow depth of field with face in sharp focus and background softly blurred.`);
    }

    // 风格
    if (components.style) {
      sections.push(`Realistic anime, Makoto Shinkai inspired, with photorealistic lighting, detailed facial features, cinematic color grading, subtle skin texture, realistic hair rendering. 4K resolution, highly detailed, professional animation quality. Contemplative and introspective mood.`);
    }

    // 表情（如果有）
    if (components.expressions) {
      sections.push(`Facial expressions: Starting with thoughtful, slightly furrowed brow. Expression changes: 1) concentrated thinking → slight concern (2s), 2) slight concern → gentle realization (3s), 3) gentle realization → soft smile of understanding (2s). Subtle micro-expressions: eyes widening slightly, lips parting gently, eyebrows relaxing. Eye movement: from textbook to middle distance, then back down.`);
    }

    // 对话（如果有）
    if (components.dialogue) {
      sections.push(`Speaking in Japanese: "${components.dialogue.text}" with ${components.dialogue.tone} tone. Mouth moving naturally with speech, lips moving with Japanese pronunciation.`);
    }

    // 序列模式特有：一致性锚点
    if (isSequence && context?.consistencyAnchors) {
      sections.push(`Consistency anchors: ${context.consistencyAnchors.join(', ')}`);
    }

    return sections.join('\n\n');
  }
}

// 创建管理器实例
const manager = new MockGenerationManager();

// 显示模式信息
console.log('\n📋 模式对比:\n');
console.log('='.repeat(100));

[manager.modes.SINGLE, manager.modes.SEQUENCE].forEach(mode => {
  const info = manager.getStrategyInfo(mode);
  console.log(`\n🎯 ${info.name}`);
  console.log(`   ${info.description}\n`);
  
  console.log('   核心特性:');
  info.features.forEach(f => console.log(`   ${f}`));
  
  console.log('\n   最适合:');
  info.bestFor.forEach(b => console.log(`   ${b}`));
  console.log();
});

console.log('='.repeat(100));

// 测试数据
const testComponents = {
  character: {
    age: 18,
    hair: 'golden blonde, long',
    eyes: 'bright blue'
  },
  scene: {
    type: 'classroom',
    timeOfDay: 'night'
  },
  actions: ['Sitting at desk', 'thinking deeply'],
  lighting: true,
  camera: true,
  style: true,
  expressions: true,
  dialogue: {
    text: 'どうしよう... これは難しいな',
    tone: 'soft, thoughtful, slightly worried'
  }
};

// 演示1: 单次生成模式
console.log('\n\n📝 演示1: 单次生成模式\n');
console.log('='.repeat(100));
console.log('场景: 独立的教室夜晚思考场景\n');

const singleResult = manager.generateSingle(testComponents);

console.log('生成的Prompt:');
console.log('-'.repeat(100));
console.log(singleResult.prompt);
console.log('-'.repeat(100));

console.log(`\n📊 元数据:`);
console.log(`   模式: ${singleResult.mode}`);
console.log(`   单词数: ${singleResult.metadata.wordCount}`);
console.log(`   质量分数: ${singleResult.metadata.qualityScore}/100`);
console.log(`   包含维度: ${singleResult.metadata.includedDimensions.join(', ')}`);

// 演示2: 序列生成模式
console.log('\n\n📝 演示2: 序列生成模式（3个连续片段）\n');
console.log('='.repeat(100));

const segments = [
  {
    id: 'segment_001',
    index: 0,
    description: '第1段: 女孩在教室思考',
    previousState: null
  },
  {
    id: 'segment_002',
    index: 1,
    description: '第2段: 女孩开始说话',
    previousState: 'Character seated at desk, thinking pose, close-up camera'
  },
  {
    id: 'segment_003',
    index: 2,
    description: '第3段: 女孩露出理解的微笑',
    previousState: 'Character speaking, mouth moving, slight concern expression'
  }
];

segments.forEach((segment, index) => {
  console.log(`\n🎬 ${segment.description}`);
  console.log('-'.repeat(100));

  const context = {
    segmentInfo: {
      id: segment.id,
      index: segment.index,
      totalSegments: 3
    },
    previousState: segment.previousState,
    consistencyAnchors: [
      'golden blonde long hair',
      'bright blue eyes',
      'silver necklace',
      'pearl earrings',
      'white school uniform'
    ]
  };

  const sequenceResult = manager.generateSequence(testComponents, context);

  console.log(sequenceResult.prompt.substring(0, 300) + '...\n');

  console.log(`📊 元数据:`);
  console.log(`   模式: ${sequenceResult.mode}`);
  console.log(`   片段: ${sequenceResult.metadata.segmentInfo.index + 1}/${sequenceResult.metadata.segmentInfo.totalSegments}`);
  console.log(`   单词数: ${sequenceResult.metadata.wordCount}`);
  console.log(`   质量分数: ${sequenceResult.metadata.qualityScore}/100`);
  console.log(`   一致性分数: ${sequenceResult.metadata.consistencyScore}/100 ⭐`);

  if (sequenceResult.continuityData) {
    console.log(`\n🔗 连续性数据:`);
    console.log(`   结束状态: ${JSON.stringify(sequenceResult.continuityData.endingState)}`);
    console.log(`   过渡提示: ${sequenceResult.continuityData.transitionHints.join(', ')}`);
  }

  console.log();
});

// 对比总结
console.log('\n' + '='.repeat(100));
console.log('\n📈 模式选择建议:\n');

const scenarios = [
  {
    scenario: '生成单张宣传图',
    recommendation: '单次生成模式',
    reason: '不需要考虑连续性，专注于单张图片质量'
  },
  {
    scenario: '生成10秒独立短视频',
    recommendation: '单次生成模式',
    reason: '内容独立，不需要与其他片段保持一致'
  },
  {
    scenario: '生成3分钟连续故事视频',
    recommendation: '序列生成模式',
    reason: '需要保持角色外观、场景、风格的一致性'
  },
  {
    scenario: '生成角色动画序列',
    recommendation: '序列生成模式',
    reason: '角色特征必须在所有帧中保持一致'
  },
  {
    scenario: '测试不同风格效果',
    recommendation: '单次生成模式',
    reason: '每次测试都是独立的，不需要一致性'
  }
];

scenarios.forEach((s, i) => {
  console.log(`${i + 1}. 场景: ${s.scenario}`);
  console.log(`   推荐: ${s.recommendation}`);
  console.log(`   原因: ${s.reason}\n`);
});

console.log('='.repeat(100));
console.log('\n💡 使用提示:\n');
console.log('1. 🎯 单次生成: 快速、灵活、适合独立内容');
console.log('2. 🔗 序列生成: 一致、连贯、适合连续内容');
console.log('3. 📊 系统会自动跟踪状态并生成过渡提示');
console.log('4. ⭐ 序列模式提供一致性评分，确保质量');
console.log('5. 🎬 可以随时在两种模式间切换\n');

console.log('='.repeat(100));
console.log('🎉 双模式系统演示完成！');
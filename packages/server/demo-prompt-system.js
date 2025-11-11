/**
 * Prompt智能构建系统完整演示
 */

console.log('🎬 Prompt智能构建系统完整演示');
console.log('=' .repeat(50));

// 模拟完整的构建系统
class DemoPromptBuilder {
  constructor() {
    this.reset();
  }

  reset() {
    this.components = {
      character: {},
      scene: {},
      camera: {},
      style: {},
      actions: [],
      customElements: []
    };
    return this;
  }

  setCharacter(character) {
    this.components.character = character;
    return this;
  }

  setScene(type, atmosphere) {
    this.components.scene = { type, atmosphere };
    return this;
  }

  setCamera(camera) {
    this.components.camera = camera;
    return this;
  }

  setStyle(style) {
    this.components.style = style;
    return this;
  }

  setActions(actions) {
    this.components.actions = actions;
    return this;
  }

  addCustomElement(element) {
    this.components.customElements.push(element);
    return this;
  }

  build(options = {}) {
    const parts = [];

    // 1. 风格前缀
    if (this.components.style?.artStyle) {
      parts.push(this.components.style.artStyle);
    }

    // 2. 质量标签
    if (options.includeQualityTags !== false) {
      const qualityTags = ['high quality', 'detailed artwork'];
      if (this.components.style?.quality) {
        qualityTags.push(...this.components.style.quality);
      }
      parts.push(...qualityTags);
    }

    // 3. 角色描述
    if (this.components.character) {
      const charParts = [];
      
      if (this.components.character.age) {
        const ageMap = {
          'teen': ['teenager', 'high school student'],
          'young_adult': ['young adult', 'college age'],
          'adult': ['mature adult', 'grown woman']
        };
        charParts.push(...(ageMap[this.components.character.age] || [this.components.character.age]));
      }

      if (this.components.character.eyeColor) {
        charParts.push(`${this.components.character.eyeColor} eyes`);
      }

      if (this.components.character.hair) {
        charParts.push(`${this.components.character.hair.color} ${this.components.character.hair.style} hair`);
      }

      if (this.components.character.clothing) {
        charParts.push(this.components.character.clothing);
      }

      parts.push(...charParts);
    }

    // 4. 场景描述
    if (this.components.scene) {
      const sceneParts = [];
      
      if (this.components.scene.type) {
        const sceneMap = {
          'classroom': ['classroom', 'school classroom'],
          'city_street': ['city street', 'urban environment'],
          'living_room': ['living room', 'cozy interior'],
          'park': ['park', 'outdoor garden']
        };
        sceneParts.push(...(sceneMap[this.components.scene.type] || [this.components.scene.type]));
      }

      if (this.components.scene.atmosphere?.timeOfDay) {
        const timeMap = {
          'morning': 'morning light',
          'afternoon': 'afternoon sunlight',
          'evening': 'golden hour lighting',
          'night': 'night atmosphere'
        };
        sceneParts.push(timeMap[this.components.scene.atmosphere.timeOfDay] || this.components.scene.atmosphere.timeOfDay);
      }

      if (this.components.scene.atmosphere?.weather) {
        sceneParts.push(this.components.scene.atmosphere.weather);
      }

      parts.push(...sceneParts);
    }

    // 5. 动作描述
    if (this.components.actions && this.components.actions.length > 0) {
      parts.push(...this.components.actions);
    }

    // 6. 镜头描述
    if (this.components.camera) {
      const cameraParts = [];
      
      if (this.components.camera.shotType) {
        cameraParts.push(this.components.camera.shotType);
      }

      if (this.components.camera.angle) {
        cameraParts.push(`${this.components.camera.angle} angle`);
      }

      if (this.components.camera.movement) {
        cameraParts.push(this.components.camera.movement);
      }

      parts.push(...cameraParts);
    }

    // 7. 情绪和氛围
    if (this.components.style?.mood) {
      parts.push(`${this.components.style.mood} mood`);
    }

    // 8. 自定义元素
    if (this.components.customElements.length > 0) {
      parts.push(...this.components.customElements);
    }

    // 合并结果
    const separator = options.separator || ', ';
    return parts
      .filter(part => part && part.trim().length > 0)
      .join(separator)
      .trim();
  }

  analyze() {
    const analysis = {
      totalComponents: 0,
      activeComponents: [],
      elementCount: 0
    };

    Object.entries(this.components).forEach(([key, value]) => {
      if (key === 'actions' || key === 'customElements') {
        if (Array.isArray(value) && value.length > 0) {
          analysis.activeComponents.push(key);
          analysis.elementCount += value.length;
        }
      } else if (value && Object.keys(value).length > 0) {
        analysis.activeComponents.push(key);
        analysis.elementCount += Object.keys(value).length;
      }
    });

    analysis.totalComponents = analysis.activeComponents.length;
    return analysis;
  }
}

// 演示场景
const demoScenarios = [
  {
    name: '🏫 校园青春场景',
    description: '高中女生在教室里思考人生',
    config: {
      character: {
        age: 'teen',
        eyeColor: 'brown',
        hair: { color: 'black', style: 'long' },
        clothing: 'school uniform'
      },
      scene: {
        type: 'classroom',
        atmosphere: {
          timeOfDay: 'morning',
          weather: 'sunny'
        }
      },
      camera: {
        shotType: 'medium shot',
        angle: 'eye level'
      },
      style: {
        artStyle: 'anime style',
        mood: 'peaceful',
        quality: ['4K', 'masterpiece']
      },
      actions: ['thinking', 'looking out window'],
      customElements: ['soft lighting', 'cherry blossoms outside']
    }
  },
  {
    name: '🌃 都市夜景场景',
    description: '年轻女性在霓虹闪烁的街道上漫步',
    config: {
      character: {
        age: 'young_adult',
        eyeColor: 'blue',
        hair: { color: 'blonde', style: 'short' },
        clothing: 'fashionable coat'
      },
      scene: {
        type: 'city_street',
        atmosphere: {
          timeOfDay: 'night',
          weather: 'clear'
        }
      },
      camera: {
        shotType: 'full shot',
        angle: 'low angle',
        movement: 'tracking shot'
      },
      style: {
        artStyle: 'realistic anime',
        mood: 'dynamic',
        quality: ['8K', 'cinematic']
      },
      actions: ['walking confidently', 'looking around'],
      customElements: ['neon lights', 'urban atmosphere', 'reflections on wet pavement']
    }
  },
  {
    name: '🏡 温馨家庭场景',
    description: '母亲在客厅里阅读，享受宁静时光',
    config: {
      character: {
        age: 'adult',
        eyeColor: 'green',
        hair: { color: 'brown', style: 'medium' },
        clothing: 'comfortable sweater'
      },
      scene: {
        type: 'living_room',
        atmosphere: {
          timeOfDay: 'afternoon',
          weather: 'partly cloudy'
        }
      },
      camera: {
        shotType: 'close-up',
        angle: 'eye level'
      },
      style: {
        artStyle: 'Studio Ghibli style',
        mood: 'warm',
        quality: ['hand-drawn', 'cozy']
      },
      actions: ['reading book', 'gentle smile'],
      customElements: ['warm sunlight through window', 'tea cup on table']
    }
  }
];

// 运行演示
function runDemo() {
  console.log('\n📋 演示场景列表:');
  demoScenarios.forEach((scenario, index) => {
    console.log(`${index + 1}. ${scenario.name}`);
    console.log(`   ${scenario.description}`);
  });

  console.log('\n' + '='.repeat(80));

  demoScenarios.forEach((scenario, index) => {
    console.log(`\n🎬 场景 ${index + 1}: ${scenario.name}`);
    console.log(`📝 描述: ${scenario.description}`);
    console.log('-'.repeat(60));

    const builder = new DemoPromptBuilder();
    
    // 配置构建器
    builder
      .setCharacter(scenario.config.character)
      .setScene(scenario.config.scene.type, scenario.config.scene.atmosphere)
      .setCamera(scenario.config.camera)
      .setStyle(scenario.config.style)
      .setActions(scenario.config.actions);

    // 添加自定义元素
    scenario.config.customElements.forEach(element => {
      builder.addCustomElement(element);
    });

    // 生成不同格式的prompt
    console.log('\n🎯 标准格式:');
    const standardPrompt = builder.build();
    console.log(standardPrompt);

    console.log('\n🎨 管道分隔格式:');
    const pipePrompt = builder.build({ separator: ' | ' });
    console.log(pipePrompt);

    console.log('\n📊 组件分析:');
    const analysis = builder.analyze();
    console.log(`- 活跃组件: ${analysis.totalComponents} 个 (${analysis.activeComponents.join(', ')})`);
    console.log(`- 总元素数: ${analysis.elementCount} 个`);
    console.log(`- Prompt长度: ${standardPrompt.length} 字符`);

    console.log('\n' + '='.repeat(80));
  });
}

// 性能基准测试
function performanceBenchmark() {
  console.log('\n⚡ 性能基准测试');
  console.log('-'.repeat(40));

  const testSizes = [100, 1000, 10000];
  const testScenario = demoScenarios[0].config;

  testSizes.forEach(size => {
    const startTime = process.hrtime.bigint();
    
    for (let i = 0; i < size; i++) {
      const builder = new DemoPromptBuilder();
      builder
        .setCharacter(testScenario.character)
        .setScene(testScenario.scene.type, testScenario.scene.atmosphere)
        .setCamera(testScenario.camera)
        .setStyle(testScenario.style)
        .setActions(testScenario.actions)
        .build();
    }
    
    const endTime = process.hrtime.bigint();
    const totalTimeMs = Number(endTime - startTime) / 1_000_000;
    const avgTimeMs = totalTimeMs / size;
    const throughput = Math.round(1000 / avgTimeMs);

    console.log(`📈 ${size.toLocaleString()} 次生成:`);
    console.log(`   总耗时: ${totalTimeMs.toFixed(2)}ms`);
    console.log(`   平均耗时: ${avgTimeMs.toFixed(4)}ms`);
    console.log(`   吞吐量: ${throughput.toLocaleString()} prompts/秒`);
    console.log();
  });
}

// 特性展示
function featureShowcase() {
  console.log('\n🔧 系统特性展示');
  console.log('-'.repeat(40));

  const builder = new DemoPromptBuilder();

  // 1. 链式调用
  console.log('✅ 链式调用支持:');
  const chainResult = builder
    .setCharacter({ age: 'teen', eyeColor: 'blue' })
    .setScene('classroom')
    .setActions(['studying'])
    .build();
  console.log(`   ${chainResult}`);

  // 2. 组件重置
  console.log('\n✅ 组件重置功能:');
  builder.reset();
  const resetResult = builder.build();
  console.log(`   重置后结果: "${resetResult}" (应为空或仅质量标签)`);

  // 3. 自定义分隔符
  console.log('\n✅ 自定义分隔符:');
  builder.setCharacter({ age: 'teen' }).setActions(['walking', 'smiling']);
  console.log(`   逗号分隔: ${builder.build({ separator: ', ' })}`);
  console.log(`   管道分隔: ${builder.build({ separator: ' | ' })}`);
  console.log(`   换行分隔: ${builder.build({ separator: '\\n' })}`);

  // 4. 质量标签控制
  console.log('\n✅ 质量标签控制:');
  console.log(`   包含质量标签: ${builder.build({ includeQualityTags: true })}`);
  console.log(`   不含质量标签: ${builder.build({ includeQualityTags: false })}`);

  console.log('\n' + '='.repeat(80));
}

// 主程序
console.log('\n🚀 开始演示...');

// 运行所有演示
runDemo();
featureShowcase();
performanceBenchmark();

console.log('\n🎉 演示完成！');
console.log('\n📋 总结:');
console.log('✅ 支持6大维度的prompt构建');
console.log('✅ 灵活的链式API设计');
console.log('✅ 多种输出格式支持');
console.log('✅ 高性能处理能力');
console.log('✅ 丰富的自定义选项');
console.log('\n感谢使用Prompt智能构建系统！🎬');
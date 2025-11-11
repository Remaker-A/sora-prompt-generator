/**
 * 完整Prompt vs 简化Prompt 对比演示
 */

console.log('🎬 Prompt生成系统 - 完整版 vs 简化版对比\n');
console.log('='.repeat(100));

// 完整版构建器
class CompletePromptBuilder {
  constructor() {
    this.components = {};
    this.customElements = [];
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
    this.customElements.push(element);
    return this;
  }

  build() {
    const sections = [];

    // 第一段：角色完整描述
    const characterDesc = this.buildDetailedCharacterDescription();
    if (characterDesc) sections.push(characterDesc);

    // 第二段：场景和动作描述
    const sceneActionDesc = this.buildSceneAndActionDescription();
    if (sceneActionDesc) sections.push(sceneActionDesc);

    // 第三段：光线和色彩描述
    const lightingDesc = this.buildDetailedLightingDescription();
    if (lightingDesc) sections.push(lightingDesc);

    // 第四段：镜头规格描述
    const cameraDesc = this.buildDetailedCameraDescription();
    if (cameraDesc) sections.push(cameraDesc);

    // 第五段：艺术风格和质量
    const styleDesc = this.buildDetailedStyleDescription();
    if (styleDesc) sections.push(styleDesc);

    // 第六段：自定义元素
    if (this.customElements.length > 0) {
      sections.push(this.customElements.join('. '));
    }

    return sections.filter(s => s.length > 0).join('\n\n');
  }

  buildDetailedCharacterDescription() {
    if (!this.components.character) return '';
    const parts = [];
    const char = this.components.character;

    if (char.age) parts.push(`A ${char.age}`);
    if (char.hair) {
      const hairParts = [];
      if (char.hair.style) hairParts.push(char.hair.style);
      if (char.hair.color) hairParts.push(char.hair.color);
      if (char.hair.texture) hairParts.push(char.hair.texture);
      if (hairParts.length > 0) parts.push(`with ${hairParts.join(' ')}`);
    }
    if (char.eyes) parts.push(char.eyes);
    if (char.signature && char.signature.length > 0) {
      parts.push(`wearing ${char.signature.join(', ')}`);
    }
    if (char.skin) parts.push(`She has ${char.skin}`);
    if (char.distinctiveFeatures && char.distinctiveFeatures.length > 0) {
      parts.push(char.distinctiveFeatures.join(', '));
    }
    if (char.clothing) parts.push(`Dressed in ${char.clothing}`);
    if (char.body) parts.push(char.body);

    return parts.join(', ') + '.';
  }

  buildSceneAndActionDescription() {
    const parts = [];
    if (this.components.actions && this.components.actions.length > 0) {
      parts.push(this.components.actions.join(', '));
    }
    if (this.components.scene) {
      parts.push(`in ${this.components.scene.type}`);
      if (this.components.scene.atmosphere?.timeOfDay) {
        parts.push(`during ${this.components.scene.atmosphere.timeOfDay}`);
        if (this.components.scene.atmosphere.timeSpecific) {
          parts.push(`(${this.components.scene.atmosphere.timeSpecific})`);
        }
      }
      if (this.components.scene.atmosphere?.keyObjects) {
        parts.push(`The scene has ${this.components.scene.atmosphere.keyObjects.join(', ')}`);
      }
      if (this.components.scene.atmosphere?.background) {
        parts.push(this.components.scene.atmosphere.background);
      }
    }
    return parts.join(' ') + '.';
  }

  buildDetailedLightingDescription() {
    if (!this.components.scene?.atmosphere?.lighting) return '';
    const parts = [];
    const lighting = this.components.scene.atmosphere.lighting;

    if (lighting.primary) parts.push(`${lighting.primary} creates`);
    if (lighting.quality) parts.push(lighting.quality);
    if (lighting.shadows) parts.push(`with ${lighting.shadows}`);
    if (lighting.colorTemperature) parts.push(`Color tone: ${lighting.colorTemperature}`);

    if (this.components.scene.atmosphere.weather) {
      const weather = this.components.scene.atmosphere.weather;
      const weatherParts = [];
      if (weather.condition) weatherParts.push(weather.condition);
      if (weather.sky) weatherParts.push(weather.sky);
      if (weather.clouds) weatherParts.push(weather.clouds);
      if (weatherParts.length > 0) parts.push(weatherParts.join(', '));
    }

    if (this.components.scene.atmosphere.colorPalette) {
      parts.push(`Color palette: ${this.components.scene.atmosphere.colorPalette}`);
    }

    return parts.join(' ') + '.';
  }

  buildDetailedCameraDescription() {
    if (!this.components.camera) return '';
    const parts = [];

    if (this.components.camera.shotType) parts.push(this.components.camera.shotType);
    if (this.components.camera.angle) parts.push(`from ${this.components.camera.angle}`);
    if (this.components.camera.movement) {
      parts.push(`${this.components.camera.movement} camera`);
    } else {
      parts.push('static camera');
    }
    if (this.components.camera.composition) parts.push(`${this.components.camera.composition} composition`);
    if (this.components.camera.depthOfField) parts.push(this.components.camera.depthOfField);

    return parts.join(', ') + '.';
  }

  buildDetailedStyleDescription() {
    if (!this.components.style) return '';
    const parts = [];

    if (this.components.style.artStyle) parts.push(this.components.style.artStyle);
    if (this.components.style.reference) parts.push(`${this.components.style.reference} inspired`);
    if (this.components.style.specifics && this.components.style.specifics.length > 0) {
      parts.push(`with ${this.components.style.specifics.join(', ')}`);
    }
    if (this.components.style.quality && this.components.style.quality.length > 0) {
      parts.push(this.components.style.quality.join(', '));
    }
    if (this.components.style.mood) parts.push(`${this.components.style.mood} mood`);

    return parts.join('. ') + '.';
  }
}

// 简化版构建器
class SimplePromptBuilder {
  constructor() {
    this.components = {};
  }

  setCharacter(character) {
    this.components.character = character;
    return this;
  }

  setScene(type) {
    this.components.scene = type;
    return this;
  }

  setActions(actions) {
    this.components.actions = actions;
    return this;
  }

  setStyle(style) {
    this.components.style = style;
    return this;
  }

  build() {
    const parts = [];

    if (this.components.style) parts.push(this.components.style);
    parts.push('high quality', 'detailed artwork');

    if (this.components.character) {
      if (this.components.character.age) parts.push(this.components.character.age);
      if (this.components.character.hair) parts.push(`${this.components.character.hair} hair`);
      if (this.components.character.eyes) parts.push(this.components.character.eyes);
    }

    if (this.components.scene) parts.push(this.components.scene);
    if (this.components.actions) parts.push(...this.components.actions);

    return parts.join(', ');
  }
}

// 测试数据
const testData = {
  character: {
    age: '16-year-old girl',
    hair: {
      color: 'jet black hair',
      style: 'long straight hair reaching her waist',
      texture: 'silky, glossy'
    },
    eyes: 'bright blue eyes',
    signature: [
      'silver star-shaped earrings',
      'red checkered scarf around neck'
    ],
    skin: 'fair smooth skin',
    distinctiveFeatures: ['small mole under left eye', 'dimples when smiling'],
    clothing: 'white cotton blouse with Peter Pan collar and navy blue pleated skirt',
    body: '160cm petite frame, slim delicate build'
  },
  scene: {
    type: 'school rooftop',
    atmosphere: {
      timeOfDay: 'late afternoon',
      timeSpecific: 'golden hour, around 4-5 PM',
      keyObjects: [
        'rusty chain-link fence',
        'old wooden bench',
        'potted plants'
      ],
      background: 'City skyline visible in background with distant mountains',
      lighting: {
        primary: 'Warm golden sunlight from the west',
        quality: 'soft, diffused lighting',
        shadows: 'long shadows stretching eastward',
        colorTemperature: 'warm 3500K golden tone'
      },
      weather: {
        condition: 'Clear sunny day',
        sky: 'partly cloudy sky with fluffy white clouds',
        clouds: 'clouds drifting slowly'
      },
      colorPalette: 'warm golden yellow and soft blue, nostalgic and peaceful'
    }
  },
  camera: {
    shotType: 'Full shot',
    angle: 'eye level',
    composition: 'rule of thirds',
    depthOfField: 'character in sharp focus, slightly soft background'
  },
  style: {
    artStyle: 'anime',
    reference: 'Studio Ghibli',
    specifics: [
      'hand-drawn aesthetic',
      'watercolor-like backgrounds',
      'soft line work'
    ],
    quality: [
      '4K resolution',
      'highly detailed',
      'professional animation quality'
    ],
    mood: 'nostalgic and peaceful'
  },
  actions: [
    'Standing still',
    'hands in pockets',
    'gazing peacefully at the sunset with a slight smile'
  ]
};

// 生成简化版本
console.log('\n📝 简化版本 Prompt (旧系统):\n');
console.log('='.repeat(100));

const simpleBuilder = new SimplePromptBuilder();
simpleBuilder
  .setCharacter({
    age: 'teenage girl',
    hair: 'black',
    eyes: 'blue eyes'
  })
  .setScene('classroom')
  .setActions(['thinking'])
  .setStyle('anime style');

const simplePrompt = simpleBuilder.build();
console.log(simplePrompt);
console.log('='.repeat(100));

const simpleWords = simplePrompt.split(/\s+/).length;
console.log(`\n📊 统计: ${simpleWords} 单词, ${simplePrompt.length} 字符\n`);

// 生成完整版本
console.log('\n📝 完整版本 Prompt (新系统):\n');
console.log('='.repeat(100));

const completeBuilder = new CompletePromptBuilder();
completeBuilder
  .setCharacter(testData.character)
  .setScene(testData.scene.type, testData.scene.atmosphere)
  .setCamera(testData.camera)
  .setStyle(testData.style)
  .setActions(testData.actions)
  .addCustomElement('Gentle spring atmosphere with occasional cherry blossom petals drifting by');

const completePrompt = completeBuilder.build();
console.log(completePrompt);
console.log('='.repeat(100));

const completeWords = completePrompt.split(/\s+/).length;
const completeChars = completePrompt.length;
const completeParagraphs = completePrompt.split('\n\n').length;

console.log(`\n📊 统计: ${completeWords} 单词, ${completeChars} 字符, ${completeParagraphs} 段落\n`);

// 对比分析
console.log('\n📈 对比分析:\n');
console.log('='.repeat(100));

const improvements = [
  {
    aspect: '单词数量',
    simple: simpleWords,
    complete: completeWords,
    improvement: `+${completeWords - simpleWords} (${((completeWords / simpleWords - 1) * 100).toFixed(0)}%)`
  },
  {
    aspect: '字符数量',
    simple: simplePrompt.length,
    complete: completeChars,
    improvement: `+${completeChars - simplePrompt.length} (${((completeChars / simplePrompt.length - 1) * 100).toFixed(0)}%)`
  },
  {
    aspect: '段落结构',
    simple: '单行',
    complete: `${completeParagraphs}段`,
    improvement: '更清晰'
  }
];

improvements.forEach(item => {
  console.log(`${item.aspect.padEnd(15)} | 简化版: ${String(item.simple).padEnd(10)} | 完整版: ${String(item.complete).padEnd(10)} | 提升: ${item.improvement}`);
});

console.log('\n✅ 包含的维度对比:\n');

const dimensions = [
  { name: '角色外貌', simple: '❌ 基础', complete: '✅ 详细（年龄、发型、眼睛、标志性特征、服装、体型）' },
  { name: '场景环境', simple: '❌ 简单', complete: '✅ 完整（位置、时间、物体、背景）' },
  { name: '光线色彩', simple: '❌ 无', complete: '✅ 详细（光源、质量、阴影、色温、天气、色彩调色板）' },
  { name: '镜头规格', simple: '❌ 无', complete: '✅ 完整（类型、角度、运动、构图、景深）' },
  { name: '艺术风格', simple: '❌ 基础', complete: '✅ 详细（风格、参考、细节、质量、情绪）' },
  { name: '动作表演', simple: '❌ 简单', complete: '✅ 详细（主动作、次要动作、表情）' }
];

dimensions.forEach(dim => {
  console.log(`${dim.name.padEnd(12)} | ${dim.simple.padEnd(15)} | ${dim.complete}`);
});

console.log('\n💡 关键改进:\n');
console.log('1. ✅ 角色标志性特征明确（银色星形耳环、红色格子围巾）');
console.log('2. ✅ 光线详细描述（暖金色阳光、柔和漫射、长阴影）');
console.log('3. ✅ 场景物体具体（生锈铁丝网、旧木凳、盆栽）');
console.log('4. ✅ 镜头规格完整（全景、平视、三分法构图、景深）');
console.log('5. ✅ 艺术风格清晰（吉卜力风格、手绘美学、水彩背景）');
console.log('6. ✅ 时间氛围准确（黄金时刻、下午4-5点、春天）');

console.log('\n🎯 生成质量预期:\n');
console.log('简化版本: 可能产生不一致的角色外观、模糊的场景、不稳定的风格');
console.log('完整版本: 高度一致的角色、清晰的场景、稳定的艺术风格、准确的光线和氛围');

console.log('\n' + '='.repeat(100));
console.log('🎉 对比演示完成！新系统生成的prompt更加完整、详细、专业！');
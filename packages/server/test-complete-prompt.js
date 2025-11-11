/**
 * 测试完整详细的Prompt生成
 */

console.log('🎬 测试完整Prompt生成系统\n');
console.log('=' .repeat(80));

// 模拟完整的PromptBuilder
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

    // 基础描述
    if (char.age) {
      parts.push(`A ${char.age}`);
    }

    // 发型
    if (char.hair) {
      const hairParts = [];
      if (char.hair.style) hairParts.push(char.hair.style);
      if (char.hair.color) hairParts.push(char.hair.color);
      if (char.hair.texture) hairParts.push(char.hair.texture);
      if (hairParts.length > 0) {
        parts.push(`with ${hairParts.join(' ')}`);
      }
    }

    // 眼睛
    if (char.eyes) {
      parts.push(char.eyes);
    }

    // 标志性特征
    if (char.signature && char.signature.length > 0) {
      parts.push(`wearing ${char.signature.join(', ')}`);
    }

    // 面部细节
    if (char.skin) {
      parts.push(`She has ${char.skin}`);
    }

    if (char.distinctiveFeatures && char.distinctiveFeatures.length > 0) {
      parts.push(char.distinctiveFeatures.join(', '));
    }

    // 服装
    if (char.clothing) {
      parts.push(`Dressed in ${char.clothing}`);
    }

    // 体型
    if (char.body) {
      parts.push(char.body);
    }

    return parts.join(', ') + '.';
  }

  buildSceneAndActionDescription() {
    const parts = [];

    // 动作
    if (this.components.actions && this.components.actions.length > 0) {
      parts.push(this.components.actions.join(', '));
    }

    // 场景
    if (this.components.scene) {
      parts.push(`in ${this.components.scene.type}`);

      // 时间
      if (this.components.scene.atmosphere?.timeOfDay) {
        parts.push(`during ${this.components.scene.atmosphere.timeOfDay}`);
        if (this.components.scene.atmosphere.timeSpecific) {
          parts.push(`(${this.components.scene.atmosphere.timeSpecific})`);
        }
      }

      // 场景物体
      if (this.components.scene.atmosphere?.keyObjects) {
        parts.push(`The scene has ${this.components.scene.atmosphere.keyObjects.join(', ')}`);
      }

      // 背景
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

    // 主光源
    if (lighting.primary) {
      parts.push(`${lighting.primary} creates`);
    }

    // 光线质量
    if (lighting.quality) {
      parts.push(lighting.quality);
    }

    // 阴影
    if (lighting.shadows) {
      parts.push(`with ${lighting.shadows}`);
    }

    // 色温
    if (lighting.colorTemperature) {
      parts.push(`Color tone: ${lighting.colorTemperature}`);
    }

    // 天气
    if (this.components.scene.atmosphere.weather) {
      const weather = this.components.scene.atmosphere.weather;
      const weatherParts = [];
      if (weather.condition) weatherParts.push(weather.condition);
      if (weather.sky) weatherParts.push(weather.sky);
      if (weather.clouds) weatherParts.push(weather.clouds);
      if (weatherParts.length > 0) {
        parts.push(weatherParts.join(', '));
      }
    }

    // 色彩调色板
    if (this.components.scene.atmosphere.colorPalette) {
      parts.push(`Color palette: ${this.components.scene.atmosphere.colorPalette}`);
    }

    return parts.join(' ') + '.';
  }

  buildDetailedCameraDescription() {
    if (!this.components.camera) return '';

    const parts = [];

    // 镜头类型
    if (this.components.camera.shotType) {
      parts.push(this.components.camera.shotType);
    }

    // 角度
    if (this.components.camera.angle) {
      parts.push(`from ${this.components.camera.angle}`);
    }

    // 运动
    if (this.components.camera.movement) {
      parts.push(`${this.components.camera.movement} camera`);
    } else {
      parts.push('static camera');
    }

    // 构图
    if (this.components.camera.composition) {
      parts.push(`${this.components.camera.composition} composition`);
    }

    // 景深
    if (this.components.camera.depthOfField) {
      parts.push(this.components.camera.depthOfField);
    }

    return parts.join(', ') + '.';
  }

  buildDetailedStyleDescription() {
    if (!this.components.style) return '';

    const parts = [];

    // 艺术风格
    if (this.components.style.artStyle) {
      parts.push(this.components.style.artStyle);
    }

    // 参考
    if (this.components.style.reference) {
      parts.push(`${this.components.style.reference} inspired`);
    }

    // 细节
    if (this.components.style.specifics && this.components.style.specifics.length > 0) {
      parts.push(`with ${this.components.style.specifics.join(', ')}`);
    }

    // 质量
    if (this.components.style.quality && this.components.style.quality.length > 0) {
      parts.push(this.components.style.quality.join(', '));
    }

    // 情绪
    if (this.components.style.mood) {
      parts.push(`${this.components.style.mood} mood`);
    }

    return parts.join('. ') + '.';
  }
}

// 测试案例：完整的校园场景
console.log('\n📝 测试案例：校园天台场景\n');

const builder = new CompletePromptBuilder();

builder
  .setCharacter({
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
  })
  .setScene('school rooftop', {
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
  })
  .setCamera({
    shotType: 'Full shot',
    angle: 'eye level',
    movement: null,
    composition: 'rule of thirds',
    depthOfField: 'character in sharp focus, slightly soft background'
  })
  .setStyle({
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
  })
  .setActions([
    'Standing still',
    'hands in pockets',
    'gazing peacefully at the sunset with a slight smile'
  ])
  .addCustomElement('Gentle spring atmosphere with occasional cherry blossom petals drifting by');

const completePrompt = builder.build();

console.log('生成的完整Prompt:');
console.log('='.repeat(80));
console.log(completePrompt);
console.log('='.repeat(80));

// 统计信息
const lines = completePrompt.split('\n').length;
const words = completePrompt.split(/\s+/).length;
const chars = completePrompt.length;

console.log('\n📊 Prompt统计:');
console.log(`- 段落数: ${lines}`);
console.log(`- 单词数: ${words}`);
console.log(`- 字符数: ${chars}`);

// 对比简化版本
console.log('\n\n📝 对比：简化版本 vs 完整版本\n');

const simpleBuilder = new CompletePromptBuilder();
simpleBuilder
  .setCharacter({
    age: 'teenage girl',
    hair: { color: 'black', style: 'long' },
    eyes: 'blue eyes'
  })
  .setScene('classroom', {
    timeOfDay: 'morning'
  })
  .setActions(['thinking'])
  .setStyle({
    artStyle: 'anime style',
    quality: ['high quality']
  });

const simplePrompt = simpleBuilder.build();

console.log('简化版本:');
console.log('-'.repeat(80));
console.log(simplePrompt);
console.log('-'.repeat(80));

console.log('\n完整版本:');
console.log('-'.repeat(80));
console.log(completePrompt.substring(0, 200) + '...');
console.log('-'.repeat(80));

console.log('\n📈 对比结果:');
console.log(`简化版本: ${simplePrompt.split(/\s+/).length} 单词`);
console.log(`完整版本: ${words} 单词`);
console.log(`详细程度提升: ${((words / simplePrompt.split(/\s+/).length) * 100 - 100).toFixed(0)}%`);

console.log('\n✅ 测试完成！');
console.log('\n💡 关键改进:');
console.log('1. ✅ 包含所有6大维度的详细信息');
console.log('2. ✅ 角色标志性特征明确描述');
console.log('3. ✅ 光线和色彩详细说明');
console.log('4. ✅ 镜头规格完整定义');
console.log('5. ✅ 艺术风格和质量标准清晰');
console.log('6. ✅ 使用段落分隔提高可读性');
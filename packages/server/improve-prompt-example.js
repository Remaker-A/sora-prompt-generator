/**
 * 改进Prompt示例 - 从简化版到完整版
 */

console.log('🎬 Prompt改进演示\n');
console.log('='.repeat(100));

// 原始简化prompt
const originalPrompt = 'realistic anime, high quality, detailed artwork, 18, blue eyes, gold long hair, in classroom, during night, thinking something, close-up, eye-level angle';

console.log('\n📝 原始Prompt (简化版):\n');
console.log('-'.repeat(100));
console.log(originalPrompt);
console.log('-'.repeat(100));
console.log(`统计: ${originalPrompt.split(/\s+/).length} 单词, ${originalPrompt.length} 字符\n`);

// 使用完整系统改进
class ImprovedPromptBuilder {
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

  setDialogue(dialogue) {
    this.components.dialogue = dialogue;
    return this;
  }

  setExpressions(expressions) {
    this.components.expressions = expressions;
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

    // 第二段：场景、动作和对话描述
    const sceneActionDesc = this.buildSceneActionDialogueDescription();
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

    // 第六段：表情变化和微表情
    const expressionDesc = this.buildExpressionDescription();
    if (expressionDesc) sections.push(expressionDesc);

    // 第七段：自定义元素
    if (this.customElements.length > 0) {
      sections.push(this.customElements.join('. '));
    }

    return sections.filter(s => s.length > 0).join('\n\n');
  }

  buildDetailedCharacterDescription() {
    if (!this.components.character) return '';
    const parts = [];
    const char = this.components.character;

    if (char.age) parts.push(`An ${char.age}-year-old`);
    if (char.gender) parts.push(char.gender);
    
    if (char.hair) {
      const hairParts = [];
      if (char.hair.style) hairParts.push(char.hair.style);
      if (char.hair.color) hairParts.push(char.hair.color);
      if (char.hair.texture) hairParts.push(char.hair.texture);
      if (hairParts.length > 0) parts.push(`with ${hairParts.join(' ')}`);
    }

    if (char.eyes) {
      parts.push(char.eyes);
    }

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

  buildSceneActionDialogueDescription() {
    const parts = [];

    // 动作
    if (this.components.actions && this.components.actions.length > 0) {
      parts.push(this.components.actions.join(', '));
    }

    // 对话
    if (this.components.dialogue) {
      const dialogue = this.components.dialogue;
      if (dialogue.language) {
        parts.push(`speaking in ${dialogue.language}`);
      }
      if (dialogue.text) {
        parts.push(`saying "${dialogue.text}"`);
      }
      if (dialogue.tone) {
        parts.push(`with ${dialogue.tone} tone`);
      }
      if (dialogue.lipSync) {
        parts.push('mouth moving naturally with speech');
      }
    }

    // 场景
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

    if (this.components.camera.shotType) {
      parts.push(this.components.camera.shotType);
      if (this.components.camera.description) {
        parts.push(`(${this.components.camera.description})`);
      }
    }

    if (this.components.camera.angle) parts.push(`from ${this.components.camera.angle}`);
    
    if (this.components.camera.movement) {
      parts.push(`${this.components.camera.movement} camera`);
    } else {
      parts.push('static camera');
    }

    if (this.components.camera.composition) parts.push(`${this.components.camera.composition} composition`);
    if (this.components.camera.depthOfField) parts.push(this.components.camera.depthOfField);
    if (this.components.camera.focus) parts.push(`focusing on ${this.components.camera.focus}`);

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

  buildExpressionDescription() {
    if (!this.components.expressions) return '';
    const parts = [];
    const expr = this.components.expressions;

    parts.push('Facial expressions and micro-expressions:');

    if (expr.initial) {
      parts.push(`Starting with ${expr.initial}`);
    }

    if (expr.transitions && expr.transitions.length > 0) {
      const transitionDesc = expr.transitions.map((t, i) => 
        `${i + 1}) ${t.from} gradually transitioning to ${t.to} (${t.duration})`
      ).join(', ');
      parts.push(`Expression changes: ${transitionDesc}`);
    }

    if (expr.microExpressions && expr.microExpressions.length > 0) {
      parts.push(`Subtle micro-expressions: ${expr.microExpressions.join(', ')}`);
    }

    if (expr.eyeMovement) {
      parts.push(`Eye movement: ${expr.eyeMovement}`);
    }

    if (expr.mouthMovement) {
      parts.push(`Mouth movement: ${expr.mouthMovement}`);
    }

    return parts.join('. ') + '.';
  }
}

// 构建改进后的完整prompt
console.log('\n📝 改进后的完整Prompt:\n');
console.log('='.repeat(100));

const improvedBuilder = new ImprovedPromptBuilder();

improvedBuilder
  .setCharacter({
    age: 18,
    gender: 'young woman',
    hair: {
      color: 'golden blonde hair',
      style: 'long flowing hair reaching mid-back',
      texture: 'silky, shimmering'
    },
    eyes: 'bright blue eyes with expressive gaze',
    signature: [
      'delicate silver necklace',
      'small pearl earrings'
    ],
    skin: 'fair porcelain skin with natural blush',
    distinctiveFeatures: [
      'long eyelashes',
      'gentle facial features',
      'graceful neck'
    ],
    clothing: 'white school uniform blouse with navy blue ribbon tie and pleated skirt',
    body: 'slender build, elegant posture'
  })
  .setScene('classroom', {
    timeOfDay: 'night',
    timeSpecific: 'late evening, around 8-9 PM',
    keyObjects: [
      'wooden desks arranged in rows',
      'blackboard with chalk writings',
      'window showing dark night sky',
      'fluorescent ceiling lights',
      'textbooks on desk'
    ],
    background: 'Empty classroom with moonlight streaming through windows',
    lighting: {
      primary: 'Soft fluorescent lighting from ceiling',
      quality: 'cool, even illumination',
      shadows: 'gentle shadows under desk',
      colorTemperature: 'cool 5000K white light mixed with warm moonlight'
    },
    weather: {
      condition: 'Clear night',
      sky: 'dark starry sky visible through window'
    },
    colorPalette: 'cool blues and whites with warm accent from moonlight, contemplative and serene'
  })
  .setCamera({
    shotType: 'Close-up',
    description: 'head and shoulders, face fills 70% of frame',
    angle: 'eye level',
    movement: null,
    composition: 'rule of thirds with face slightly off-center',
    depthOfField: 'shallow depth of field, face in sharp focus, background softly blurred',
    focus: 'character\'s face and eyes'
  })
  .setStyle({
    artStyle: 'realistic anime',
    reference: 'Makoto Shinkai',
    specifics: [
      'photorealistic lighting',
      'detailed facial features',
      'cinematic color grading',
      'subtle skin texture',
      'realistic hair rendering'
    ],
    quality: [
      '4K resolution',
      'highly detailed',
      'professional animation quality',
      'smooth gradients',
      'no artifacts'
    ],
    mood: 'contemplative and introspective'
  })
  .setActions([
    'Sitting at desk',
    'leaning slightly forward',
    'thinking deeply',
    'occasionally glancing down at textbook'
  ])
  .setDialogue({
    language: 'Japanese',
    text: 'どうしよう... これは難しいな',
    tone: 'soft, thoughtful, slightly worried',
    lipSync: true
  })
  .setExpressions({
    initial: 'thoughtful, slightly furrowed brow',
    transitions: [
      {
        from: 'concentrated thinking',
        to: 'slight concern',
        duration: '2 seconds'
      },
      {
        from: 'slight concern',
        to: 'gentle realization',
        duration: '3 seconds'
      },
      {
        from: 'gentle realization',
        to: 'soft smile of understanding',
        duration: '2 seconds'
      }
    ],
    microExpressions: [
      'eyes widening slightly when realizing something',
      'lips parting gently before speaking',
      'eyebrows relaxing as understanding dawns',
      'subtle head tilt when pondering'
    ],
    eyeMovement: 'eyes moving from textbook to middle distance, then back down, showing thought process',
    mouthMovement: 'lips moving naturally with Japanese speech, subtle expressions between words'
  })
  .addCustomElement('Quiet nighttime atmosphere with only sound of her voice and distant city ambiance')
  .addCustomElement('Moonlight creating a gentle rim light on her hair')
  .addCustomElement('Dust particles visible in the light beams');

const improvedPrompt = improvedBuilder.build();
console.log(improvedPrompt);
console.log('='.repeat(100));

const improvedWords = improvedPrompt.split(/\s+/).length;
const improvedChars = improvedPrompt.length;
const improvedParagraphs = improvedPrompt.split('\n\n').length;

console.log(`\n📊 统计: ${improvedWords} 单词, ${improvedChars} 字符, ${improvedParagraphs} 段落\n`);

// 对比分析
console.log('\n📈 改进对比:\n');
console.log('='.repeat(100));

const originalWords = originalPrompt.split(/\s+/).length;

console.log(`单词数量     | 原始: ${originalWords.toString().padEnd(10)} | 改进: ${improvedWords.toString().padEnd(10)} | 提升: +${improvedWords - originalWords} (${((improvedWords / originalWords - 1) * 100).toFixed(0)}%)`);
console.log(`字符数量     | 原始: ${originalPrompt.length.toString().padEnd(10)} | 改进: ${improvedChars.toString().padEnd(10)} | 提升: +${improvedChars - originalPrompt.length} (${((improvedChars / originalPrompt.length - 1) * 100).toFixed(0)}%)`);
console.log(`段落结构     | 原始: 单行        | 改进: ${improvedParagraphs}段        | 提升: 更清晰`);

console.log('\n✅ 新增的关键元素:\n');

const newFeatures = [
  '✅ 日语对话: "どうしよう... これは難しいな" (该怎么办... 这真难啊)',
  '✅ 对话语气: 柔和、深思、略带担忧',
  '✅ 唇形同步: 嘴部自然配合日语发音',
  '✅ 表情变化序列: 专注思考 → 轻微担忧 → 温和领悟 → 理解的微笑',
  '✅ 微表情细节: 眼睛微微睁大、嘴唇轻启、眉毛放松、头部微倾',
  '✅ 眼神运动: 从课本到远方再回到课本，展现思考过程',
  '✅ 嘴部运动: 嘴唇随日语自然移动，词语间的细微表情',
  '✅ 角色完整描述: 年龄、发型、眼睛、标志性特征、服装、体型',
  '✅ 场景详细信息: 教室物体、夜晚氛围、月光、窗外景色',
  '✅ 光线系统: 荧光灯 + 月光混合，色温5000K',
  '✅ 镜头规格: 特写、浅景深、面部占70%画面',
  '✅ 艺术风格: 新海诚风格、写实光线、电影级调色',
  '✅ 环境氛围: 安静的夜晚、远处城市环境音、月光边缘光',
  '✅ 细节元素: 光束中的尘埃粒子'
];

newFeatures.forEach(feature => console.log(feature));

console.log('\n🎯 预期生成效果:\n');
console.log('原始版本: 基础的角色和场景，缺少细节和动态');
console.log('改进版本: 完整的角色、详细的场景、自然的日语对话、丰富的表情变化、');
console.log('          专业的光线设置、精确的镜头规格、电影级的艺术风格');

console.log('\n💡 关键改进点:\n');
console.log('1. 🗣️  添加日语对话和自然的唇形同步');
console.log('2. 😊  详细的表情变化序列（4个阶段转换）');
console.log('3. 👁️  微表情和眼神运动的精确描述');
console.log('4. 💡  复杂的光线系统（荧光灯+月光）');
console.log('5. 🎬  专业的镜头规格和构图');
console.log('6. 🎨  新海诚风格的写实渲染');
console.log('7. 🌙  夜晚氛围和环境细节');

console.log('\n' + '='.repeat(100));
console.log('🎉 Prompt改进完成！从简化版升级为专业级完整prompt！');
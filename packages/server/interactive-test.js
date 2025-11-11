/**
 * 交互式Prompt构建系统演示
 */

const readline = require('readline');

// 创建交互界面
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 模拟的简化构建系统
class InteractivePromptBuilder {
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

  setCharacterAge(age) {
    this.components.character.age = age;
    return this;
  }

  setCharacterHair(color, style) {
    this.components.character.hair = { color, style };
    return this;
  }

  setCharacterEyes(color) {
    this.components.character.eyeColor = color;
    return this;
  }

  setScene(type, timeOfDay) {
    this.components.scene = { type, timeOfDay };
    return this;
  }

  setCamera(shotType, angle) {
    this.components.camera = { shotType, angle };
    return this;
  }

  setStyle(artStyle) {
    this.components.style = { artStyle };
    return this;
  }

  addAction(action) {
    this.components.actions.push(action);
    return this;
  }

  addCustomElement(element) {
    this.components.customElements.push(element);
    return this;
  }

  build() {
    const parts = [];

    // 风格
    if (this.components.style.artStyle) {
      parts.push(this.components.style.artStyle);
    }

    // 质量标签
    parts.push('high quality', 'detailed artwork');

    // 角色
    if (this.components.character.age) {
      const ageMap = {
        'teen': 'teenager',
        'young_adult': 'young adult',
        'adult': 'mature adult'
      };
      parts.push(ageMap[this.components.character.age] || this.components.character.age);
    }

    if (this.components.character.eyeColor) {
      parts.push(`${this.components.character.eyeColor} eyes`);
    }

    if (this.components.character.hair) {
      parts.push(`${this.components.character.hair.color} ${this.components.character.hair.style} hair`);
    }

    // 场景
    if (this.components.scene.type) {
      parts.push(`in ${this.components.scene.type}`);
    }

    if (this.components.scene.timeOfDay) {
      parts.push(`during ${this.components.scene.timeOfDay}`);
    }

    // 动作
    if (this.components.actions.length > 0) {
      parts.push(this.components.actions.join(', '));
    }

    // 镜头
    if (this.components.camera.shotType) {
      parts.push(this.components.camera.shotType);
    }

    if (this.components.camera.angle) {
      parts.push(`${this.components.camera.angle} angle`);
    }

    // 自定义元素
    if (this.components.customElements.length > 0) {
      parts.push(...this.components.customElements);
    }

    return parts.filter(p => p).join(', ');
  }

  getComponents() {
    return JSON.stringify(this.components, null, 2);
  }
}

// 预设场景
const presets = {
  '1': {
    name: '校园青春',
    setup: (builder) => builder
      .setCharacterAge('teen')
      .setCharacterHair('black', 'long')
      .setCharacterEyes('brown')
      .setScene('classroom', 'morning')
      .setCamera('medium shot', 'eye level')
      .setStyle('anime style')
      .addAction('thinking')
      .addAction('looking out window')
  },
  '2': {
    name: '都市夜景',
    setup: (builder) => builder
      .setCharacterAge('young_adult')
      .setCharacterHair('blonde', 'short')
      .setCharacterEyes('blue')
      .setScene('city street', 'night')
      .setCamera('full shot', 'low angle')
      .setStyle('realistic anime')
      .addAction('walking')
      .addAction('looking around')
  },
  '3': {
    name: '温馨家庭',
    setup: (builder) => builder
      .setCharacterAge('adult')
      .setCharacterHair('brown', 'medium')
      .setCharacterEyes('green')
      .setScene('living room', 'afternoon')
      .setCamera('close-up', 'eye level')
      .setStyle('Studio Ghibli style')
      .addAction('reading')
      .addAction('smiling')
  }
};

function showMenu() {
  console.log('\n🎬 Prompt智能构建系统 - 交互式演示');
  console.log('=====================================');
  console.log('1. 使用预设场景');
  console.log('2. 自定义构建');
  console.log('3. 查看系统信息');
  console.log('4. 性能测试');
  console.log('0. 退出');
  console.log('=====================================');
}

function showPresets() {
  console.log('\n📋 预设场景:');
  Object.entries(presets).forEach(([key, preset]) => {
    console.log(`${key}. ${preset.name}`);
  });
}

function showSystemInfo() {
  console.log('\n🔧 系统信息:');
  console.log('- 版本: 1.0.0');
  console.log('- 支持的角色年龄: teen, young_adult, adult');
  console.log('- 支持的发色: black, brown, blonde, red');
  console.log('- 支持的发型: long, short, medium');
  console.log('- 支持的眼色: brown, blue, green, hazel');
  console.log('- 支持的场景: classroom, city street, living room, park');
  console.log('- 支持的时间: morning, afternoon, evening, night');
  console.log('- 支持的镜头: close-up, medium shot, full shot, wide shot');
  console.log('- 支持的角度: eye level, low angle, high angle');
  console.log('- 支持的风格: anime style, realistic anime, Studio Ghibli style');
}

async function performanceTest() {
  console.log('\n⚡ 性能测试中...');
  
  const builder = new InteractivePromptBuilder();
  const iterations = 10000;
  
  const startTime = Date.now();
  
  for (let i = 0; i < iterations; i++) {
    builder.reset()
      .setCharacterAge('teen')
      .setCharacterHair('black', 'long')
      .setCharacterEyes('brown')
      .setScene('classroom', 'morning')
      .setCamera('medium shot', 'eye level')
      .setStyle('anime style')
      .addAction('thinking')
      .build();
  }
  
  const endTime = Date.now();
  const totalTime = endTime - startTime;
  const avgTime = totalTime / iterations;
  
  console.log(`\n📊 性能测试结果:`);
  console.log(`- 生成数量: ${iterations.toLocaleString()} 个prompt`);
  console.log(`- 总耗时: ${totalTime}ms`);
  console.log(`- 平均耗时: ${avgTime.toFixed(4)}ms`);
  console.log(`- 吞吐量: ${Math.round(1000 / avgTime).toLocaleString()} prompts/秒`);
}

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function customBuild() {
  console.log('\n🎨 自定义构建模式');
  console.log('按回车跳过可选项\n');
  
  const builder = new InteractivePromptBuilder();
  
  // 角色设置
  const age = await ask('角色年龄 (teen/young_adult/adult): ');
  if (age) builder.setCharacterAge(age);
  
  const hairColor = await ask('发色 (black/brown/blonde/red): ');
  const hairStyle = await ask('发型 (long/short/medium): ');
  if (hairColor && hairStyle) builder.setCharacterHair(hairColor, hairStyle);
  
  const eyeColor = await ask('眼色 (brown/blue/green/hazel): ');
  if (eyeColor) builder.setCharacterEyes(eyeColor);
  
  // 场景设置
  const sceneType = await ask('场景类型 (classroom/city street/living room/park): ');
  const timeOfDay = await ask('时间 (morning/afternoon/evening/night): ');
  if (sceneType) builder.setScene(sceneType, timeOfDay);
  
  // 镜头设置
  const shotType = await ask('镜头类型 (close-up/medium shot/full shot/wide shot): ');
  const angle = await ask('镜头角度 (eye level/low angle/high angle): ');
  if (shotType) builder.setCamera(shotType, angle);
  
  // 风格设置
  const artStyle = await ask('艺术风格 (anime style/realistic anime/Studio Ghibli style): ');
  if (artStyle) builder.setStyle(artStyle);
  
  // 动作设置
  console.log('\n添加动作 (输入空行结束):');
  while (true) {
    const action = await ask('动作: ');
    if (!action) break;
    builder.addAction(action);
  }
  
  // 自定义元素
  console.log('\n添加自定义元素 (输入空行结束):');
  while (true) {
    const element = await ask('自定义元素: ');
    if (!element) break;
    builder.addCustomElement(element);
  }
  
  // 生成结果
  console.log('\n🎯 生成结果:');
  console.log('='.repeat(60));
  console.log(builder.build());
  console.log('='.repeat(60));
  
  // 显示组件详情
  const showDetails = await ask('\n显示详细组件信息? (y/n): ');
  if (showDetails.toLowerCase() === 'y') {
    console.log('\n📋 组件详情:');
    console.log(builder.getComponents());
  }
}

async function main() {
  console.log('🎬 欢迎使用Prompt智能构建系统！');
  
  while (true) {
    showMenu();
    const choice = await ask('\n请选择操作: ');
    
    switch (choice) {
      case '1':
        showPresets();
        const presetChoice = await ask('\n选择预设 (1-3): ');
        if (presets[presetChoice]) {
          const builder = new InteractivePromptBuilder();
          presets[presetChoice].setup(builder);
          
          console.log(`\n🎯 ${presets[presetChoice].name} 场景生成结果:`);
          console.log('='.repeat(60));
          console.log(builder.build());
          console.log('='.repeat(60));
        } else {
          console.log('❌ 无效选择');
        }
        break;
        
      case '2':
        await customBuild();
        break;
        
      case '3':
        showSystemInfo();
        break;
        
      case '4':
        await performanceTest();
        break;
        
      case '0':
        console.log('\n👋 感谢使用！再见！');
        rl.close();
        return;
        
      default:
        console.log('❌ 无效选择，请重试');
    }
    
    await ask('\n按回车继续...');
  }
}

// 启动程序
main().catch(console.error);
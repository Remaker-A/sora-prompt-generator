/**
 * 交互式Prompt构建系统测试脚本
 */

import { PromptBuilder } from '../prompt/PromptBuilder';
import { ElementLibrary } from '../prompt/ElementLibrary';
import { TemplateSystem } from '../prompt/TemplateSystem';

// 测试数据集
const testScenarios = [
  {
    name: '校园青春场景',
    description: '高中女生在教室里思考',
    character: {
      face: {
        age: 'teen',
        faceShape: 'oval',
        eyeColor: 'brown',
        eyeShape: 'almond',
        eyebrows: 'natural',
        nose: 'small',
        mouth: 'small',
        skin: 'fair',
        distinctiveFeatures: ['gentle smile']
      },
      hair: {
        color: 'black',
        style: 'long',
        texture: 'straight'
      },
      body: {
        height: 'average',
        build: 'slim',
        posture: 'upright'
      },
      signature: ['school uniform', 'gentle expression']
    },
    scene: {
      type: 'classroom',
      atmosphere: {
        timeOfDay: 'morning',
        weather: {
          condition: 'clear',
          sky: 'blue',
          visibility: 'clear'
        },
        lighting: {
          primary: 'natural',
          quality: 'soft',
          shadows: 'gentle',
          contrast: 'medium',
          colorTemperature: 'warm'
        },
        ambiance: ['peaceful', 'quiet']
      }
    },
    camera: {
      shotType: { name: 'medium shot', description: 'waist up' },
      angle: { vertical: 'eye level', horizontal: 'center' },
      movement: { type: 'static' }
    },
    style: {
      artStyle: {
        primary: 'anime style',
        reference: 'Studio Ghibli',
        specifics: ['highly detailed'],
        quality: ['high quality', '4K']
      },
      mood: {
        overall: 'peaceful',
        emotional: 'contemplative',
        energy: 'low',
        colorMood: { primary: 'warm', secondary: 'soft' }
      }
    },
    actions: ['thinking', 'looking out window']
  },
  {
    name: '都市夜景场景',
    description: '年轻女性在城市夜晚漫步',
    character: {
      face: {
        age: 'youngAdult',
        faceShape: 'heart',
        eyeColor: 'blue',
        eyeShape: 'upturned',
        eyebrows: 'arched',
        nose: 'straight',
        mouth: 'medium',
        skin: 'pale',
        distinctiveFeatures: ['confident expression']
      },
      hair: {
        color: 'blonde',
        style: 'medium',
        texture: 'wavy'
      },
      body: {
        height: 'tall',
        build: 'athletic',
        posture: 'confident'
      },
      signature: ['fashionable outfit', 'confident stride']
    },
    scene: {
      type: 'urban',
      atmosphere: {
        timeOfDay: 'night',
        weather: {
          condition: 'clear',
          sky: 'dark',
          visibility: 'good'
        },
        lighting: {
          primary: 'artificial',
          quality: 'dramatic',
          shadows: 'strong',
          contrast: 'high',
          colorTemperature: 'cool'
        },
        ambiance: ['bustling', 'energetic']
      }
    },
    camera: {
      shotType: { name: 'full shot', description: 'entire figure' },
      angle: { vertical: 'low angle', horizontal: 'center' },
      movement: { type: 'tracking' }
    },
    style: {
      artStyle: {
        primary: 'realistic anime',
        reference: 'Makoto Shinkai',
        specifics: ['cinematic', 'detailed backgrounds'],
        quality: ['ultra high quality', '8K']
      },
      mood: {
        overall: 'dynamic',
        emotional: 'confident',
        energy: 'high',
        colorMood: { primary: 'cool', secondary: 'neon' }
      }
    },
    actions: ['walking', 'looking around']
  }
];

function runTest() {
  console.log('🎬 Prompt智能构建系统详细测试\n');
  
  testScenarios.forEach((scenario, index) => {
    console.log(`=== 场景 ${index + 1}: ${scenario.name} ===`);
    console.log(`描述: ${scenario.description}\n`);
    
    // 创建构建器
    const builder = new PromptBuilder();
    
    // 设置各个组件
    builder
      .setCharacter(scenario.character)
      .setScene(scenario.scene.type, scenario.scene.atmosphere)
      .setCamera(scenario.camera)
      .setStyle(scenario.style)
      .setActions(scenario.actions);
    
    // 测试不同的构建选项
    console.log('📝 默认构建:');
    const defaultPrompt = builder.build();
    console.log(defaultPrompt);
    console.log();
    
    console.log('🎨 包含技术规格:');
    const technicalPrompt = builder.build({
      includeTechnicalSpecs: true,
      separator: ' | '
    });
    console.log(technicalPrompt);
    console.log();
    
    // 测试元素提取
    console.log('🔍 元素分析:');
    const characterElements = ElementLibrary.getCharacterAppearanceElements(scenario.character);
    console.log(`角色元素 (${characterElements.length}个):`, characterElements.slice(0, 5).join(', ') + '...');
    
    const sceneElements = ElementLibrary.getSceneElements(scenario.scene.type, scenario.scene.atmosphere);
    console.log(`场景元素 (${sceneElements.length}个):`, sceneElements.slice(0, 3).join(', ') + '...');
    
    const styleElements = ElementLibrary.getStyleElements(scenario.style);
    console.log(`风格元素 (${styleElements.length}个):`, styleElements.slice(0, 3).join(', ') + '...');
    
    console.log('\n' + '='.repeat(80) + '\n');
  });
  
  // 模板系统测试
  console.log('🏗️ 模板系统测试');
  
  const templates = Object.keys(TemplateSystem.TEMPLATES);
  console.log(`可用模板 (${templates.length}个):`, templates.join(', '));
  
  // 测试模板建议
  const suggestions = TemplateSystem.suggestTemplates({
    hasCharacter: true,
    hasScene: true,
    hasAction: true,
    hasCamera: true
  });
  
  console.log(`\n推荐模板 (${suggestions.length}个):`);
  suggestions.forEach(template => {
    console.log(`- ${template.name}: ${template.example.substring(0, 50)}...`);
  });
  
  // 性能基准测试
  console.log('\n⚡ 性能基准测试');
  
  const iterations = 100;
  const startTime = process.hrtime.bigint();
  
  for (let i = 0; i < iterations; i++) {
    const perfBuilder = new PromptBuilder();
    perfBuilder
      .setCharacter(testScenarios[0].character)
      .setScene(testScenarios[0].scene.type, testScenarios[0].scene.atmosphere)
      .setCamera(testScenarios[0].camera)
      .setStyle(testScenarios[0].style)
      .setActions(testScenarios[0].actions)
      .build();
  }
  
  const endTime = process.hrtime.bigint();
  const totalTimeMs = Number(endTime - startTime) / 1_000_000;
  const avgTimeMs = totalTimeMs / iterations;
  
  console.log(`生成 ${iterations} 个prompt:`);
  console.log(`总耗时: ${totalTimeMs.toFixed(2)}ms`);
  console.log(`平均耗时: ${avgTimeMs.toFixed(3)}ms`);
  console.log(`吞吐量: ${(1000 / avgTimeMs).toFixed(0)} prompts/秒`);
  
  console.log('\n✅ 测试完成！');
}

// 如果直接运行此脚本
if (require.main === module) {
  runTest();
}

export { runTest };
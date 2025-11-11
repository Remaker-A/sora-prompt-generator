#!/usr/bin/env node

/**
 * Prompt智能构建系统命令行测试脚本
 */

import { PromptBuilder } from '../prompt/PromptBuilder';
import { ElementLibrary } from '../prompt/ElementLibrary';
import { TemplateSystem } from '../prompt/TemplateSystem';
import { CharacterAppearance, SceneAtmosphere, CameraSpecification, StyleAndMood } from '../types/prompt';

console.log('🚀 Prompt智能构建系统测试开始...\n');

// 测试1: 基础构建器功能
console.log('=== 测试1: 基础PromptBuilder功能 ===');

const builder = new PromptBuilder();

// 设置角色
const character: Partial<CharacterAppearance> = {
  face: {
    age: 'teen',
    faceShape: 'oval',
    eyeColor: 'blue',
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
  signature: ['school uniform', 'gentle expression', 'long black hair']
};

// 设置场景
const atmosphere: Partial<SceneAtmosphere> = {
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
};

// 设置镜头
const camera: Partial<CameraSpecification> = {
  shotType: {
    name: 'medium shot',
    description: 'waist up framing'
  },
  angle: {
    vertical: 'eye level',
    horizontal: 'center'
  },
  movement: {
    type: 'static'
  }
};

// 设置风格
const style: Partial<StyleAndMood> = {
  artStyle: {
    primary: 'anime style',
    reference: 'Studio Ghibli',
    specifics: ['highly detailed', 'soft colors'],
    quality: ['high quality', '4K', 'masterpiece']
  },
  mood: {
    overall: 'peaceful',
    emotional: 'calm',
    energy: 'low',
    colorMood: {
      primary: 'warm',
      secondary: 'soft'
    }
  }
};

builder
  .setCharacter(character)
  .setScene('classroom', atmosphere)
  .setCamera(camera)
  .setStyle(style)
  .setActions(['thinking', 'looking out window'])
  .addCustomElement('cinematic lighting');

const prompt1 = builder.build({
  useNaturalLanguage: false,
  includeQualityTags: true,
  includeTechnicalSpecs: false,
  separator: ', '
});

console.log('生成的Prompt:');
console.log(prompt1);
console.log();

// 测试2: 模板系统
console.log('=== 测试2: 模板系统功能 ===');

// 获取所有可用模板
const allTemplates = Object.keys(TemplateSystem.TEMPLATES);
console.log('可用模板:', allTemplates.join(', '));

// 测试角色介绍模板
const characterTemplate = TemplateSystem.getTemplate('characterIntroduction');
if (characterTemplate) {
  console.log('\n角色介绍模板结构:');
  console.log(JSON.stringify(characterTemplate.structure, null, 2));
  
  const templateVariables = {
    character_description: 'A teenage girl',
    appearance_details: 'with long black hair and blue eyes',
    clothing_description: 'wearing school uniform',
    action_description: 'standing in classroom'
  };
  
  const templateResult = TemplateSystem.fillTemplate(characterTemplate, templateVariables);
  console.log('\n模板填充结果:');
  console.log(templateResult);
}

// 测试3: 使用模板构建
console.log('\n=== 测试3: 使用模板构建 ===');

builder.reset();
builder
  .setCharacter(character)
  .setScene('classroom', atmosphere)
  .setCamera(camera)
  .setStyle(style);

const prompt2 = builder.build({
  template: 'completeScene',
  includeQualityTags: true
});

console.log('使用完整场景模板生成的Prompt:');
console.log(prompt2);
console.log();

// 测试4: ElementLibrary功能
console.log('=== 测试4: ElementLibrary功能 ===');

const characterElements = ElementLibrary.getCharacterAppearanceElements(character);
console.log('角色元素提取结果:');
console.log(characterElements);

const sceneElements = ElementLibrary.getSceneElements('classroom', atmosphere);
console.log('\n场景元素提取结果:');
console.log(sceneElements);

const cameraElements = ElementLibrary.getCameraElements(camera);
console.log('\n镜头元素提取结果:');
console.log(cameraElements);

const styleElements = ElementLibrary.getStyleElements(style);
console.log('\n风格元素提取结果:');
console.log(styleElements);

const actionElements = ElementLibrary.getActionElements(['thinking', 'smiling']);
console.log('\n动作元素提取结果:');
console.log(actionElements);

// 测试5: 模板建议功能
console.log('\n=== 测试5: 模板建议功能 ===');

const suggestions = TemplateSystem.suggestTemplates({
  hasCharacter: true,
  hasScene: true,
  hasAction: true,
  hasCamera: true
});

console.log('推荐的模板:');
suggestions.forEach(template => {
  console.log(`- ${template.name} (${template.category}): ${template.example}`);
});

// 测试6: 不同场景类型测试
console.log('\n=== 测试6: 不同场景类型测试 ===');

const scenarios = [
  {
    name: '对话场景',
    scene: 'classroom',
    actions: ['talking', 'listening'],
    camera: { shotType: { name: 'medium shot', description: '' }, angle: { vertical: 'eye level', horizontal: 'center' } }
  },
  {
    name: '动作场景', 
    scene: 'playground',
    actions: ['running', 'jumping'],
    camera: { shotType: { name: 'full shot', description: '' }, angle: { vertical: 'low angle', horizontal: 'center' } }
  },
  {
    name: '情感场景',
    scene: 'bedroom',
    actions: ['crying', 'thinking'],
    camera: { shotType: { name: 'close-up shot', description: '' }, angle: { vertical: 'eye level', horizontal: 'center' } }
  }
];

scenarios.forEach(scenario => {
  console.log(`\n${scenario.name}:`);
  
  const testBuilder = new PromptBuilder();
  testBuilder
    .setCharacter(character)
    .setScene(scenario.scene, atmosphere)
    .setCamera(scenario.camera as Partial<CameraSpecification>)
    .setStyle(style)
    .setActions(scenario.actions);
  
  const result = testBuilder.build();
  console.log(result);
});

// 测试7: 错误处理
console.log('\n=== 测试7: 错误处理测试 ===');

try {
  const invalidTemplate = TemplateSystem.getTemplate('nonexistent');
  console.log('不存在的模板:', invalidTemplate);
} catch (error) {
  console.log('错误处理正常:', error);
}

try {
  const emptyBuilder = new PromptBuilder();
  const emptyResult = emptyBuilder.build();
  console.log('空构建器结果:', emptyResult || '(空字符串)');
} catch (error) {
  console.log('空构建器错误:', error);
}

// 测试8: 性能测试
console.log('\n=== 测试8: 性能测试 ===');

const startTime = Date.now();
const iterations = 1000;

for (let i = 0; i < iterations; i++) {
  const perfBuilder = new PromptBuilder();
  perfBuilder
    .setCharacter(character)
    .setScene('classroom', atmosphere)
    .setCamera(camera)
    .setStyle(style)
    .setActions(['thinking'])
    .build();
}

const endTime = Date.now();
const avgTime = (endTime - startTime) / iterations;

console.log(`生成${iterations}个prompt耗时: ${endTime - startTime}ms`);
console.log(`平均每个prompt耗时: ${avgTime.toFixed(2)}ms`);

console.log('\n✅ 所有测试完成！');
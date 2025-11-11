/**
 * Prompt输入解析器
 * 解析用户的简单描述，提取关键元素
 */

import { SimplePromptInput, ParsedPromptElements } from './InputMode';

export class PromptInputParser {
  // 关键词字典
  private static readonly KEYWORDS = {
    // 性别
    gender: {
      female: ['女孩', '女生', '女性', '少女', 'girl', 'woman', 'female'],
      male: ['男孩', '男生', '男性', '少年', 'boy', 'man', 'male']
    },
    
    // 年龄
    age: {
      child: ['小孩', '儿童', 'child', 'kid'],
      teen: ['少女', '少年', '高中生', 'teenager', 'teen'],
      youngAdult: ['年轻', 'young', '青年'],
      adult: ['成年', '大人', 'adult'],
      elderly: ['老人', '长者', 'elderly', 'senior']
    },

    // 发型
    hair: {
      long: ['长发', 'long hair'],
      short: ['短发', 'short hair'],
      medium: ['中长发', 'medium hair'],
      ponytail: ['马尾', 'ponytail'],
      twintails: ['双马尾', 'twin tails', 'pigtails']
    },

    // 发色
    hairColor: {
      black: ['黑发', 'black hair'],
      brown: ['棕发', 'brown hair'],
      blonde: ['金发', 'blonde hair', 'golden hair'],
      red: ['红发', 'red hair'],
      blue: ['蓝发', 'blue hair'],
      pink: ['粉发', 'pink hair']
    },

    // 服装
    clothing: {
      dress: ['裙子', '长裙', '短裙', 'dress', 'skirt'],
      uniform: ['制服', '校服', 'uniform'],
      casual: ['休闲', 'casual'],
      formal: ['正装', 'formal']
    },

    // 动作
    actions: {
      walking: ['走', '行走', '漫步', 'walking', 'walk'],
      running: ['跑', '奔跑', 'running', 'run'],
      sitting: ['坐', '坐着', 'sitting', 'sit'],
      standing: ['站', '站立', 'standing', 'stand'],
      thinking: ['思考', '想', 'thinking', 'think'],
      smiling: ['笑', '微笑', 'smiling', 'smile'],
      looking: ['看', '望', 'looking', 'look']
    },

    // 场景
    scene: {
      classroom: ['教室', 'classroom'],
      outdoor: ['户外', '室外', 'outdoor'],
      park: ['公园', 'park'],
      street: ['街道', '马路', 'street'],
      home: ['家', '房间', 'home', 'room'],
      school: ['学校', 'school']
    }
  };

  /**
   * 解析简单的prompt输入
   */
  static parse(input: SimplePromptInput): ParsedPromptElements {
    const text = input.text.toLowerCase();
    const detected: string[] = [];
    const elements: ParsedPromptElements = {
      detected: [],
      missing: []
    };

    // 检测性别
    for (const [gender, keywords] of Object.entries(this.KEYWORDS.gender)) {
      if (keywords.some(kw => text.includes(kw))) {
        if (!elements.character) elements.character = {};
        elements.character.gender = gender;
        detected.push(`gender:${gender}`);
        break;
      }
    }

    // 检测年龄
    for (const [age, keywords] of Object.entries(this.KEYWORDS.age)) {
      if (keywords.some(kw => text.includes(kw))) {
        if (!elements.character) elements.character = {};
        elements.character.age = age;
        detected.push(`age:${age}`);
        break;
      }
    }

    // 检测发型
    for (const [style, keywords] of Object.entries(this.KEYWORDS.hair)) {
      if (keywords.some(kw => text.includes(kw))) {
        if (!elements.character) elements.character = {};
        elements.character.hair = style;
        detected.push(`hair:${style}`);
        break;
      }
    }

    // 检测发色
    for (const [color, keywords] of Object.entries(this.KEYWORDS.hairColor)) {
      if (keywords.some(kw => text.includes(kw))) {
        if (!elements.character) elements.character = {};
        if (!elements.character.hair) elements.character.hair = '';
        elements.character.hair = `${color} ${elements.character.hair}`.trim();
        detected.push(`hairColor:${color}`);
        break;
      }
    }

    // 检测服装
    for (const [type, keywords] of Object.entries(this.KEYWORDS.clothing)) {
      if (keywords.some(kw => text.includes(kw))) {
        if (!elements.character) elements.character = {};
        elements.character.clothing = type;
        detected.push(`clothing:${type}`);
        break;
      }
    }

    // 检测动作
    const actions: string[] = [];
    for (const [action, keywords] of Object.entries(this.KEYWORDS.actions)) {
      if (keywords.some(kw => text.includes(kw))) {
        actions.push(action);
        detected.push(`action:${action}`);
      }
    }
    if (actions.length > 0) {
      elements.action = actions;
    }

    // 检测场景
    for (const [scene, keywords] of Object.entries(this.KEYWORDS.scene)) {
      if (keywords.some(kw => text.includes(kw))) {
        elements.scene = scene;
        detected.push(`scene:${scene}`);
        break;
      }
    }

    elements.detected = detected;

    // 确定缺失的维度
    const missing: string[] = [];
    if (!elements.character?.age) missing.push('age');
    if (!elements.character?.hair) missing.push('hair');
    if (!elements.character?.clothing) missing.push('clothing');
    if (!elements.action || elements.action.length === 0) missing.push('action');
    if (!elements.scene) missing.push('scene');
    
    elements.missing = missing;

    return elements;
  }

  /**
   * 生成解析报告
   */
  static generateReport(parsed: ParsedPromptElements): string {
    const lines: string[] = [];
    
    lines.push('📊 解析结果:');
    lines.push(`✅ 检测到 ${parsed.detected.length} 个元素: ${parsed.detected.join(', ')}`);
    
    if (parsed.missing.length > 0) {
      lines.push(`⚠️ 缺失 ${parsed.missing.length} 个维度: ${parsed.missing.join(', ')}`);
    } else {
      lines.push('✅ 所有基础维度都已检测到');
    }

    return lines.join('\n');
  }
}

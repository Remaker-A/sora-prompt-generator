/**
 * 自动输入管理器
 * 自动匹配和补全用户的简单描述
 */

import { InputMode, AutoInputResult, ParsedPromptElements } from './InputMode';
import { PromptInputParser } from './PromptInputParser';
import { PromptComponents } from '../types/prompt';

export class AutoInputManager {
  /**
   * 自动补全prompt
   */
  static autoComplete(originalInput: string): AutoInputResult {
    // 解析输入
    const parsed = PromptInputParser.parse({ text: originalInput });

    // 自动填充缺失的元素
    const autoFilledComponents = this.autoFillComponents(parsed);

    // 计算置信度
    const confidence = this.calculateConfidence(parsed);

    // 生成建议
    const suggestions = this.generateSuggestions(parsed);

    return {
      inputMode: InputMode.AUTO,
      originalInput,
      parsedElements: parsed,
      autoFilledComponents,
      confidence,
      suggestions
    };
  }

  /**
   * 自动填充组件
   */
  private static autoFillComponents(parsed: ParsedPromptElements): Partial<PromptComponents> {
    const components: Partial<PromptComponents> = {};

    // 填充角色信息
    if (parsed.character) {
      components.character = {
        face: {
          age: this.mapAge(parsed.character.age),
          faceShape: 'oval',
          eyeColor: 'brown',
          eyeShape: 'almond',
          eyebrows: 'natural',
          nose: 'small',
          mouth: 'small',
          skin: 'fair',
          distinctiveFeatures: []
        },
        hair: {
          color: this.extractHairColor(parsed.character.hair),
          style: this.extractHairStyle(parsed.character.hair),
          texture: 'smooth'
        },
        body: {
          height: 'average',
          build: 'slim',
          posture: 'upright'
        },
        signature: this.generateSignatureFeatures(parsed.character)
      };
    }

    // 填充场景信息
    if (parsed.scene || parsed.action) {
      components.scene = {
        type: parsed.scene || 'outdoor',
        atmosphere: {
          timeOfDay: 'afternoon',
          timeSpecific: 'around 3-4 PM',
          weather: {
            condition: 'clear',
            sky: 'blue sky',
            visibility: 'excellent'
          },
          lighting: {
            primary: 'natural sunlight',
            quality: 'soft',
            shadows: 'gentle',
            contrast: 'medium',
            colorTemperature: 'warm'
          },
          ambiance: ['peaceful', 'quiet']
        }
      };
    }

    // 填充动作
    if (parsed.action) {
      components.actions = parsed.action.map(a => this.mapAction(a));
    } else {
      components.actions = ['standing', 'looking ahead'];
    }

    // 填充镜头
    components.camera = {
      shotType: {
        name: 'medium shot',
        description: 'waist up'
      },
      angle: {
        vertical: 'eye level',
        horizontal: 'center'
      },
      movement: {
        type: 'static'
      }
    };

    // 填充风格
    components.style = {
      artStyle: {
        primary: 'anime style',
        reference: 'Studio Ghibli',
        specifics: ['hand-drawn aesthetic', 'soft colors'],
        quality: ['high quality', '4K', 'detailed']
      },
      mood: {
        overall: 'peaceful',
        emotional: 'calm',
        energy: 'medium',
        colorMood: {
          primary: 'warm',
          secondary: 'soft'
        }
      }
    };

    return components;
  }

  /**
   * 映射年龄
   */
  private static mapAge(age?: string): string {
    const ageMap: Record<string, string> = {
      'child': 'child',
      'teen': 'teenager',
      'youngAdult': 'young adult',
      'adult': 'adult',
      'elderly': 'elderly person'
    };
    return ageMap[age || 'youngAdult'] || 'young adult';
  }

  /**
   * 提取发色
   */
  private static extractHairColor(hair?: string): string {
    if (!hair) return 'black';
    
    const colorMap: Record<string, string> = {
      'black': 'black hair',
      'brown': 'brown hair',
      'blonde': 'golden blonde hair',
      'red': 'red hair',
      'blue': 'blue hair',
      'pink': 'pink hair'
    };

    for (const [key, value] of Object.entries(colorMap)) {
      if (hair.includes(key)) return value;
    }

    return 'black hair';
  }

  /**
   * 提取发型
   */
  private static extractHairStyle(hair?: string): string {
    if (!hair) return 'long';

    const styleMap: Record<string, string> = {
      'long': 'long',
      'short': 'short',
      'medium': 'medium',
      'ponytail': 'ponytail',
      'twintails': 'twin tails'
    };

    for (const [key, value] of Object.entries(styleMap)) {
      if (hair.includes(key)) return value;
    }

    return 'long';
  }

  /**
   * 生成标志性特征
   */
  private static generateSignatureFeatures(character: any): string[] {
    const features: string[] = [];

    // 根据服装添加特征
    if (character.clothing) {
      if (character.clothing.includes('uniform')) {
        features.push('school uniform');
      } else if (character.clothing.includes('dress')) {
        features.push('elegant dress');
      }
    }

    // 添加默认配饰
    features.push('delicate accessories');

    return features;
  }

  /**
   * 映射动作
   */
  private static mapAction(action: string): string {
    const actionMap: Record<string, string> = {
      'walking': 'walking forward',
      'running': 'running',
      'sitting': 'sitting down',
      'standing': 'standing still',
      'thinking': 'thinking deeply',
      'smiling': 'smiling gently',
      'looking': 'looking around'
    };

    return actionMap[action] || action;
  }

  /**
   * 计算置信度
   */
  private static calculateConfidence(parsed: ParsedPromptElements): number {
    let score = 0;
    const maxScore = 100;

    // 检测到的元素越多，置信度越高
    const detectedCount = parsed.detected.length;
    score += Math.min(detectedCount * 10, 50); // 最多50分

    // 缺失的维度越少，置信度越高
    const missingCount = parsed.missing.length;
    score += Math.max(50 - missingCount * 10, 0); // 最多50分

    return Math.min(score, maxScore);
  }

  /**
   * 生成建议
   */
  private static generateSuggestions(parsed: ParsedPromptElements): string[] {
    const suggestions: string[] = [];

    if (parsed.missing.length > 0) {
      suggestions.push(`系统自动补全了 ${parsed.missing.length} 个缺失维度: ${parsed.missing.join(', ')}`);
    }

    if (parsed.detected.length < 5) {
      suggestions.push('建议提供更多细节以获得更精确的结果');
    }

    if (!parsed.character?.age) {
      suggestions.push('未指定年龄，默认使用"年轻人"');
    }

    if (!parsed.scene) {
      suggestions.push('未指定场景，默认使用"户外"');
    }

    if (parsed.detected.length >= 8) {
      suggestions.push('✅ 描述很详细，生成质量会很高');
    }

    return suggestions;
  }
}

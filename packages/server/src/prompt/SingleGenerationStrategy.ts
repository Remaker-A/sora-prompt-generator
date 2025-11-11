/**
 * 单次生成策略
 * 专注于生成高质量的单个prompt，不考虑一致性
 */

import { PromptBuilder, BuildOptions } from './PromptBuilder';
import { PromptComponents } from '../types/prompt';

export interface SingleGenerationInput {
  components: Partial<PromptComponents>;
  customElements?: string[];
  optimizationLevel?: 'basic' | 'standard' | 'maximum';
}

export interface SingleGenerationResult {
  prompt: string;
  negativePrompt: string;
  metadata: {
    wordCount: number;
    characterCount: number;
    paragraphCount: number;
    includedDimensions: string[];
    qualityScore: number;
  };
}

export class SingleGenerationStrategy {
  /**
   * 生成单个高质量prompt
   */
  generate(input: SingleGenerationInput): SingleGenerationResult {
    const builder = new PromptBuilder();

    // 设置所有组件
    if (input.components.character) {
      builder.setCharacter(input.components.character);
    }

    if (input.components.scene) {
      builder.setScene(input.components.scene.type, input.components.scene.atmosphere);
    }

    if (input.components.camera) {
      builder.setCamera(input.components.camera);
    }

    if (input.components.style) {
      builder.setStyle(input.components.style);
    }

    if (input.components.actions) {
      builder.setActions(input.components.actions);
    }

    // 添加自定义元素
    if (input.customElements) {
      input.customElements.forEach(element => builder.addCustomElement(element));
    }

    // 根据优化级别设置构建选项
    const buildOptions = this.getBuildOptions(input.optimizationLevel || 'standard');

    // 生成prompt
    const prompt = builder.build(buildOptions);

    // 生成负面prompt
    const negativePrompt = this.generateNegativePrompt(input.components);

    // 计算元数据
    const metadata = this.calculateMetadata(prompt, input.components);

    return {
      prompt,
      negativePrompt,
      metadata
    };
  }

  /**
   * 根据优化级别获取构建选项
   */
  private getBuildOptions(level: 'basic' | 'standard' | 'maximum'): BuildOptions {
    switch (level) {
      case 'basic':
        return {
          useNaturalLanguage: false,
          includeQualityTags: true,
          includeTechnicalSpecs: false,
          separator: ', '
        };

      case 'standard':
        return {
          useNaturalLanguage: false,
          includeQualityTags: true,
          includeTechnicalSpecs: false,
          separator: ', '
        };

      case 'maximum':
        return {
          useNaturalLanguage: false,
          includeQualityTags: true,
          includeTechnicalSpecs: true,
          separator: ', '
        };

      default:
        return {
          includeQualityTags: true
        };
    }
  }

  /**
   * 生成负面prompt
   */
  private generateNegativePrompt(components: Partial<PromptComponents>): string {
    const negativeElements: string[] = [
      'low quality',
      'blurry',
      'distorted',
      'bad anatomy',
      'watermark',
      'text overlay',
      'artifacts',
      'noise',
      'pixelated'
    ];

    // 根据组件添加特定的负面元素
    if (components.character) {
      negativeElements.push(
        'inconsistent facial features',
        'deformed hands',
        'extra limbs',
        'missing fingers'
      );
    }

    if (components.scene) {
      negativeElements.push(
        'cluttered background',
        'unrealistic lighting',
        'wrong perspective'
      );
    }

    if (components.style?.artStyle?.primary === 'anime') {
      negativeElements.push(
        'western cartoon style',
        'realistic photo',
        '3D render'
      );
    }

    return negativeElements.join(', ');
  }

  /**
   * 计算元数据
   */
  private calculateMetadata(
    prompt: string,
    components: Partial<PromptComponents>
  ): SingleGenerationResult['metadata'] {
    const words = prompt.split(/\s+/).filter(w => w.length > 0);
    const paragraphs = prompt.split('\n\n').filter(p => p.length > 0);

    // 计算包含的维度
    const includedDimensions: string[] = [];
    if (components.character) includedDimensions.push('character');
    if (components.scene) includedDimensions.push('scene');
    if (components.camera) includedDimensions.push('camera');
    if (components.style) includedDimensions.push('style');
    if (components.actions) includedDimensions.push('actions');

    // 计算质量分数（基于完整性）
    const qualityScore = this.calculateQualityScore(components, words.length);

    return {
      wordCount: words.length,
      characterCount: prompt.length,
      paragraphCount: paragraphs.length,
      includedDimensions,
      qualityScore
    };
  }

  /**
   * 计算质量分数
   */
  private calculateQualityScore(
    components: Partial<PromptComponents>,
    wordCount: number
  ): number {
    let score = 0;

    // 维度完整性 (最多50分)
    const dimensionCount = Object.keys(components).length;
    score += Math.min(dimensionCount * 10, 50);

    // 详细程度 (最多30分)
    if (wordCount >= 200) score += 30;
    else if (wordCount >= 150) score += 25;
    else if (wordCount >= 100) score += 20;
    else if (wordCount >= 50) score += 15;
    else score += 10;

    // 角色细节 (最多20分)
    if (components.character) {
      let characterScore = 0;
      if (components.character.face) characterScore += 5;
      if (components.character.hair) characterScore += 5;
      if (components.character.body) characterScore += 5;
      if (components.character.signature) characterScore += 5;
      score += characterScore;
    }

    return Math.min(score, 100);
  }

  /**
   * 批量生成（独立的多个prompt）
   */
  batchGenerate(inputs: SingleGenerationInput[]): SingleGenerationResult[] {
    return inputs.map(input => this.generate(input));
  }
}

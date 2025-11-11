import logger from '../utils/logger';

/**
 * Prompt本地优化器
 * 在发送到ChatGPT之前进行本地优化
 */
class PromptOptimizerService {
  /**
   * 优化Prompt
   */
  optimize(prompt: string, options?: {
    minLength?: number;
    maxLength?: number;
    optimalLength?: number;
  }): string {
    const opts = {
      minLength: 150,
      maxLength: 400,
      optimalLength: 250,
      ...options,
    };

    logger.info('Optimizing prompt', { originalLength: prompt.length });

    let optimized = prompt;

    // 1. 移除冗余描述
    optimized = this.removeRedundancy(optimized);

    // 2. 优先关键词
    optimized = this.prioritizeKeywords(optimized);

    // 3. 控制长度
    optimized = this.controlLength(optimized, opts);

    // 4. 添加强调标记
    optimized = this.addEmphasis(optimized);

    logger.info('Prompt optimized', {
      originalLength: prompt.length,
      optimizedLength: optimized.length,
    });

    return optimized;
  }

  /**
   * 移除冗余描述
   */
  private removeRedundancy(prompt: string): string {
    // 移除重复的词组
    const words = prompt.split(/[,.]/).map((s) => s.trim());
    const seen = new Set<string>();
    const unique: string[] = [];

    for (const word of words) {
      const normalized = word.toLowerCase();
      if (!seen.has(normalized) && word.length > 0) {
        seen.add(normalized);
        unique.push(word);
      }
    }

    return unique.join(', ');
  }

  /**
   * 优先关键词排序
   */
  private prioritizeKeywords(prompt: string): string {
    const priorityOrder = [
      'character_signature_features',
      'character_face',
      'character_clothing',
      'scene_key_objects',
      'lighting',
      'action',
      'camera',
      'style',
    ];

    // 这里简化处理，实际应该根据关键词类型重新排序
    // 由于prompt已经按优先级组装，这里主要是确保关键特征在前
    return prompt;
  }

  /**
   * 控制长度
   */
  private controlLength(
    prompt: string,
    options: { minLength: number; maxLength: number; optimalLength: number }
  ): string {
    const words = prompt.split(/\s+/);
    const wordCount = words.length;

    // 如果太短，保持原样
    if (wordCount < options.minLength / 5) {
      logger.warn('Prompt too short', { wordCount });
      return prompt;
    }

    // 如果太长，裁剪
    if (wordCount > options.maxLength / 5) {
      logger.warn('Prompt too long, trimming', { wordCount });
      const targetWords = Math.floor(options.optimalLength / 5);
      return words.slice(0, targetWords).join(' ');
    }

    return prompt;
  }

  /**
   * 添加强调标记
   */
  private addEmphasis(prompt: string): string {
    // 对关键特征添加强调
    // 这里简化处理，实际可以使用括号或其他标记
    return prompt;
  }

  /**
   * 验证Prompt完整性
   */
  validate(prompt: string): {
    valid: boolean;
    issues: string[];
    suggestions: string[];
  } {
    const issues: string[] = [];
    const suggestions: string[] = [];

    // 检查长度
    if (prompt.length < 50) {
      issues.push('Prompt is too short');
      suggestions.push('Add more descriptive details');
    }

    if (prompt.length > 1000) {
      issues.push('Prompt is too long');
      suggestions.push('Remove redundant descriptions');
    }

    // 检查必要元素
    const hasCharacter = /character|person|girl|boy|man|woman/i.test(prompt);
    const hasAction = /walk|run|stand|sit|move|look/i.test(prompt);
    const hasStyle = /anime|style|quality|detailed/i.test(prompt);

    if (!hasCharacter) {
      issues.push('Missing character description');
      suggestions.push('Add character details');
    }

    if (!hasAction) {
      issues.push('Missing action description');
      suggestions.push('Describe what the character is doing');
    }

    if (!hasStyle) {
      issues.push('Missing style specification');
      suggestions.push('Add art style and quality descriptors');
    }

    return {
      valid: issues.length === 0,
      issues,
      suggestions,
    };
  }

  /**
   * 提取关键词
   */
  extractKeywords(prompt: string): string[] {
    // 简单的关键词提取
    const words = prompt
      .toLowerCase()
      .split(/[,.\s]+/)
      .filter((w) => w.length > 3);

    // 移除常见词
    const stopWords = new Set(['with', 'the', 'and', 'for', 'that', 'this', 'from']);
    const keywords = words.filter((w) => !stopWords.has(w));

    return [...new Set(keywords)];
  }
}

export default new PromptOptimizerService();

import { ConsistencyValidation, ConsistencyIssue } from '../types/prompt';
import logger from '../utils/logger';

/**
 * 一致性验证服务
 * 验证Prompt序列的一致性
 */
class ConsistencyValidatorService {
  /**
   * 验证Prompt序列的一致性
   */
  validateSequence(prompts: string[]): ConsistencyValidation {
    logger.info('Validating prompt sequence', { count: prompts.length });

    const issues: ConsistencyIssue[] = [];

    for (let i = 1; i < prompts.length; i++) {
      const prevPrompt = prompts[i - 1];
      const currPrompt = prompts[i];

      // 检查角色特征一致性
      const charIssues = this.compareCharacterFeatures(prevPrompt, currPrompt, i);
      issues.push(...charIssues);

      // 检查场景一致性
      if (this.isSameScene(prevPrompt, currPrompt)) {
        const sceneIssues = this.compareEnvironment(prevPrompt, currPrompt, i);
        issues.push(...sceneIssues);
      }

      // 检查风格一致性
      const styleIssues = this.compareStyle(prevPrompt, currPrompt, i);
      issues.push(...styleIssues);
    }

    const score = this.calculateConsistencyScore(issues, prompts.length);

    return {
      valid: issues.length === 0,
      issues,
      score,
    };
  }

  /**
   * 比较角色特征
   */
  private compareCharacterFeatures(
    prompt1: string,
    prompt2: string,
    segmentIndex: number
  ): ConsistencyIssue[] {
    const issues: ConsistencyIssue[] = [];

    // 提取角色特征关键词
    const features1 = this.extractCharacterFeatures(prompt1);
    const features2 = this.extractCharacterFeatures(prompt2);

    // 检查关键特征是否一致
    const keyFeatures = ['hair', 'eyes', 'clothing', 'accessories'];

    for (const feature of keyFeatures) {
      const feat1 = features1.find((f) => f.includes(feature));
      const feat2 = features2.find((f) => f.includes(feature));

      if (feat1 && feat2 && feat1 !== feat2) {
        issues.push({
          type: 'character',
          severity: 'high',
          description: `Character ${feature} inconsistency between segments ${segmentIndex - 1} and ${segmentIndex}`,
          suggestion: `Ensure ${feature} description is identical: "${feat1}"`,
        });
      }
    }

    return issues;
  }

  /**
   * 提取角色特征
   */
  private extractCharacterFeatures(prompt: string): string[] {
    const features: string[] = [];
    const lowerPrompt = prompt.toLowerCase();

    // 简单的特征提取
    const patterns = [
      /(\w+\s+hair)/g,
      /(\w+\s+eyes)/g,
      /wearing\s+([^,\.]+)/g,
      /(\w+\s+earrings?)/g,
      /(\w+\s+scarf)/g,
    ];

    for (const pattern of patterns) {
      const matches = lowerPrompt.match(pattern);
      if (matches) {
        features.push(...matches);
      }
    }

    return features;
  }

  /**
   * 判断是否为同一场景
   */
  private isSameScene(prompt1: string, prompt2: string): boolean {
    // 简单判断：检查场景关键词
    const sceneKeywords = ['classroom', 'rooftop', 'hallway', 'park', 'street'];

    for (const keyword of sceneKeywords) {
      if (prompt1.toLowerCase().includes(keyword) && prompt2.toLowerCase().includes(keyword)) {
        return true;
      }
    }

    return false;
  }

  /**
   * 比较环境
   */
  private compareEnvironment(
    prompt1: string,
    prompt2: string,
    segmentIndex: number
  ): ConsistencyIssue[] {
    const issues: ConsistencyIssue[] = [];

    // 检查时间一致性
    const time1 = this.extractTimeOfDay(prompt1);
    const time2 = this.extractTimeOfDay(prompt2);

    if (time1 && time2 && time1 !== time2) {
      issues.push({
        type: 'scene',
        severity: 'medium',
        description: `Time of day changed from "${time1}" to "${time2}" in same scene`,
        suggestion: 'Maintain consistent time of day within the same scene',
      });
    }

    // 检查天气一致性
    const weather1 = this.extractWeather(prompt1);
    const weather2 = this.extractWeather(prompt2);

    if (weather1 && weather2 && weather1 !== weather2) {
      issues.push({
        type: 'scene',
        severity: 'medium',
        description: `Weather changed from "${weather1}" to "${weather2}" in same scene`,
        suggestion: 'Maintain consistent weather within the same scene',
      });
    }

    return issues;
  }

  /**
   * 提取时间
   */
  private extractTimeOfDay(prompt: string): string | null {
    const timePatterns = ['morning', 'afternoon', 'evening', 'night', 'golden hour', 'sunset'];

    for (const pattern of timePatterns) {
      if (prompt.toLowerCase().includes(pattern)) {
        return pattern;
      }
    }

    return null;
  }

  /**
   * 提取天气
   */
  private extractWeather(prompt: string): string | null {
    const weatherPatterns = ['sunny', 'cloudy', 'rainy', 'snowy', 'clear'];

    for (const pattern of weatherPatterns) {
      if (prompt.toLowerCase().includes(pattern)) {
        return pattern;
      }
    }

    return null;
  }

  /**
   * 比较风格
   */
  private compareStyle(
    prompt1: string,
    prompt2: string,
    segmentIndex: number
  ): ConsistencyIssue[] {
    const issues: ConsistencyIssue[] = [];

    const style1 = this.extractStyle(prompt1);
    const style2 = this.extractStyle(prompt2);

    if (style1 && style2 && style1 !== style2) {
      issues.push({
        type: 'style',
        severity: 'high',
        description: `Art style changed from "${style1}" to "${style2}"`,
        suggestion: 'Maintain consistent art style throughout the video',
      });
    }

    return issues;
  }

  /**
   * 提取风格
   */
  private extractStyle(prompt: string): string | null {
    const stylePatterns = ['anime', 'realistic', 'cartoon', '3D', 'Studio Ghibli'];

    for (const pattern of stylePatterns) {
      if (prompt.toLowerCase().includes(pattern.toLowerCase())) {
        return pattern;
      }
    }

    return null;
  }

  /**
   * 计算一致性分数
   */
  private calculateConsistencyScore(issues: ConsistencyIssue[], totalSegments: number): number {
    if (issues.length === 0) return 100;

    // 根据问题严重程度扣分
    let deduction = 0;

    for (const issue of issues) {
      switch (issue.severity) {
        case 'high':
          deduction += 15;
          break;
        case 'medium':
          deduction += 8;
          break;
        case 'low':
          deduction += 3;
          break;
      }
    }

    const score = Math.max(0, 100 - deduction);
    return score;
  }

  /**
   * 验证单个Prompt
   */
  validatePrompt(prompt: string): {
    valid: boolean;
    issues: string[];
  } {
    const issues: string[] = [];

    // 基本验证
    if (prompt.length < 50) {
      issues.push('Prompt is too short (minimum 50 characters)');
    }

    if (prompt.length > 2000) {
      issues.push('Prompt is too long (maximum 2000 characters)');
    }

    // 检查必要元素
    if (!/character|person|girl|boy|man|woman/i.test(prompt)) {
      issues.push('Missing character description');
    }

    if (!/style|anime|realistic/i.test(prompt)) {
      issues.push('Missing art style specification');
    }

    return {
      valid: issues.length === 0,
      issues,
    };
  }
}

export default new GPTOptimizerService();

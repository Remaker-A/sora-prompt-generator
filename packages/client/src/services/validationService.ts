/**
 * Validation Service
 * Handles input validation and sanitization
 */

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

const MIN_INPUT_LENGTH = 2;
const MAX_INPUT_LENGTH = 1000;

class ValidationService {
  /**
   * Validate user input
   */
  validateInput(text: string): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Check if empty
    if (!text || text.trim().length === 0) {
      errors.push('输入不能为空');
      return { valid: false, errors, warnings };
    }

    const trimmedLength = text.trim().length;

    // Check minimum length
    if (trimmedLength < MIN_INPUT_LENGTH) {
      errors.push(`输入至少需要 ${MIN_INPUT_LENGTH} 个字符`);
    }

    // Check maximum length
    if (trimmedLength > MAX_INPUT_LENGTH) {
      errors.push(`输入不能超过 ${MAX_INPUT_LENGTH} 个字符`);
    }

    // Check for potentially problematic patterns
    if (text.includes('<script')) {
      warnings.push('输入包含可疑内容，将被清理');
    }

    // Check if input is too short for meaningful generation
    if (trimmedLength < 10 && trimmedLength >= MIN_INPUT_LENGTH) {
      warnings.push('输入较短，生成的 Prompt 可能不够详细');
    }

    // Check if input is very long
    if (trimmedLength > 800) {
      warnings.push('输入较长，处理可能需要更多时间');
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Sanitize user input to prevent XSS
   */
  sanitizeInput(text: string): string {
    if (!text) return '';

    return text
      // Remove HTML tags
      .replace(/<[^>]*>/g, '')
      // Escape special HTML characters
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
      // Remove null bytes
      .replace(/\0/g, '')
      // Trim whitespace
      .trim();
  }

  /**
   * Get predefined example scenarios
   */
  getExamples(): string[] {
    return [
      '一个穿着红色连衣裙的女孩在雨中撑着透明雨伞漫步，背景是霓虹灯闪烁的东京街头，画面温馨唯美',
      '日落时分，一位老人坐在海边的长椅上，远处海鸥飞过，金色的阳光洒在海面上，氛围宁静祥和',
      '未来科技城市，飞行汽车穿梭在摩天大楼之间，全息广告牌闪烁，赛博朋克风格，夜景，霓虹灯效果',
      '春天的樱花树下，一对情侣手牵手漫步，花瓣随风飘落，阳光透过树叶洒下斑驳的光影',
      '宇航员在月球表面行走，地球在远处升起，星空璀璨，科幻感十足，4K高清画质'
    ];
  }

  /**
   * Get validation error message
   */
  getErrorMessage(errors: string[]): string {
    if (errors.length === 0) return '';
    if (errors.length === 1) return errors[0];
    return errors.join('；');
  }

  /**
   * Get validation warning message
   */
  getWarningMessage(warnings: string[]): string {
    if (warnings.length === 0) return '';
    if (warnings.length === 1) return warnings[0];
    return warnings.join('；');
  }

  /**
   * Check if input length is valid
   */
  isValidLength(text: string): boolean {
    const length = text.trim().length;
    return length >= MIN_INPUT_LENGTH && length <= MAX_INPUT_LENGTH;
  }

  /**
   * Get remaining characters
   */
  getRemainingCharacters(text: string): number {
    const length = text.trim().length;
    return Math.max(0, MAX_INPUT_LENGTH - length);
  }

  /**
   * Get character count info
   */
  getCharacterCountInfo(text: string): {
    current: number;
    max: number;
    remaining: number;
    percentage: number;
  } {
    const current = text.trim().length;
    const remaining = Math.max(0, MAX_INPUT_LENGTH - current);
    const percentage = Math.min(100, (current / MAX_INPUT_LENGTH) * 100);

    return {
      current,
      max: MAX_INPUT_LENGTH,
      remaining,
      percentage
    };
  }

  /**
   * Validate and sanitize input in one call
   */
  validateAndSanitize(text: string): {
    sanitized: string;
    validation: ValidationResult;
  } {
    const sanitized = this.sanitizeInput(text);
    const validation = this.validateInput(sanitized);

    return {
      sanitized,
      validation
    };
  }
}

// Export singleton instance
export const validationService = new ValidationService();
export default validationService;

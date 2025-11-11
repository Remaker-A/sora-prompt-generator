/**
 * 验证工具函数
 */

/**
 * 验证场景输入
 */
export const validateSceneInput = (input: string): {
  valid: boolean;
  error?: string;
} => {
  if (!input || !input.trim()) {
    return {
      valid: false,
      error: '请输入场景描述'
    };
  }

  if (input.trim().length < 2) {
    return {
      valid: false,
      error: '场景描述至少需要2个字符'
    };
  }

  if (input.length > 1000) {
    return {
      valid: false,
      error: '场景描述不能超过1000个字符'
    };
  }

  return { valid: true };
};

/**
 * 验证答案输入
 */
export const validateAnswer = (answer: string, required: boolean): {
  valid: boolean;
  error?: string;
} => {
  if (required && (!answer || !answer.trim())) {
    return {
      valid: false,
      error: '此项为必填项'
    };
  }

  return { valid: true };
};

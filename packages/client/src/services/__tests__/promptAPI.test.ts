/**
 * Prompt API 服务测试
 */

import { describe, it, expect } from 'vitest';

describe('promptAPI', () => {
  // 暂时跳过实际的 API 测试，只测试类型定义
  it('模块应该可以导入', async () => {
    const module = await import('../promptAPI');
    expect(module.promptAPI).toBeDefined();
  });

  it('应该导出所有必需的方法', async () => {
    const { promptAPI } = await import('../promptAPI');
    
    expect(typeof promptAPI.startSession).toBe('function');
    expect(typeof promptAPI.selectInputMode).toBe('function');
    expect(typeof promptAPI.submitAnswer).toBe('function');
    expect(typeof promptAPI.goBack).toBe('function');
    expect(typeof promptAPI.skipStep).toBe('function');
    expect(typeof promptAPI.getProgress).toBe('function');
    expect(typeof promptAPI.selectGenerationMode).toBe('function');
    expect(typeof promptAPI.generatePrompt).toBe('function');
    expect(typeof promptAPI.getSessionStatus).toBe('function');
    expect(typeof promptAPI.cancelSession).toBe('function');
  });
});

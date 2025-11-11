/**
 * Prompt 生成器核心 Hook
 */

import { useCallback } from 'react';
import { usePromptGeneratorStore } from '../stores/promptGeneratorStore';
import { useHistoryStore } from '../stores/historyStore';
import { promptGeneratorAPI } from '../services/promptGeneratorAPI';

export const usePromptGenerator = () => {
  const {
    mode,
    sceneInput,
    setAutoResult,
    setGuidedSession,
    setIsLoading,
    setError,
    resetResults
  } = usePromptGeneratorStore();

  const { addItem } = useHistoryStore();

  /**
   * 生成 Prompt
   */
  const generate = useCallback(async () => {
    if (!sceneInput.trim()) {
      setError('请输入场景描述');
      return;
    }

    setIsLoading(true);
    setError(null);
    resetResults();

    try {
      if (mode === 'auto') {
        // 自动生成模式
        const result = await promptGeneratorAPI.autoGenerate(sceneInput);
        setAutoResult(result);
        
        // 保存到历史
        addItem(sceneInput, 'auto', result.prompt, result.statistics);
      } else {
        // 填空式生成模式 - 开始会话
        const session = await promptGeneratorAPI.startGuidedSession(sceneInput);
        setGuidedSession(session);
      }
    } catch (error: any) {
      console.error('生成失败:', error);
      setError(error.response?.data?.message || '生成失败，请重试');
    } finally {
      setIsLoading(false);
    }
  }, [mode, sceneInput, setAutoResult, setGuidedSession, setIsLoading, setError, resetResults, addItem]);

  /**
   * 重新生成
   */
  const regenerate = useCallback(async () => {
    await generate();
  }, [generate]);

  return {
    generate,
    regenerate
  };
};

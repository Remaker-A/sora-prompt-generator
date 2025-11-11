/**
 * 填空式生成模式 Hook
 */

import { useCallback } from 'react';
import { usePromptGeneratorStore } from '../stores/promptGeneratorStore';
import { useHistoryStore } from '../stores/historyStore';
import { promptGeneratorAPI } from '../services/promptGeneratorAPI';

export const useGuidedMode = () => {
  const {
    sceneInput,
    guidedSession,
    setGuidedSession,
    setGuidedResult,
    setIsLoading,
    setError
  } = usePromptGeneratorStore();

  const { addItem } = useHistoryStore();

  /**
   * 提交答案
   */
  const submitAnswer = useCallback(async (answer: string) => {
    if (!guidedSession) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await promptGeneratorAPI.submitAnswer(
        guidedSession.sessionId,
        answer
      );

      // 更新会话状态
      if (result.completed) {
        // 会话完成，生成最终 Prompt
        const finalResult = await promptGeneratorAPI.generatePrompt(
          guidedSession.sessionId
        );
        setGuidedResult(finalResult);
        
        // 保存到历史
        addItem(sceneInput, 'guided', finalResult.prompt, finalResult.statistics);
      } else {
        // 更新到下一步
        setGuidedSession({
          ...guidedSession,
          currentStepIndex: guidedSession.currentStepIndex + 1,
          answers: {
            ...guidedSession.answers,
            [result.currentStep?.field || '']: answer
          }
        });
      }
    } catch (error: any) {
      console.error('提交答案失败:', error);
      setError(error.response?.data?.message || '提交失败，请重试');
    } finally {
      setIsLoading(false);
    }
  }, [guidedSession, sceneInput, setGuidedSession, setGuidedResult, setIsLoading, setError, addItem]);

  /**
   * 跳过当前步骤
   */
  const skipStep = useCallback(async () => {
    if (!guidedSession) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await promptGeneratorAPI.skipStep(guidedSession.sessionId);

      if (result.completed) {
        const finalResult = await promptGeneratorAPI.generatePrompt(
          guidedSession.sessionId
        );
        setGuidedResult(finalResult);
        addItem(sceneInput, 'guided', finalResult.prompt, finalResult.statistics);
      } else {
        setGuidedSession({
          ...guidedSession,
          currentStepIndex: guidedSession.currentStepIndex + 1
        });
      }
    } catch (error: any) {
      console.error('跳过步骤失败:', error);
      setError(error.response?.data?.message || '操作失败，请重试');
    } finally {
      setIsLoading(false);
    }
  }, [guidedSession, sceneInput, setGuidedSession, setGuidedResult, setIsLoading, setError, addItem]);

  /**
   * 返回上一步
   */
  const previousStep = useCallback(() => {
    if (!guidedSession || guidedSession.currentStepIndex === 0) return;

    setGuidedSession({
      ...guidedSession,
      currentStepIndex: guidedSession.currentStepIndex - 1
    });
  }, [guidedSession, setGuidedSession]);

  /**
   * 获取当前步骤
   */
  const getCurrentStep = useCallback(() => {
    if (!guidedSession) return null;
    return guidedSession.steps[guidedSession.currentStepIndex];
  }, [guidedSession]);

  /**
   * 获取进度百分比
   */
  const getProgress = useCallback(() => {
    if (!guidedSession) return 0;
    return Math.round((guidedSession.currentStepIndex / guidedSession.steps.length) * 100);
  }, [guidedSession]);

  return {
    submitAnswer,
    skipStep,
    previousStep,
    getCurrentStep,
    getProgress
  };
};

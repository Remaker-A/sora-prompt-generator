/**
 * Prompt Store 测试
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { usePromptStore } from '../promptStore';

describe('promptStore', () => {
  beforeEach(() => {
    // 重置 store
    usePromptStore.getState().reset();
  });

  describe('初始状态', () => {
    it('应该有正确的初始状态', () => {
      const state = usePromptStore.getState();
      
      expect(state.sessionId).toBe('');
      expect(state.mode).toBeNull();
      expect(state.stage).toBe('input');
      expect(state.currentStep).toBeNull();
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
      expect(state.answers).toEqual({});
    });

    it('progress 应该有默认值', () => {
      const state = usePromptStore.getState();
      
      expect(state.progress).toBeDefined();
      expect(state.progress.currentStep).toBe(0);
      expect(state.progress.totalSteps).toBe(0);
      expect(state.progress.percentage).toBe(0);
    });
  });

  describe('Actions', () => {
    it('应该导出所有必需的 actions', () => {
      const state = usePromptStore.getState();
      
      expect(typeof state.startSession).toBe('function');
      expect(typeof state.selectMode).toBe('function');
      expect(typeof state.submitAnswer).toBe('function');
      expect(typeof state.goBack).toBe('function');
      expect(typeof state.skipStep).toBe('function');
      expect(typeof state.getProgress).toBe('function');
      expect(typeof state.generatePrompt).toBe('function');
      expect(typeof state.reset).toBe('function');
      expect(typeof state.setError).toBe('function');
    });

    it('setError 应该更新错误状态', () => {
      const { setError } = usePromptStore.getState();
      
      setError('测试错误');
      expect(usePromptStore.getState().error).toBe('测试错误');
      
      setError(null);
      expect(usePromptStore.getState().error).toBeNull();
    });

    it('reset 应该重置所有状态', () => {
      const store = usePromptStore.getState();
      
      // 修改一些状态
      store.setError('测试错误');
      usePromptStore.setState({ 
        sessionId: 'test-session',
        mode: 'layered_guided',
        stage: 'filling'
      });
      
      // 重置
      store.reset();
      
      // 验证状态已重置
      const state = usePromptStore.getState();
      expect(state.sessionId).toBe('');
      expect(state.mode).toBeNull();
      expect(state.stage).toBe('input');
      expect(state.error).toBeNull();
    });
  });

  describe('状态更新', () => {
    it('应该能够更新 sessionId', () => {
      usePromptStore.setState({ sessionId: 'new-session' });
      expect(usePromptStore.getState().sessionId).toBe('new-session');
    });

    it('应该能够更新 mode', () => {
      usePromptStore.setState({ mode: 'layered_guided' });
      expect(usePromptStore.getState().mode).toBe('layered_guided');
    });

    it('应该能够更新 stage', () => {
      usePromptStore.setState({ stage: 'filling' });
      expect(usePromptStore.getState().stage).toBe('filling');
    });

    it('应该能够更新 loading', () => {
      usePromptStore.setState({ loading: true });
      expect(usePromptStore.getState().loading).toBe(true);
    });

    it('应该能够更新 answers', () => {
      const answers = { 'character.age': 'teen' };
      usePromptStore.setState({ answers });
      expect(usePromptStore.getState().answers).toEqual(answers);
    });
  });

  describe('类型安全', () => {
    it('mode 应该只接受有效的 InputMode 值', () => {
      const validModes: Array<'layered_guided' | 'guided' | 'auto' | null> = [
        'layered_guided',
        'guided',
        'auto',
        null
      ];
      
      validModes.forEach(mode => {
        usePromptStore.setState({ mode });
        expect(usePromptStore.getState().mode).toBe(mode);
      });
    });

    it('stage 应该只接受有效的 FlowStage 值', () => {
      const validStages: Array<'input' | 'mode_selection' | 'filling' | 'preview' | 'completed'> = [
        'input',
        'mode_selection',
        'filling',
        'preview',
        'completed'
      ];
      
      validStages.forEach(stage => {
        usePromptStore.setState({ stage });
        expect(usePromptStore.getState().stage).toBe(stage);
      });
    });
  });
});

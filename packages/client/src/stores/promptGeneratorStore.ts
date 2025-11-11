/**
 * Prompt 生成器状态管理
 */

import create from 'zustand';
import type {
  GenerationMode,
  AutoGenerationResult,
  GuidedSession,
  GuidedGenerationResult
} from '../types/promptGenerator';

interface PromptGeneratorState {
  // 模式
  mode: GenerationMode;
  setMode: (mode: GenerationMode) => void;

  // 输入
  sceneInput: string;
  setSceneInput: (input: string) => void;

  // 自动生成结果
  autoResult: AutoGenerationResult | null;
  setAutoResult: (result: AutoGenerationResult | null) => void;

  // 填空式会话
  guidedSession: GuidedSession | null;
  setGuidedSession: (session: GuidedSession | null) => void;

  // 填空式结果
  guidedResult: GuidedGenerationResult | null;
  setGuidedResult: (result: GuidedGenerationResult | null) => void;

  // 最终生成的 Prompt
  generatedPrompt: string | null;
  setGeneratedPrompt: (prompt: string | null) => void;

  // 加载状态
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // 错误
  error: string | null;
  setError: (error: string | null) => void;

  // 重置
  reset: () => void;
  resetResults: () => void;
}

export const usePromptGeneratorStore = create<PromptGeneratorState>((set) => ({
  // 初始状态
  mode: 'auto',
  sceneInput: '',
  autoResult: null,
  guidedSession: null,
  guidedResult: null,
  generatedPrompt: null,
  isLoading: false,
  error: null,

  // Actions
  setMode: (mode) => set({ mode }),
  
  setSceneInput: (input) => set({ sceneInput: input }),
  
  setAutoResult: (result) => set({ 
    autoResult: result,
    generatedPrompt: result?.prompt || null
  }),
  
  setGuidedSession: (session) => set({ guidedSession: session }),
  
  setGuidedResult: (result) => set({ 
    guidedResult: result,
    generatedPrompt: result?.prompt || null
  }),
  
  setGeneratedPrompt: (prompt) => set({ generatedPrompt: prompt }),
  
  setIsLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),

  // 重置所有状态
  reset: () => set({
    sceneInput: '',
    autoResult: null,
    guidedSession: null,
    guidedResult: null,
    generatedPrompt: null,
    error: null,
    isLoading: false
  }),

  // 只重置结果
  resetResults: () => set({
    autoResult: null,
    guidedSession: null,
    guidedResult: null,
    generatedPrompt: null,
    error: null
  })
}));

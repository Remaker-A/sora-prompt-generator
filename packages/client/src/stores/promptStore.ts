/**
 * Prompt 构建状态管理
 * 使用 Zustand 管理全局状态
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { promptAPI } from '../services/promptAPI';
import { storageService } from '../services/storageService';
import type {
  InputMode,
  UnifiedStep,
  PromptSession,
  AutoGenerationResult
} from '../types/prompt';

interface PromptState extends PromptSession {
  // New fields for enhanced features
  autoResult: AutoGenerationResult | null;
  savedProgress: any | null;
  
  // Actions
  startSession: (userInput: string) => Promise<void>;
  selectMode: (mode: InputMode) => Promise<void>;
  submitAnswer: (answer: string | string[]) => Promise<void>;
  goBack: () => Promise<void>;
  skipStep: () => Promise<void>;
  getProgress: () => Promise<void>;
  generatePrompt: () => Promise<any>;
  reset: () => void;
  setError: (error: string | null) => void;
  
  // New actions
  generateAuto: (input: string) => Promise<void>;
  saveProgress: () => void;
  restoreProgress: () => void;
  clearProgress: () => void;
}

const initialState: PromptSession & { autoResult: AutoGenerationResult | null; savedProgress: any | null } = {
  sessionId: '',
  mode: null,
  stage: 'input',
  currentStep: null,
  progress: {
    mode: 'layered_guided',
    currentStep: 0,
    totalSteps: 0,
    percentage: 0
  },
  answers: {},
  loading: false,
  error: null,
  autoResult: null,
  savedProgress: null
};

export const usePromptStore = create<PromptState>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        /**
         * 开始新的会话
         */
        startSession: async (userInput: string) => {
          set({ loading: true, error: null });
          try {
            const response = await promptAPI.startSession(userInput);
            set({
              sessionId: response.data.sessionId,
              stage: 'mode_selection',
              loading: false
            });
          } catch (error: any) {
            set({ 
              error: error.message || '启动会话失败', 
              loading: false 
            });
          }
        },

        /**
         * 选择输入模式
         */
        selectMode: async (mode: InputMode) => {
          const { sessionId } = get();
          if (!sessionId) {
            set({ error: '会话ID不存在' });
            return;
          }

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.selectInputMode(sessionId, mode);
            set({
              mode,
              stage: 'filling',
              currentStep: response.data.guidedStep || null,
              loading: false
            });
            
            // 获取初始进度
            await get().getProgress();
          } catch (error: any) {
            set({ 
              error: error.message || '选择模式失败', 
              loading: false 
            });
          }
        },

        /**
         * 提交答案
         */
        submitAnswer: async (answer: string | string[]) => {
          const { sessionId, currentStep } = get();
          if (!sessionId) {
            set({ error: '会话ID不存在' });
            return;
          }

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.submitAnswer(sessionId, answer);
            
            // 更新答案记录
            if (currentStep) {
              const key = generateAnswerKey(currentStep);
              set(state => ({
                answers: { ...state.answers, [key]: answer }
              }));
            }

            if (response.data.completed) {
              set({ 
                stage: 'preview', 
                currentStep: null,
                loading: false 
              });
            } else {
              set({
                currentStep: response.data.nextStep || null,
                loading: false
              });
              
              // 更新进度
              await get().getProgress();
            }
          } catch (error: any) {
            set({ 
              error: error.message || '提交答案失败', 
              loading: false 
            });
          }
        },

        /**
         * 返回上一步
         */
        goBack: async () => {
          const { sessionId } = get();
          if (!sessionId) {
            set({ error: '会话ID不存在' });
            return;
          }

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.goBack(sessionId);
            set({
              currentStep: response.data.previousStep || null,
              loading: false
            });
            
            // 更新进度
            await get().getProgress();
          } catch (error: any) {
            set({ 
              error: error.message || '返回失败', 
              loading: false 
            });
          }
        },

        /**
         * 跳过当前步骤
         */
        skipStep: async () => {
          const { sessionId } = get();
          if (!sessionId) {
            set({ error: '会话ID不存在' });
            return;
          }

          set({ loading: true, error: null });
          try {
            const response = await promptAPI.skipStep(sessionId);
            
            if (response.data.completed) {
              set({ 
                stage: 'preview', 
                currentStep: null,
                loading: false 
              });
            } else {
              set({
                currentStep: response.data.nextStep || null,
                loading: false
              });
            }
            
            // 更新进度
            await get().getProgress();
          } catch (error: any) {
            set({ 
              error: error.message || '跳过失败', 
              loading: false 
            });
          }
        },

        /**
         * 获取当前进度
         */
        getProgress: async () => {
          const { sessionId } = get();
          if (!sessionId) return;

          try {
            const response = await promptAPI.getProgress(sessionId);
            set({ progress: response.data });
          } catch (error: any) {
            console.error('获取进度失败:', error);
          }
        },

        /**
         * 生成最终 Prompt
         */
        generatePrompt: async () => {
          const { sessionId } = get();
          if (!sessionId) {
            set({ error: '会话ID不存在' });
            return null;
          }

          set({ loading: true, error: null });
          try {
            // 选择生成模式
            await promptAPI.selectGenerationMode(sessionId, 'single');
            
            // 生成 Prompt
            const response = await promptAPI.generatePrompt(sessionId);
            
            set({
              stage: 'completed',
              loading: false
            });
            
            return response.data;
          } catch (error: any) {
            set({ 
              error: error.message || '生成失败', 
              loading: false 
            });
            return null;
          }
        },

        /**
         * 重置状态
         */
        reset: () => {
          set(initialState);
        },

        /**
         * 设置错误信息
         */
        setError: (error: string | null) => {
          set({ error });
        },

        /**
         * 自动生成模式
         */
        generateAuto: async (input: string) => {
          set({ loading: true, error: null });
          try {
            // Call auto-generate API
            const response = await promptAPI.autoGenerate(input);
            
            set({
              autoResult: response.data,
              mode: 'auto',
              stage: 'preview',
              loading: false
            });
          } catch (error: any) {
            set({ 
              error: error.message || '自动生成失败', 
              loading: false 
            });
          }
        },

        /**
         * 保存当前进度到 sessionStorage
         */
        saveProgress: () => {
          const state = get();
          const progressData = {
            sessionId: state.sessionId,
            mode: state.mode,
            stage: state.stage,
            currentStep: state.currentStep,
            progress: state.progress,
            answers: state.answers,
            autoResult: state.autoResult,
            timestamp: Date.now()
          };
          
          storageService.saveProgress(progressData);
        },

        /**
         * 从 sessionStorage 恢复进度
         */
        restoreProgress: () => {
          try {
            const progressData = storageService.loadProgress();
            
            if (progressData) {
              // Check if progress is recent (within 24 hours)
              const isRecent = Date.now() - progressData.timestamp < 24 * 60 * 60 * 1000;
              
              if (isRecent) {
                set({
                  sessionId: progressData.sessionId,
                  mode: progressData.mode,
                  stage: progressData.stage,
                  currentStep: progressData.currentStep,
                  progress: progressData.progress,
                  answers: progressData.answers,
                  autoResult: progressData.autoResult,
                  savedProgress: progressData
                });
                
                console.log('[PromptStore] Progress restored from storage');
              } else {
                // Clear old progress
                storageService.clearProgress();
                console.log('[PromptStore] Old progress cleared');
              }
            }
          } catch (error) {
            console.error('[PromptStore] Failed to restore progress:', error);
            storageService.clearProgress();
          }
        },

        /**
         * 清除保存的进度
         */
        clearProgress: () => {
          storageService.clearProgress();
          set({ savedProgress: null });
        }
      }),
      {
        name: 'prompt-storage',
        partialize: (state) => ({
          sessionId: state.sessionId,
          mode: state.mode,
          answers: state.answers
        })
      }
    )
  )
);

/**
 * 生成答案键
 */
function generateAnswerKey(step: UnifiedStep): string {
  if (step.subDimension) {
    return `${step.dimension}.${step.subDimension}.${step.field}`;
  } else if (step.dimension) {
    return `${step.dimension}.${step.field}`;
  } else {
    return step.field;
  }
}

export default usePromptStore;

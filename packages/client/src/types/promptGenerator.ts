/**
 * Prompt 生成器类型定义
 */

// 生成模式
export type GenerationMode = 'auto' | 'layered_guided';

// 场景输入
export interface SceneInput {
  text: string;
  mode: GenerationMode;
}

// 自动生成结果
export interface AutoGenerationResult {
  prompt: string;
  analysis: {
    detected: string[];
    missing: string[];
    confidence: number;
  };
  statistics: {
    wordCount: number;
    charCount: number;
    qualityScore: number;
    dimensions: string[];
  };
  suggestions: string[];
}

// 填空式步骤
export interface GuidedStep {
  id: string;
  dimension: string;
  field: string;
  question: string;
  options?: string[];
  hint?: string;
  required: boolean;
  defaultValue?: string;
}

// 填空式会话
export interface GuidedSession {
  sessionId: string;
  inputMode: string;
  originalInput: string;
  steps: GuidedStep[];
  currentStepIndex: number;
  answers: Record<string, string>;
  completed: boolean;
}

// 填空式生成结果
export interface GuidedGenerationResult {
  prompt: string;
  statistics: {
    wordCount: number;
    charCount: number;
    qualityScore: number;
    stepsCompleted: number;
  };
}

// 历史记录项
export interface HistoryItem {
  id: string;
  timestamp: number;
  input: string;
  mode: GenerationMode;
  result: string;
  statistics?: {
    wordCount: number;
    charCount: number;
  };
}

// API 请求类型
export interface AutoGenerateRequest {
  input: string;
}

export interface StartGuidedSessionRequest {
  input: string;
}

export interface SubmitAnswerRequest {
  sessionId: string;
  answer: string;
}

export interface GeneratePromptRequest {
  sessionId: string;
}

// API 响应类型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

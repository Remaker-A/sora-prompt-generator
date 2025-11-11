/**
 * Prompt 构建系统类型定义
 */

// 输入模式
export type InputMode = 'layered_guided' | 'auto';

// 生成模式
export type GenerationMode = 'single' | 'sequence';

// 流程阶段
export type FlowStage =
  | 'input'
  | 'mode_selection'
  | 'filling'
  | 'preview'
  | 'completed';

// 统一步骤接口
export interface UnifiedStep {
  stepId: string;
  mode: 'layered_guided';
  layer?: number;
  dimension?: string;
  subDimension?: string;
  field: string;
  question: string;
  options: UnifiedOption[];
  required: boolean;
  defaultValue?: string;
  hint?: string;
  dependencies?: string[];
}

// 选项接口
export interface UnifiedOption {
  value: string;
  label: string;
  description?: string;
  icon?: string;
  preview?: string;
}

// 进度信息
export interface ProgressInfo {
  mode: InputMode;
  currentStep: number;
  totalSteps: number;
  percentage: number;
  currentLayer?: number;
  totalLayers?: number;
  selectedDimensions?: string[];
  completedFields?: string[];
}

// Prompt 会话
export interface PromptSession {
  sessionId: string;
  mode: InputMode | null;
  stage: FlowStage;
  currentStep: UnifiedStep | null;
  progress: ProgressInfo;
  answers: Record<string, any>;
  loading: boolean;
  error: string | null;
}

// API 响应类型
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
}

// 开始会话响应
export interface StartSessionResponse {
  sessionId: string;
  stage: string;
  message: string;
  options: Array<{
    value: string;
    label: string;
    description: string;
  }>;
}

// 选择模式响应
export interface SelectModeResponse {
  success: boolean;
  stage: string;
  message: string;
  guidedStep?: UnifiedStep;
}

// 提交答案响应
export interface SubmitAnswerResponse {
  success: boolean;
  nextStep?: UnifiedStep;
  completed?: boolean;
  message?: string;
  layerChanged?: boolean;
  newLayer?: number;
  modeInfo?: {
    mode: InputMode;
    currentLayer?: number;
    totalLayers?: number;
  };
}

// 生成 Prompt 响应
export interface GeneratePromptResponse {
  success: boolean;
  prompt: string;
  negativePrompt: string;
  metadata: Record<string, any>;
  message: string;
}

// ============================================================================
// New Types for Enhanced Features
// ============================================================================

// History Item
export interface HistoryItem {
  id: string;
  timestamp: number;
  mode: 'layered_guided' | 'auto';
  userInput: string;
  answers: Record<string, any>;
  generatedPrompt?: string;
  preview: string; // First 100 chars of userInput
}

// Auto Generation Result
export interface AutoGenerationResult {
  analysis: {
    detectedElements: string[];
    autoFilledDimensions: string[];
    confidence: number;
  };
  prompt: string;
  metadata: {
    wordCount: number;
    characterCount: number;
    quality: number;
  };
}

// UI State
export interface UIState {
  historyDrawerOpen: boolean;
  exportMenuOpen: boolean;
  helpTooltipVisible: boolean;
  keyboardShortcutsEnabled: boolean;
}

// Validation Result
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

// Export Metadata
export interface ExportMetadata {
  mode: string;
  timestamp: number;
  userInput: string;
  wordCount?: number;
  characterCount?: number;
}

// Error Types
export enum ErrorType {
  VALIDATION = 'validation',
  NETWORK = 'network',
  API = 'api',
  STORAGE = 'storage',
  UNKNOWN = 'unknown'
}

export interface AppError {
  type: ErrorType;
  message: string;
  details?: any;
  recoverable: boolean;
}

// Keyboard Shortcut
export interface KeyboardShortcut {
  key: string;
  modifier?: 'ctrl' | 'cmd' | 'shift' | 'alt';
  description: string;
  action: () => void;
}

// Storage Data
export interface StorageData {
  history: HistoryItem[];
  progress: any;
  lastUpdated: number;
}

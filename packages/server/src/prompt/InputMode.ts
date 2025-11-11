/**
 * 输入模式定义
 */

export enum InputMode {
  /**
   * 填空式生成（平铺式）
   * 用户输入简单描述后，系统引导用户逐个填写各维度元素
   */
  GUIDED = 'guided',

  /**
   * 填空式生成（分层式）
   * 用户输入简单描述后，系统按照"大维度→子类别→具体元素"的三层结构引导填写
   */
  LAYERED_GUIDED = 'layered_guided',

  /**
   * 直接生成
   * 用户输入简单描述后，系统自动匹配和补全元素
   */
  AUTO = 'auto'
}

export interface SimplePromptInput {
  text: string; // 用户的简单描述，如："长发女孩，穿着长裙在走"
}

export interface ParsedPromptElements {
  // 从简单描述中解析出的元素
  character?: {
    gender?: string;
    age?: string;
    hair?: string;
    clothing?: string;
  };
  action?: string[];
  scene?: string;
  detected: string[]; // 检测到的关键词
  missing: string[];  // 缺失的维度
}

export interface GuidedInputStep {
  dimension: string;      // 维度名称
  field: string;          // 字段名称
  question: string;       // 问题
  options?: string[];     // 可选项
  required: boolean;      // 是否必填
  defaultValue?: string;  // 默认值
  hint?: string;          // 提示信息
}

export interface GuidedInputSession {
  sessionId: string;
  inputMode: InputMode.GUIDED;
  originalInput: string;
  parsedElements: ParsedPromptElements;
  steps: GuidedInputStep[];
  currentStepIndex: number;
  answers: Record<string, any>;
  completed: boolean;
}

export interface AutoInputResult {
  inputMode: InputMode.AUTO;
  originalInput: string;
  parsedElements: ParsedPromptElements;
  autoFilledComponents: any;
  confidence: number; // 0-100，自动填充的置信度
  suggestions: string[]; // 改进建议
}

/**
 * 序列生成器接口
 * 定义多次生成模块的标准接口，预留与一致性系统集成的扩展点
 */

import { PromptComponents } from '../../types/prompt';
import { ConsistencyAnchor, SegmentState, ConsistencyValidationResult } from './IConsistencyTracker';

export interface SequenceGenerationOptions {
  // 基础选项
  projectId: string;
  totalSegments: number;
  
  // 一致性选项（预留）
  enableConsistencyTracking?: boolean;
  enableConsistencyValidation?: boolean;
  consistencyThreshold?: number; // 0-100，低于此分数将警告
  
  // 优化选项
  optimizationLevel?: 'basic' | 'standard' | 'maximum';
  includeTransitionHints?: boolean;
  
  // 扩展选项（预留给一致性系统）
  customConsistencyRules?: ConsistencyRule[];
  autoFixInconsistencies?: boolean;
}

export interface ConsistencyRule {
  id: string;
  name: string;
  type: 'character' | 'scene' | 'style' | 'temporal';
  description: string;
  validator: (current: SegmentState, previous: SegmentState) => boolean;
  priority: number;
}

export interface SequenceSegmentInput {
  segmentId: string;
  segmentIndex: number;
  components: Partial<PromptComponents>;
  customElements?: string[];
  
  // 可选的手动状态覆盖
  manualStateOverride?: Partial<SegmentState>;
}

export interface SequenceSegmentOutput {
  segmentId: string;
  segmentIndex: number;
  prompt: string;
  negativePrompt: string;
  
  // 元数据
  metadata: {
    wordCount: number;
    characterCount: number;
    qualityScore: number;
    consistencyScore?: number; // 与前一片段的一致性分数
    generatedAt: Date;
  };

  // 状态信息
  state: SegmentState;
  
  // 一致性信息（预留）
  consistencyInfo?: {
    anchors: ConsistencyAnchor[];
    validation?: ConsistencyValidationResult;
    appliedFixes?: string[];
  };

  // 过渡信息
  transitionInfo: {
    fromPreviousSegment?: string;
    toNextSegment?: string;
    transitionType?: 'cut' | 'fade' | 'continuous';
  };
}

export interface SequenceBatchOutput {
  projectId: string;
  segments: SequenceSegmentOutput[];
  
  // 整体统计
  statistics: {
    totalSegments: number;
    averageQualityScore: number;
    averageConsistencyScore?: number;
    totalWordCount: number;
    generationTime: number; // 毫秒
  };

  // 整体一致性报告（预留）
  consistencyReport?: {
    overallScore: number;
    issues: Array<{
      segmentIds: string[];
      issue: string;
      severity: 'low' | 'medium' | 'high';
    }>;
    recommendations: string[];
  };
}

/**
 * 序列生成器接口
 * 定义多次生成的标准方法
 */
export interface ISequenceGenerator {
  /**
   * 初始化序列生成器
   */
  initialize(options: SequenceGenerationOptions): Promise<void>;

  /**
   * 生成单个片段
   * 自动考虑前一片段的状态
   */
  generateSegment(input: SequenceSegmentInput): Promise<SequenceSegmentOutput>;

  /**
   * 批量生成整个序列
   * 自动处理片段间的连续性
   */
  generateSequence(inputs: SequenceSegmentInput[]): Promise<SequenceBatchOutput>;

  /**
   * 重新生成特定片段
   * 保持与前后片段的一致性
   */
  regenerateSegment(
    segmentId: string,
    newComponents: Partial<PromptComponents>
  ): Promise<SequenceSegmentOutput>;

  /**
   * 插入新片段
   * 在两个现有片段之间插入新内容
   */
  insertSegment(
    afterSegmentId: string,
    input: SequenceSegmentInput
  ): Promise<SequenceSegmentOutput>;

  /**
   * 获取序列状态
   */
  getSequenceState(projectId: string): Promise<{
    segments: SequenceSegmentOutput[];
    currentSegmentCount: number;
    lastGeneratedAt: Date;
  }>;

  /**
   * 验证序列一致性（预留）
   * 后续与ConsistencyValidatorService集成
   */
  validateSequenceConsistency(projectId: string): Promise<ConsistencyValidationResult>;

  /**
   * 优化序列一致性（预留）
   * 后续与GPTOptimizerService集成
   */
  optimizeSequenceConsistency(projectId: string): Promise<{
    optimizedSegments: SequenceSegmentOutput[];
    improvements: string[];
  }>;

  /**
   * 清除序列数据
   */
  clearSequence(projectId: string): Promise<void>;
}

/**
 * 序列生成器配置
 */
export interface SequenceGeneratorConfig {
  // 一致性跟踪器（后续注入）
  consistencyTracker?: any; // IConsistencyTracker

  // 一致性验证器（后续注入）
  consistencyValidator?: any; // ConsistencyValidatorService

  // GPT优化器（后续注入）
  gptOptimizer?: any; // GPTOptimizerService

  // 缓存配置
  enableCache?: boolean;
  cacheExpiration?: number; // 秒

  // 日志配置
  enableLogging?: boolean;
  logLevel?: 'debug' | 'info' | 'warn' | 'error';
}

/**
 * 序列生成事件
 * 用于监听生成过程中的事件
 */
export interface SequenceGenerationEvents {
  onSegmentStart?: (segmentId: string) => void;
  onSegmentComplete?: (output: SequenceSegmentOutput) => void;
  onSegmentError?: (segmentId: string, error: Error) => void;
  onConsistencyIssue?: (issue: any) => void;
  onSequenceComplete?: (output: SequenceBatchOutput) => void;
}

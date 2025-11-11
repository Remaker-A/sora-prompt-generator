/**
 * 生成模式枚举
 */

export enum GenerationMode {
  /**
   * 单次生成模式
   * - 专注于当前prompt的质量和完整性
   * - 不考虑前后一致性
   * - 适合独立场景生成
   */
  SINGLE = 'single',

  /**
   * 多次生成模式（序列模式）
   * - 考虑前后片段的一致性
   * - 维护角色特征的连续性
   * - 适合连续视频生成
   */
  SEQUENCE = 'sequence'
}

export interface GenerationConfig {
  mode: GenerationMode;
  
  // 单次生成配置
  singleConfig?: {
    focusOnQuality: boolean;
    includeAllDetails: boolean;
    optimizationLevel: 'basic' | 'standard' | 'maximum';
  };

  // 多次生成配置
  sequenceConfig?: {
    enableConsistency: boolean;
    trackPreviousState: boolean;
    segmentId?: string;
    previousSegmentId?: string;
    totalSegments?: number;
  };
}

export interface GenerationContext {
  mode: GenerationMode;
  config: GenerationConfig;
  
  // 当前片段信息
  currentSegment?: {
    id: string;
    index: number;
  };

  // 前一片段状态（仅序列模式）
  previousState?: {
    characterPositions: string[];
    cameraPosition: string;
    lighting: string;
    environmentState: string;
    endingFrame: any;
  };

  // 下一片段预期（仅序列模式）
  nextSegmentHint?: {
    expectedStartState: string;
    transitionType: string;
  };
}

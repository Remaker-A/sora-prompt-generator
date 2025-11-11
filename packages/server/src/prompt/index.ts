/**
 * Prompt智能构建系统 - 统一导出
 */

// 核心构建器
export { ElementLibrary } from './ElementLibrary';
export { TemplateSystem } from './TemplateSystem';
export { PromptBuilder, BuildOptions } from './PromptBuilder';

// 生成模式
export { GenerationMode, GenerationConfig, GenerationContext } from './GenerationMode';

// 生成策略
export { SingleGenerationStrategy, SingleGenerationInput, SingleGenerationResult } from './SingleGenerationStrategy';
export { SequenceGenerationStrategy, SequenceGenerationInput, SequenceGenerationResult } from './SequenceGenerationStrategy';

// 生成管理器
export { PromptGenerationManager, GenerationRequest } from './PromptGenerationManager';

// 接口定义（用于扩展）
export { 
  ISequenceGenerator,
  SequenceGenerationOptions,
  SequenceSegmentInput,
  SequenceSegmentOutput,
  SequenceBatchOutput
} from './interfaces/ISequenceGenerator';

export {
  IConsistencyTracker,
  ConsistencyAnchor,
  SegmentState,
  ConsistencyValidationResult,
  ConsistencyTrackerPlaceholder
} from './interfaces/IConsistencyTracker';

// 便捷工厂函数
export function createPromptBuilder() {
  return new PromptBuilder();
}

export function createGenerationManager() {
  return new PromptGenerationManager();
}

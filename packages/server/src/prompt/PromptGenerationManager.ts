/**
 * Prompt生成管理器
 * 统一管理单次生成和序列生成两种模式
 */

import { GenerationMode, GenerationConfig, GenerationContext } from './GenerationMode';
import { SingleGenerationStrategy, SingleGenerationInput, SingleGenerationResult } from './SingleGenerationStrategy';
import { SequenceGenerationStrategy, SequenceGenerationInput, SequenceGenerationResult } from './SequenceGenerationStrategy';
import { PromptComponents } from '../types/prompt';

export type GenerationResult = SingleGenerationResult | SequenceGenerationResult;

export interface GenerationRequest {
  mode: GenerationMode;
  components: Partial<PromptComponents>;
  customElements?: string[];
  config?: Partial<GenerationConfig>;
  
  // 序列模式专用
  context?: Partial<GenerationContext>;
  consistencyAnchors?: string[];
}

export class PromptGenerationManager {
  private singleStrategy: SingleGenerationStrategy;
  private sequenceStrategy: SequenceGenerationStrategy;

  constructor() {
    this.singleStrategy = new SingleGenerationStrategy();
    this.sequenceStrategy = new SequenceGenerationStrategy();
  }

  /**
   * 生成prompt（自动选择策略）
   */
  generate(request: GenerationRequest): GenerationResult {
    // 验证请求
    this.validateRequest(request);

    // 根据模式选择策略
    if (request.mode === GenerationMode.SINGLE) {
      return this.generateSingle(request);
    } else {
      return this.generateSequence(request);
    }
  }

  /**
   * 单次生成
   */
  private generateSingle(request: GenerationRequest): SingleGenerationResult {
    const input: SingleGenerationInput = {
      components: request.components,
      customElements: request.customElements,
      optimizationLevel: request.config?.singleConfig?.optimizationLevel || 'standard'
    };

    return this.singleStrategy.generate(input);
  }

  /**
   * 序列生成
   */
  private generateSequence(request: GenerationRequest): SequenceGenerationResult {
    // 构建完整的上下文
    const context: GenerationContext = {
      mode: GenerationMode.SEQUENCE,
      config: this.buildGenerationConfig(request),
      currentSegment: request.context?.currentSegment,
      previousState: request.context?.previousState,
      nextSegmentHint: request.context?.nextSegmentHint
    };

    const input: SequenceGenerationInput = {
      components: request.components,
      customElements: request.customElements,
      context,
      consistencyAnchors: request.consistencyAnchors
    };

    return this.sequenceStrategy.generate(input);
  }

  /**
   * 批量生成
   */
  batchGenerate(requests: GenerationRequest[]): GenerationResult[] {
    // 如果所有请求都是单次模式
    if (requests.every(r => r.mode === GenerationMode.SINGLE)) {
      const inputs: SingleGenerationInput[] = requests.map(r => ({
        components: r.components,
        customElements: r.customElements,
        optimizationLevel: r.config?.singleConfig?.optimizationLevel || 'standard'
      }));
      return this.singleStrategy.batchGenerate(inputs);
    }

    // 如果所有请求都是序列模式
    if (requests.every(r => r.mode === GenerationMode.SEQUENCE)) {
      const inputs: SequenceGenerationInput[] = requests.map((r, index) => {
        const context: GenerationContext = {
          mode: GenerationMode.SEQUENCE,
          config: this.buildGenerationConfig(r),
          currentSegment: {
            id: r.context?.currentSegment?.id || `segment_${index}`,
            index
          }
        };

        return {
          components: r.components,
          customElements: r.customElements,
          context,
          consistencyAnchors: r.consistencyAnchors
        };
      });

      return this.sequenceStrategy.batchGenerate(inputs);
    }

    // 混合模式：逐个处理
    return requests.map(request => this.generate(request));
  }

  /**
   * 构建生成配置
   */
  private buildGenerationConfig(request: GenerationRequest): GenerationConfig {
    return {
      mode: request.mode,
      singleConfig: request.config?.singleConfig || {
        focusOnQuality: true,
        includeAllDetails: true,
        optimizationLevel: 'standard'
      },
      sequenceConfig: request.config?.sequenceConfig || {
        enableConsistency: true,
        trackPreviousState: true
      }
    };
  }

  /**
   * 验证请求
   */
  private validateRequest(request: GenerationRequest): void {
    if (!request.mode) {
      throw new Error('Generation mode is required');
    }

    if (!request.components) {
      throw new Error('Components are required');
    }

    // 序列模式需要额外的验证
    if (request.mode === GenerationMode.SEQUENCE) {
      if (!request.context?.currentSegment) {
        console.warn('Sequence mode: currentSegment is recommended for better tracking');
      }
    }
  }

  /**
   * 获取模式建议
   */
  suggestMode(scenario: {
    isStandalone: boolean;
    needsConsistency: boolean;
    segmentCount: number;
  }): GenerationMode {
    // 如果是独立场景或只有一个片段，建议单次模式
    if (scenario.isStandalone || scenario.segmentCount === 1) {
      return GenerationMode.SINGLE;
    }

    // 如果需要一致性或有多个片段，建议序列模式
    if (scenario.needsConsistency || scenario.segmentCount > 1) {
      return GenerationMode.SEQUENCE;
    }

    // 默认单次模式
    return GenerationMode.SINGLE;
  }

  /**
   * 获取策略信息
   */
  getStrategyInfo(mode: GenerationMode): {
    name: string;
    description: string;
    features: string[];
    bestFor: string[];
  } {
    if (mode === GenerationMode.SINGLE) {
      return {
        name: '单次生成模式',
        description: '专注于生成高质量的单个prompt，不考虑前后一致性',
        features: [
          '完整的6大维度描述',
          '最大化单个prompt质量',
          '独立优化',
          '快速生成'
        ],
        bestFor: [
          '独立场景生成',
          '测试和实验',
          '单张图片/短视频',
          '不需要连续性的内容'
        ]
      };
    } else {
      return {
        name: '序列生成模式',
        description: '考虑前后片段的一致性，维护角色和场景的连续性',
        features: [
          '角色特征一致性保证',
          '场景连续性维护',
          '状态跟踪和传递',
          '过渡提示生成',
          '一致性评分'
        ],
        bestFor: [
          '连续视频生成',
          '故事叙述',
          '角色动画',
          '需要保持一致性的多段内容'
        ]
      };
    }
  }
}

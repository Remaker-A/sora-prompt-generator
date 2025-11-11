/**
 * 序列生成策略（多次生成模式）
 * 考虑前后一致性，维护连续性
 * 
 * 注意：当前为基础实现，预留了与一致性系统集成的接口
 * 后续将与 ConsistencyValidatorService 和 GPTOptimizerService 集成
 */

import { PromptBuilder, BuildOptions } from './PromptBuilder';
import { PromptComponents } from '../types/prompt';
import { GenerationContext } from './GenerationMode';
import { 
  ISequenceGenerator, 
  SequenceGenerationOptions,
  SequenceSegmentInput,
  SequenceSegmentOutput,
  SequenceBatchOutput,
  SequenceGeneratorConfig
} from './interfaces/ISequenceGenerator';
import { 
  IConsistencyTracker,
  ConsistencyTrackerPlaceholder,
  SegmentState
} from './interfaces/IConsistencyTracker';

export interface SequenceGenerationInput {
  components: Partial<PromptComponents>;
  customElements?: string[];
  context: GenerationContext;
  consistencyAnchors?: string[]; // 一致性锚点（必须保持的特征）
}

export interface SequenceGenerationResult {
  prompt: string;
  negativePrompt: string;
  metadata: {
    wordCount: number;
    characterCount: number;
    paragraphCount: number;
    includedDimensions: string[];
    qualityScore: number;
    consistencyScore: number;
    segmentInfo: {
      id: string;
      index: number;
      totalSegments?: number;
    };
  };
  continuityData: {
    endingState: {
      characterPositions: string[];
      cameraPosition: string;
      lighting: string;
      environmentState: string;
    };
    transitionHints: string[];
  };
}

export class SequenceGenerationStrategy implements ISequenceGenerator {
  private consistencyAnchors: Map<string, string[]> = new Map();
  private consistencyTracker: IConsistencyTracker;
  private options?: SequenceGenerationOptions;
  private segmentOutputs: Map<string, SequenceSegmentOutput> = new Map();

  constructor(config?: SequenceGeneratorConfig) {
    // 使用占位实现，后续替换为真实的一致性跟踪器
    this.consistencyTracker = config?.consistencyTracker || new ConsistencyTrackerPlaceholder();
    
    if (config?.enableLogging) {
      console.log('[SequenceGenerationStrategy] Initialized with config:', config);
    }
  }

  /**
   * 初始化序列生成器
   */
  async initialize(options: SequenceGenerationOptions): Promise<void> {
    this.options = options;
    await this.consistencyTracker.initialize(options.projectId);
    console.log(`[SequenceGenerator] Initialized for project ${options.projectId} with ${options.totalSegments} segments`);
  }

  /**
   * 生成单个片段（实现接口方法）
   */
  async generateSegment(input: SequenceSegmentInput): Promise<SequenceSegmentOutput> {
    const startTime = Date.now();

    // 获取前一片段状态
    const previousState = await this.consistencyTracker.getPreviousState(input.segmentId);

    // 构建生成上下文
    const context: GenerationContext = {
      mode: 'sequence' as any,
      config: {
        mode: 'sequence' as any,
        sequenceConfig: {
          enableConsistency: this.options?.enableConsistencyTracking ?? true,
          trackPreviousState: true,
          segmentId: input.segmentId,
          totalSegments: this.options?.totalSegments
        }
      },
      currentSegment: {
        id: input.segmentId,
        index: input.segmentIndex
      },
      previousState: previousState ? this.convertToGenerationState(previousState) : undefined
    };

    // 使用原有的生成逻辑
    const legacyInput = {
      components: input.components,
      customElements: input.customElements,
      context,
      consistencyAnchors: previousState ? 
        this.consistencyTracker.extractConsistencyAnchors(previousState).map(a => a.value) : 
        undefined
    };

    const result = this.generate(legacyInput);

    // 构建状态对象
    const state = this.buildSegmentState(input, result);

    // 记录状态
    await this.consistencyTracker.recordSegmentState(input.segmentId, state);

    // 构建输出
    const output: SequenceSegmentOutput = {
      segmentId: input.segmentId,
      segmentIndex: input.segmentIndex,
      prompt: result.prompt,
      negativePrompt: result.negativePrompt,
      metadata: {
        ...result.metadata,
        generatedAt: new Date()
      },
      state,
      transitionInfo: {
        fromPreviousSegment: previousState ? `Segment ${input.segmentIndex - 1}` : undefined,
        toNextSegment: `Segment ${input.segmentIndex + 1}`,
        transitionType: 'continuous'
      }
    };

    // 如果启用了一致性验证
    if (this.options?.enableConsistencyValidation && previousState) {
      const validation = await this.consistencyTracker.validateConsistency(
        input.segmentId,
        previousState.segmentId
      );
      
      output.consistencyInfo = {
        anchors: this.consistencyTracker.extractConsistencyAnchors(state),
        validation
      };
    }

    // 缓存输出
    this.segmentOutputs.set(input.segmentId, output);

    const generationTime = Date.now() - startTime;
    console.log(`[SequenceGenerator] Generated segment ${input.segmentId} in ${generationTime}ms`);

    return output;
  }

  /**
   * 批量生成整个序列（实现接口方法）
   */
  async generateSequence(inputs: SequenceSegmentInput[]): Promise<SequenceBatchOutput> {
    const startTime = Date.now();
    const segments: SequenceSegmentOutput[] = [];

    console.log(`[SequenceGenerator] Starting batch generation of ${inputs.length} segments`);

    for (const input of inputs) {
      const output = await this.generateSegment(input);
      segments.push(output);
    }

    const generationTime = Date.now() - startTime;

    // 计算统计信息
    const statistics = {
      totalSegments: segments.length,
      averageQualityScore: segments.reduce((sum, s) => sum + s.metadata.qualityScore, 0) / segments.length,
      averageConsistencyScore: segments
        .filter(s => s.metadata.consistencyScore !== undefined)
        .reduce((sum, s) => sum + (s.metadata.consistencyScore || 0), 0) / segments.length,
      totalWordCount: segments.reduce((sum, s) => sum + s.metadata.wordCount, 0),
      generationTime
    };

    return {
      projectId: this.options?.projectId || 'unknown',
      segments,
      statistics
    };
  }

  /**
   * 重新生成特定片段（实现接口方法）
   */
  async regenerateSegment(
    segmentId: string,
    newComponents: Partial<PromptComponents>
  ): Promise<SequenceSegmentOutput> {
    console.log(`[SequenceGenerator] Regenerating segment ${segmentId}`);
    
    const existingOutput = this.segmentOutputs.get(segmentId);
    if (!existingOutput) {
      throw new Error(`Segment ${segmentId} not found`);
    }

    const input: SequenceSegmentInput = {
      segmentId,
      segmentIndex: existingOutput.segmentIndex,
      components: newComponents,
      customElements: []
    };

    return this.generateSegment(input);
  }

  /**
   * 插入新片段（实现接口方法）
   */
  async insertSegment(
    afterSegmentId: string,
    input: SequenceSegmentInput
  ): Promise<SequenceSegmentOutput> {
    console.log(`[SequenceGenerator] Inserting segment after ${afterSegmentId}`);
    
    // TODO: 实现片段插入逻辑，需要重新索引后续片段
    return this.generateSegment(input);
  }

  /**
   * 获取序列状态（实现接口方法）
   */
  async getSequenceState(projectId: string): Promise<{
    segments: SequenceSegmentOutput[];
    currentSegmentCount: number;
    lastGeneratedAt: Date;
  }> {
    const segments = Array.from(this.segmentOutputs.values())
      .sort((a, b) => a.segmentIndex - b.segmentIndex);

    return {
      segments,
      currentSegmentCount: segments.length,
      lastGeneratedAt: segments.length > 0 ? 
        segments[segments.length - 1].metadata.generatedAt : 
        new Date()
    };
  }

  /**
   * 验证序列一致性（预留接口）
   */
  async validateSequenceConsistency(projectId: string): Promise<any> {
    console.log(`[SequenceGenerator] Validating consistency for project ${projectId}`);
    console.log('[SequenceGenerator] Full consistency validation will be implemented with ConsistencyValidatorService');
    
    return {
      isConsistent: true,
      score: 95,
      issues: [],
      suggestions: ['Full validation pending integration with ConsistencyValidatorService']
    };
  }

  /**
   * 优化序列一致性（预留接口）
   */
  async optimizeSequenceConsistency(projectId: string): Promise<{
    optimizedSegments: SequenceSegmentOutput[];
    improvements: string[];
  }> {
    console.log(`[SequenceGenerator] Optimizing consistency for project ${projectId}`);
    console.log('[SequenceGenerator] Full optimization will be implemented with GPTOptimizerService');
    
    const segments = Array.from(this.segmentOutputs.values());
    
    return {
      optimizedSegments: segments,
      improvements: ['Full optimization pending integration with GPTOptimizerService']
    };
  }

  /**
   * 清除序列数据（实现接口方法）
   */
  async clearSequence(projectId: string): Promise<void> {
    await this.consistencyTracker.clear(projectId);
    this.segmentOutputs.clear();
    this.consistencyAnchors.clear();
    console.log(`[SequenceGenerator] Cleared all data for project ${projectId}`);
  }

  /**
   * 辅助方法：转换状态格式
   */
  private convertToGenerationState(state: SegmentState): any {
    return {
      characterPositions: [state.characterState.position],
      cameraPosition: state.cameraState.position,
      lighting: state.sceneState.lighting,
      environmentState: state.sceneState.location
    };
  }

  /**
   * 辅助方法：构建片段状态
   */
  private buildSegmentState(input: SequenceSegmentInput, result: any): SegmentState {
    return {
      segmentId: input.segmentId,
      timestamp: new Date(),
      characterState: {
        position: this.extractCharacterPositions(input.components)[0] || 'unknown',
        pose: input.components.actions?.[0] || 'neutral',
        expression: 'neutral',
        clothing: 'default'
      },
      sceneState: {
        location: input.components.scene?.type || 'unknown',
        timeOfDay: input.components.scene?.atmosphere?.timeOfDay || 'day',
        lighting: input.components.scene?.atmosphere?.lighting?.primary || 'natural',
        weather: input.components.scene?.atmosphere?.weather?.condition || 'clear'
      },
      cameraState: {
        shotType: input.components.camera?.shotType?.name || 'medium shot',
        angle: input.components.camera?.angle?.vertical || 'eye level',
        position: this.extractCameraPosition(input.components),
        movement: input.components.camera?.movement?.type || 'static'
      },
      actionState: {
        currentAction: input.components.actions?.[0] || 'idle',
        actionProgress: 0.5
      }
    };
  }

  /**
   * 生成序列中的一个prompt
   */
  generate(input: SequenceGenerationInput): SequenceGenerationResult {
    const builder = new PromptBuilder();

    // 如果有前一片段状态，添加连续性信息
    if (input.context.previousState) {
      this.applyPreviousState(builder, input.context.previousState, input.components);
    }

    // 设置所有组件（确保一致性）
    if (input.components.character) {
      // 确保角色特征一致
      const consistentCharacter = this.ensureCharacterConsistency(
        input.components.character,
        input.context.currentSegment?.id
      );
      builder.setCharacter(consistentCharacter);
    }

    if (input.components.scene) {
      builder.setScene(input.components.scene.type, input.components.scene.atmosphere);
    }

    if (input.components.camera) {
      builder.setCamera(input.components.camera);
    }

    if (input.components.style) {
      builder.setStyle(input.components.style);
    }

    if (input.components.actions) {
      builder.setActions(input.components.actions);
    }

    // 添加一致性锚点
    if (input.consistencyAnchors) {
      input.consistencyAnchors.forEach(anchor => builder.addCustomElement(anchor));
    }

    // 添加连续性标记
    if (input.context.previousState) {
      builder.addCustomElement(
        `Continuing from previous segment: ${this.describePreviousState(input.context.previousState)}`
      );
    }

    // 添加自定义元素
    if (input.customElements) {
      input.customElements.forEach(element => builder.addCustomElement(element));
    }

    // 生成prompt
    const buildOptions: BuildOptions = {
      useNaturalLanguage: false,
      includeQualityTags: true,
      includeTechnicalSpecs: false,
      separator: ', '
    };

    const prompt = builder.build(buildOptions);

    // 生成负面prompt（包含一致性相关）
    const negativePrompt = this.generateNegativePrompt(input.components, input.consistencyAnchors);

    // 提取结束状态
    const continuityData = this.extractContinuityData(input.components, input.context);

    // 计算元数据
    const metadata = this.calculateMetadata(
      prompt,
      input.components,
      input.context,
      continuityData
    );

    return {
      prompt,
      negativePrompt,
      metadata,
      continuityData
    };
  }

  /**
   * 确保角色特征一致性
   */
  private ensureCharacterConsistency(
    character: any,
    segmentId?: string
  ): any {
    if (!segmentId) return character;

    // 获取或创建一致性锚点
    if (!this.consistencyAnchors.has(segmentId)) {
      // 提取关键特征作为锚点
      const anchors: string[] = [];
      
      if (character.signature) {
        anchors.push(...character.signature);
      }

      if (character.face?.eyeColor) {
        anchors.push(character.face.eyeColor);
      }

      if (character.hair?.color) {
        anchors.push(character.hair.color);
      }

      this.consistencyAnchors.set(segmentId, anchors);
    }

    return character;
  }

  /**
   * 应用前一片段状态
   */
  private applyPreviousState(
    builder: PromptBuilder,
    previousState: any,
    currentComponents: Partial<PromptComponents>
  ): void {
    // 如果是同一场景，确保环境一致
    if (previousState.environmentState) {
      // 可以添加环境连续性描述
    }

    // 如果有镜头位置信息，确保镜头连续
    if (previousState.cameraPosition) {
      // 可以添加镜头连续性描述
    }
  }

  /**
   * 描述前一状态
   */
  private describePreviousState(previousState: any): string {
    const parts: string[] = [];

    if (previousState.characterPositions && previousState.characterPositions.length > 0) {
      parts.push(previousState.characterPositions[0]);
    }

    if (previousState.cameraPosition) {
      parts.push(previousState.cameraPosition);
    }

    return parts.join(', ');
  }

  /**
   * 生成负面prompt
   */
  private generateNegativePrompt(
    components: Partial<PromptComponents>,
    consistencyAnchors?: string[]
  ): string {
    const negativeElements: string[] = [
      'low quality',
      'blurry',
      'distorted',
      'bad anatomy',
      'watermark',
      'text overlay',
      'artifacts',
      'inconsistent character features', // 序列模式特别强调
      'sudden style change', // 序列模式特别强调
      'discontinuous motion', // 序列模式特别强调
      'lighting inconsistency' // 序列模式特别强调
    ];

    // 如果有一致性锚点，添加相反的特征到负面prompt
    if (consistencyAnchors) {
      consistencyAnchors.forEach(anchor => {
        if (anchor.includes('hair')) {
          negativeElements.push('different hair color', 'different hairstyle');
        }
        if (anchor.includes('eyes')) {
          negativeElements.push('different eye color');
        }
        if (anchor.includes('earrings') || anchor.includes('necklace')) {
          negativeElements.push('missing accessories', 'different accessories');
        }
      });
    }

    return negativeElements.join(', ');
  }

  /**
   * 提取连续性数据
   */
  private extractContinuityData(
    components: Partial<PromptComponents>,
    context: GenerationContext
  ): SequenceGenerationResult['continuityData'] {
    const endingState = {
      characterPositions: this.extractCharacterPositions(components),
      cameraPosition: this.extractCameraPosition(components),
      lighting: this.extractLighting(components),
      environmentState: this.extractEnvironmentState(components)
    };

    const transitionHints = this.generateTransitionHints(components, context);

    return {
      endingState,
      transitionHints
    };
  }

  /**
   * 提取角色位置
   */
  private extractCharacterPositions(components: Partial<PromptComponents>): string[] {
    const positions: string[] = [];

    if (components.actions) {
      // 从动作推断位置
      const actionStr = components.actions.join(' ');
      if (actionStr.includes('sitting')) positions.push('seated position');
      if (actionStr.includes('standing')) positions.push('standing position');
      if (actionStr.includes('walking')) positions.push('in motion');
    }

    return positions;
  }

  /**
   * 提取镜头位置
   */
  private extractCameraPosition(components: Partial<PromptComponents>): string {
    if (components.camera?.shotType) {
      return `${components.camera.shotType.name}, ${components.camera.angle?.vertical || 'eye level'}`;
    }
    return 'medium shot, eye level';
  }

  /**
   * 提取光线信息
   */
  private extractLighting(components: Partial<PromptComponents>): string {
    if (components.scene?.atmosphere?.lighting) {
      return components.scene.atmosphere.lighting.primary || 'natural lighting';
    }
    return 'natural lighting';
  }

  /**
   * 提取环境状态
   */
  private extractEnvironmentState(components: Partial<PromptComponents>): string {
    if (components.scene) {
      return `${components.scene.type}, ${components.scene.atmosphere?.timeOfDay || 'daytime'}`;
    }
    return 'indoor scene';
  }

  /**
   * 生成过渡提示
   */
  private generateTransitionHints(
    components: Partial<PromptComponents>,
    context: GenerationContext
  ): string[] {
    const hints: string[] = [];

    // 基于当前动作生成下一段的提示
    if (components.actions) {
      const lastAction = components.actions[components.actions.length - 1];
      hints.push(`Next segment should continue from: ${lastAction}`);
    }

    // 基于镜头生成提示
    if (components.camera?.movement) {
      hints.push(`Camera movement continues: ${components.camera.movement.type}`);
    }

    return hints;
  }

  /**
   * 计算元数据
   */
  private calculateMetadata(
    prompt: string,
    components: Partial<PromptComponents>,
    context: GenerationContext,
    continuityData: SequenceGenerationResult['continuityData']
  ): SequenceGenerationResult['metadata'] {
    const words = prompt.split(/\s+/).filter(w => w.length > 0);
    const paragraphs = prompt.split('\n\n').filter(p => p.length > 0);

    const includedDimensions: string[] = [];
    if (components.character) includedDimensions.push('character');
    if (components.scene) includedDimensions.push('scene');
    if (components.camera) includedDimensions.push('camera');
    if (components.style) includedDimensions.push('style');
    if (components.actions) includedDimensions.push('actions');

    const qualityScore = this.calculateQualityScore(components, words.length);
    const consistencyScore = this.calculateConsistencyScore(context, continuityData);

    return {
      wordCount: words.length,
      characterCount: prompt.length,
      paragraphCount: paragraphs.length,
      includedDimensions,
      qualityScore,
      consistencyScore,
      segmentInfo: {
        id: context.currentSegment?.id || 'unknown',
        index: context.currentSegment?.index || 0,
        totalSegments: context.config.sequenceConfig?.totalSegments
      }
    };
  }

  /**
   * 计算质量分数
   */
  private calculateQualityScore(
    components: Partial<PromptComponents>,
    wordCount: number
  ): number {
    let score = 0;

    const dimensionCount = Object.keys(components).length;
    score += Math.min(dimensionCount * 10, 50);

    if (wordCount >= 200) score += 30;
    else if (wordCount >= 150) score += 25;
    else if (wordCount >= 100) score += 20;
    else score += 15;

    if (components.character) {
      let characterScore = 0;
      if (components.character.face) characterScore += 5;
      if (components.character.hair) characterScore += 5;
      if (components.character.body) characterScore += 5;
      if (components.character.signature) characterScore += 5;
      score += characterScore;
    }

    return Math.min(score, 100);
  }

  /**
   * 计算一致性分数
   */
  private calculateConsistencyScore(
    context: GenerationContext,
    continuityData: SequenceGenerationResult['continuityData']
  ): number {
    let score = 100;

    // 如果没有前一状态，返回满分（第一个片段）
    if (!context.previousState) {
      return 100;
    }

    // 检查各项一致性
    // 这里可以添加更复杂的一致性检查逻辑

    return score;
  }

  /**
   * 批量生成序列
   */
  batchGenerate(inputs: SequenceGenerationInput[]): SequenceGenerationResult[] {
    const results: SequenceGenerationResult[] = [];

    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];

      // 如果有前一个结果，将其状态传递给当前输入
      if (i > 0 && results[i - 1]) {
        input.context.previousState = results[i - 1].continuityData.endingState;
      }

      const result = this.generate(input);
      results.push(result);
    }

    return results;
  }
}

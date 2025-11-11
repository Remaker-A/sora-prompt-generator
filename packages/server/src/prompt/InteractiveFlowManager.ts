/**
 * 交互式流程管理器
 * 管理完整的用户交互流程：输入模式选择 → 生成模式选择 → prompt生成
 */

import { InputMode, SimplePromptInput, GuidedInputSession, AutoInputResult } from './InputMode';
import { GenerationMode, GenerationConfig } from './GenerationMode';
import { PromptInputParser } from './PromptInputParser';
import { GuidedInputManager } from './GuidedInputManager';
import { LayeredGuidedInputManager, LayeredSession } from './LayeredGuidedInputManager';
import { UnifiedGuidedInputManager, UnifiedSession } from './UnifiedGuidedInputManager';
import { AutoInputManager } from './AutoInputManager';
import { PromptGenerationManager } from './PromptGenerationManager';

export enum FlowStage {
  INPUT_MODE_SELECTION = 'input_mode_selection',      // 选择输入模式
  GENERATION_MODE_SELECTION = 'generation_mode_selection', // 选择生成模式
  GUIDED_INPUT = 'guided_input',                      // 填空式输入
  AUTO_INPUT = 'auto_input',                          // 自动输入
  CONFIRMATION = 'confirmation',                      // 确认
  GENERATION = 'generation',                          // 生成
  COMPLETED = 'completed'                             // 完成
}

export interface FlowSession {
  sessionId: string;
  stage: FlowStage;
  
  // 用户选择
  inputMode?: InputMode;
  generationMode?: GenerationMode;
  
  // 输入数据
  originalInput?: string;
  
  // 统一填空式会话（支持分层和平铺两种模式）
  unifiedSession?: UnifiedSession;
  
  // 兼容性：保留旧的会话类型
  guidedSession?: GuidedInputSession;
  layeredSession?: LayeredSession;
  
  // 自动生成结果
  autoResult?: AutoInputResult;
  
  // 最终组件
  finalComponents?: any;
  
  // 生成结果
  generatedPrompt?: string;
  
  // 时间戳
  createdAt: Date;
  updatedAt: Date;
}

export class InteractiveFlowManager {
  private sessions: Map<string, FlowSession> = new Map();
  private unifiedGuidedManager: UnifiedGuidedInputManager;
  private generationManager: PromptGenerationManager;
  
  // 兼容性：保留旧的管理器
  private guidedManager: GuidedInputManager;
  private layeredGuidedManager: LayeredGuidedInputManager;

  constructor() {
    this.unifiedGuidedManager = new UnifiedGuidedInputManager();
    this.generationManager = new PromptGenerationManager();
    
    // 兼容性
    this.guidedManager = new GuidedInputManager();
    this.layeredGuidedManager = new LayeredGuidedInputManager();
  }

  /**
   * 开始新的交互流程
   */
  startFlow(userInput: string): {
    sessionId: string;
    stage: FlowStage;
    message: string;
    options: Array<{ value: string; label: string; description: string }>;
  } {
    const sessionId = `flow_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const session: FlowSession = {
      sessionId,
      stage: FlowStage.INPUT_MODE_SELECTION,
      originalInput: userInput,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.sessions.set(sessionId, session);

    // 解析输入并显示
    const parsed = PromptInputParser.parse({ text: userInput });
    const report = PromptInputParser.generateReport(parsed);

    return {
      sessionId,
      stage: FlowStage.INPUT_MODE_SELECTION,
      message: `您的输入: "${userInput}"\n\n${report}\n\n请选择输入模式:`,
      options: [
        {
          value: InputMode.LAYERED_GUIDED,
          label: '1. 分层填空式生成 (推荐)',
          description: '按照"大维度→子类别→具体元素"的三层结构引导填写，清晰有序'
        },
        {
          value: InputMode.GUIDED,
          label: '2. 平铺填空式生成',
          description: '传统的逐步填写方式，线性引导填写各维度元素'
        },
        {
          value: InputMode.AUTO,
          label: '3. 自动生成',
          description: '系统自动匹配和补全元素，快速生成完整prompt'
        }
      ]
    };
  }

  /**
   * 选择输入模式
   */
  selectInputMode(sessionId: string, inputMode: InputMode): {
    success: boolean;
    stage: FlowStage;
    message: string;
    options?: Array<{ value: string; label: string; description: string }>;
    guidedStep?: any;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, stage: FlowStage.INPUT_MODE_SELECTION, message: 'Session not found' };
    }

    session.inputMode = inputMode;
    session.updatedAt = new Date();

    if (inputMode === InputMode.LAYERED_GUIDED || inputMode === InputMode.GUIDED) {
      // 使用统一管理器启动填空式流程
      const unifiedSession = this.unifiedGuidedManager.startSession(session.originalInput!, inputMode);
      session.unifiedSession = unifiedSession;
      session.stage = FlowStage.GUIDED_INPUT;

      const firstStep = this.unifiedGuidedManager.getCurrentStep(unifiedSession.sessionId);

      const modeLabel = inputMode === InputMode.LAYERED_GUIDED ? '分层填空式' : '平铺填空式';
      const modeDescription = inputMode === InputMode.LAYERED_GUIDED 
        ? '请按层级填写信息:\n第一层：选择要设置的主维度'
        : '请逐步填写各维度信息';

      return {
        success: true,
        stage: FlowStage.GUIDED_INPUT,
        message: `开始${modeLabel}生成，${modeDescription}`,
        guidedStep: firstStep
      };
    } else {
      // 启动自动生成流程
      const autoResult = AutoInputManager.autoComplete(session.originalInput!);
      session.autoResult = autoResult;
      session.stage = FlowStage.GENERATION_MODE_SELECTION;

      return {
        success: true,
        stage: FlowStage.GENERATION_MODE_SELECTION,
        message: `自动解析完成！置信度: ${autoResult.confidence}/100\n\n${autoResult.suggestions.join('\n')}\n\n请选择生成模式:`,
        options: [
          {
            value: GenerationMode.SINGLE,
            label: '1. 单次生成',
            description: '生成独立的高质量prompt，不考虑连续性'
          },
          {
            value: GenerationMode.SEQUENCE,
            label: '2. 序列生成',
            description: '生成连续的prompt序列，保持角色和场景一致性'
          }
        ]
      };
    }
  }

  /**
   * 提交填空式答案
   */
  submitGuidedAnswer(sessionId: string, answer: string | string[]): {
    success: boolean;
    nextStep?: any;
    completed?: boolean;
    message?: string;
    layerChanged?: boolean;
    newLayer?: number;
    modeInfo?: any;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, message: 'Invalid session' };
    }

    let result: any;

    // 优先使用统一管理器
    if (session.unifiedSession) {
      result = this.unifiedGuidedManager.submitAnswer(session.unifiedSession.sessionId, answer);
      
      // 添加层级变化提示
      if (result.layerChanged) {
        const layerNames = ['', '主维度', '子类别', '具体元素'];
        result.message = `✅ 已进入第 ${result.newLayer} 层：${layerNames[result.newLayer]}`;
      }
    }
    // 兼容性：支持旧的管理器
    else if (session.inputMode === InputMode.LAYERED_GUIDED && session.layeredSession) {
      result = this.layeredGuidedManager.submitAnswer(session.layeredSession.sessionId, answer);
      
      if (result.layerChanged) {
        const layerNames = ['', '主维度', '子类别', '具体元素'];
        result.message = `✅ 已进入第 ${result.newLayer} 层：${layerNames[result.newLayer]}`;
      }
    } else if (session.inputMode === InputMode.GUIDED && session.guidedSession) {
      result = this.guidedManager.submitAnswer(session.guidedSession.sessionId, answer as string);
    } else {
      return { success: false, message: 'Invalid session or input mode' };
    }

    session.updatedAt = new Date();

    if (result.completed) {
      // 填空完成，进入生成模式选择
      session.stage = FlowStage.GENERATION_MODE_SELECTION;
    }

    return result;
  }

  /**
   * 选择生成模式
   */
  selectGenerationMode(sessionId: string, generationMode: GenerationMode): {
    success: boolean;
    stage: FlowStage;
    message: string;
    preview?: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, stage: FlowStage.INPUT_MODE_SELECTION, message: 'Session not found' };
    }

    session.generationMode = generationMode;
    session.stage = FlowStage.CONFIRMATION;
    session.updatedAt = new Date();

    // 构建最终组件
    session.finalComponents = this.buildFinalComponents(session);

    // 生成预览
    const preview = this.generatePreview(session);

    return {
      success: true,
      stage: FlowStage.CONFIRMATION,
      message: `已选择: ${generationMode === GenerationMode.SINGLE ? '单次生成模式' : '序列生成模式'}\n\n请确认以下信息:`,
      preview
    };
  }

  /**
   * 确认并生成
   */
  confirmAndGenerate(sessionId: string): {
    success: boolean;
    prompt: string;
    negativePrompt: string;
    metadata: any;
    message: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session || !session.finalComponents) {
      return {
        success: false,
        prompt: '',
        negativePrompt: '',
        metadata: {},
        message: 'Invalid session or missing components'
      };
    }

    // 使用生成管理器生成prompt
    const result = this.generationManager.generate({
      mode: session.generationMode!,
      components: session.finalComponents,
      config: {
        singleConfig: {
          focusOnQuality: true,
          includeAllDetails: true,
          optimizationLevel: 'maximum'
        }
      }
    });

    session.generatedPrompt = result.prompt;
    session.stage = FlowStage.COMPLETED;
    session.updatedAt = new Date();

    return {
      success: true,
      prompt: result.prompt,
      negativePrompt: result.negativePrompt,
      metadata: result.metadata,
      message: '✅ Prompt生成完成！'
    };
  }

  /**
   * 构建最终组件
   */
  private buildFinalComponents(session: FlowSession): any {
    // 优先使用统一管理器
    if (session.unifiedSession) {
      const answers = this.unifiedGuidedManager.getFinalAnswers(session.unifiedSession.sessionId);
      if (session.inputMode === InputMode.LAYERED_GUIDED) {
        return this.convertLayeredAnswersToComponents(answers, session.unifiedSession.parsedElements);
      } else {
        return this.convertAnswersToComponents(answers, session.unifiedSession.parsedElements);
      }
    }
    // 兼容性：支持旧的管理器
    else if (session.inputMode === InputMode.LAYERED_GUIDED && session.layeredSession) {
      const answers = this.layeredGuidedManager.getFinalAnswers(session.layeredSession.sessionId);
      return this.convertLayeredAnswersToComponents(answers, session.layeredSession.parsedElements);
    } else if (session.inputMode === InputMode.GUIDED && session.guidedSession) {
      const answers = this.guidedManager.getFinalAnswers(session.guidedSession.sessionId);
      return this.convertAnswersToComponents(answers, session.guidedSession.parsedElements);
    } else if (session.inputMode === InputMode.AUTO && session.autoResult) {
      return session.autoResult.autoFilledComponents;
    }

    return {};
  }

  /**
   * 转换答案为组件
   */
  private convertAnswersToComponents(answers: Record<string, any> | null, parsed: any): any {
    if (!answers) return {};

    // 这里简化处理，实际应该更详细
    return {
      character: {
        face: {
          age: answers['character.age'] || 'youngAdult',
          eyeColor: answers['character.eyeColor'] || 'brown',
          faceShape: 'oval',
          eyeShape: 'almond',
          eyebrows: 'natural',
          nose: 'small',
          mouth: 'small',
          skin: 'fair',
          distinctiveFeatures: []
        },
        hair: {
          color: answers['character.hairColor'] || 'black',
          style: answers['character.hairStyle'] || 'long',
          texture: 'smooth'
        },
        body: {
          height: 'average',
          build: 'slim',
          posture: 'upright'
        },
        signature: [answers['character.clothing'] || 'casual wear']
      },
      scene: {
        type: answers['scene.location'] || 'outdoor',
        atmosphere: {
          timeOfDay: answers['scene.timeOfDay'] || 'afternoon',
          weather: {
            condition: answers['scene.weather'] || 'clear',
            sky: 'blue sky',
            visibility: 'excellent'
          },
          lighting: {
            primary: 'natural sunlight',
            quality: 'soft',
            shadows: 'gentle',
            contrast: 'medium',
            colorTemperature: 'warm'
          },
          ambiance: ['peaceful']
        }
      },
      camera: {
        shotType: {
          name: answers['camera.shotType'] || 'medium shot',
          description: ''
        },
        angle: {
          vertical: answers['camera.angle'] || 'eye level',
          horizontal: 'center'
        },
        movement: {
          type: 'static'
        }
      },
      style: {
        artStyle: {
          primary: answers['style.artStyle'] || 'anime style',
          reference: 'Studio Ghibli',
          specifics: ['hand-drawn aesthetic'],
          quality: ['high quality', '4K']
        },
        mood: {
          overall: answers['style.mood'] || 'peaceful',
          emotional: 'calm',
          energy: 'medium',
          colorMood: {
            primary: 'warm',
            secondary: 'soft'
          }
        }
      },
      actions: parsed.action || ['standing']
    };
  }

  /**
   * 转换分层答案为组件
   */
  private convertLayeredAnswersToComponents(answers: Record<string, any> | null, parsed: any): any {
    if (!answers) return {};

    const components: any = {
      character: {},
      scene: {},
      camera: {},
      style: {},
      actions: []
    };

    // 解析角色维度
    Object.entries(answers).forEach(([key, value]) => {
      if (key.startsWith('character.appearance.')) {
        if (!components.character.face) components.character.face = {};
        if (!components.character.hair) components.character.hair = {};
        if (!components.character.body) components.character.body = {};

        const field = key.split('.').pop();
        if (field === 'age') components.character.face.age = value;
        else if (field === 'hairColor') components.character.hair.color = value;
        else if (field === 'hairStyle') components.character.hair.style = value;
        else if (field === 'eyeColor') components.character.face.eyeColor = value;
      } else if (key.startsWith('character.clothing.')) {
        if (!components.character.signature) components.character.signature = [];
        const field = key.split('.').pop();
        if (field === 'clothingType') {
          components.character.signature.push(value);
        }
      } else if (key.startsWith('scene.location.')) {
        const field = key.split('.').pop();
        if (field === 'specificLocation') components.scene.type = value;
      } else if (key.startsWith('scene.atmosphere.')) {
        if (!components.scene.atmosphere) components.scene.atmosphere = {};
        const field = key.split('.').pop();
        if (field === 'timeOfDay') components.scene.atmosphere.timeOfDay = value;
        else if (field === 'weather') {
          components.scene.atmosphere.weather = { condition: value };
        }
      } else if (key.startsWith('camera.')) {
        const field = key.split('.').pop();
        if (field === 'shotType') {
          components.camera.shotType = { name: value };
        } else if (field === 'cameraAngle') {
          components.camera.angle = { vertical: value };
        }
      } else if (key.startsWith('style.')) {
        const field = key.split('.').pop();
        if (field === 'artStyle') {
          components.style.artStyle = { primary: value };
        } else if (field === 'mood') {
          components.style.mood = { overall: value };
        } else if (field === 'colorTone') {
          if (!components.style.mood) components.style.mood = {};
          components.style.mood.colorMood = { primary: value };
        }
      }
    });

    // 填充默认值
    if (!components.character.face) {
      components.character.face = {
        age: 'youngAdult',
        eyeColor: 'brown',
        faceShape: 'oval',
        eyeShape: 'almond'
      };
    }
    if (!components.character.hair) {
      components.character.hair = {
        color: 'black',
        style: 'long',
        texture: 'smooth'
      };
    }
    if (!components.character.body) {
      components.character.body = {
        height: 'average',
        build: 'slim'
      };
    }
    if (!components.scene.atmosphere) {
      components.scene.atmosphere = {
        timeOfDay: 'afternoon',
        weather: { condition: 'clear' }
      };
    }

    return components;
  }

  /**
   * 生成预览
   */
  private generatePreview(session: FlowSession): string {
    const lines: string[] = [];

    lines.push('📋 配置摘要:');
    
    let inputModeLabel = '自动生成';
    if (session.inputMode === InputMode.LAYERED_GUIDED) inputModeLabel = '分层填空式生成';
    else if (session.inputMode === InputMode.GUIDED) inputModeLabel = '平铺填空式生成';
    
    lines.push(`   输入模式: ${inputModeLabel}`);
    lines.push(`   生成模式: ${session.generationMode === GenerationMode.SINGLE ? '单次生成' : '序列生成'}`);
    lines.push(`   原始输入: "${session.originalInput}"`);

    // 优先使用统一管理器
    if (session.unifiedSession) {
      const summary = this.unifiedGuidedManager.getSessionSummary(session.unifiedSession.sessionId);
      const progress = this.unifiedGuidedManager.getProgress(session.unifiedSession.sessionId);
      
      if (summary && progress) {
        lines.push(`\n📊 填写进度: ${progress.percentage}%`);
        if (progress.selectedDimensions) {
          lines.push(`   选择的维度: ${progress.selectedDimensions.join(', ')}`);
        }
        lines.push('\n📝 填写的信息:');
        Object.entries(summary.answers).forEach(([key, value]) => {
          lines.push(`   ${key}: ${value}`);
        });
      }
    }
    // 兼容性
    else if (session.inputMode === InputMode.LAYERED_GUIDED && session.layeredSession) {
      const summary = this.layeredGuidedManager.getSessionSummary(session.layeredSession.sessionId);
      const progress = this.layeredGuidedManager.getProgress(session.layeredSession.sessionId);
      
      if (summary && progress) {
        lines.push(`\n📊 填写进度: ${progress.percentage}%`);
        lines.push(`   选择的维度: ${progress.selectedDimensions.join(', ')}`);
        lines.push('\n📝 填写的信息:');
        Object.entries(summary.answers).forEach(([key, value]) => {
          lines.push(`   ${key}: ${value}`);
        });
      }
    } else if (session.inputMode === InputMode.GUIDED && session.guidedSession) {
      const summary = this.guidedManager.getSessionSummary(session.guidedSession.sessionId);
      if (summary) {
        lines.push('\n📝 填写的信息:');
        Object.entries(summary.answers).forEach(([key, value]) => {
          lines.push(`   ${key}: ${value}`);
        });
      }
    } else if (session.autoResult) {
      lines.push(`\n🤖 自动补全置信度: ${session.autoResult.confidence}/100`);
    }

    return lines.join('\n');
  }

  /**
   * 获取会话状态
   */
  getSessionStatus(sessionId: string): {
    exists: boolean;
    stage?: FlowStage;
    progress?: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { exists: false };
    }

    let progress = '';
    switch (session.stage) {
      case FlowStage.INPUT_MODE_SELECTION:
        progress = '0/5 - 选择输入模式';
        break;
      case FlowStage.GUIDED_INPUT:
        const guidedProgress = session.guidedSession ? 
          `${session.guidedSession.currentStepIndex}/${session.guidedSession.steps.length}` : 
          '0/0';
        progress = `1/5 - 填空式输入 (${guidedProgress})`;
        break;
      case FlowStage.GENERATION_MODE_SELECTION:
        progress = '2/5 - 选择生成模式';
        break;
      case FlowStage.CONFIRMATION:
        progress = '3/5 - 确认信息';
        break;
      case FlowStage.GENERATION:
        progress = '4/5 - 生成中';
        break;
      case FlowStage.COMPLETED:
        progress = '5/5 - 完成';
        break;
    }

    return {
      exists: true,
      stage: session.stage,
      progress
    };
  }

  /**
   * 返回上一步（仅支持分层模式）
   */
  goBackStep(sessionId: string): {
    success: boolean;
    previousStep?: any;
    message?: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, message: 'Session not found' };
    }

    // 优先使用统一管理器
    if (session.unifiedSession) {
      return this.unifiedGuidedManager.goBack(session.unifiedSession.sessionId);
    }
    // 兼容性
    else if (session.inputMode === InputMode.LAYERED_GUIDED && session.layeredSession) {
      return this.layeredGuidedManager.goBack(session.layeredSession.sessionId);
    }

    return { success: false, message: 'Go back is only supported in layered guided mode' };
  }

  /**
   * 获取当前进度
   */
  getProgress(sessionId: string): any {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    // 优先使用统一管理器
    if (session.unifiedSession) {
      return this.unifiedGuidedManager.getProgress(session.unifiedSession.sessionId);
    }
    // 兼容性
    else if (session.inputMode === InputMode.LAYERED_GUIDED && session.layeredSession) {
      return this.layeredGuidedManager.getProgress(session.layeredSession.sessionId);
    }

    return null;
  }

  /**
   * 取消会话
   */
  cancelSession(sessionId: string): void {
    const session = this.sessions.get(sessionId);
    if (session?.unifiedSession) {
      this.unifiedGuidedManager.clearSession(session.unifiedSession.sessionId);
    }
    // 兼容性
    if (session?.guidedSession) {
      this.guidedManager.clearSession(session.guidedSession.sessionId);
    }
    if (session?.layeredSession) {
      this.layeredGuidedManager.clearSession(session.layeredSession.sessionId);
    }
    this.sessions.delete(sessionId);
  }

  /**
   * 获取所有活跃会话
   */
  getActiveSessions(): FlowSession[] {
    return Array.from(this.sessions.values())
      .filter(s => s.stage !== FlowStage.COMPLETED);
  }
}

/**
 * 填空式生成管理器
 * 引导用户逐步填写各维度元素
 */

import { v4 as uuidv4 } from 'uuid';
import { InputMode, GuidedInputSession, GuidedInputStep, ParsedPromptElements } from './InputMode';
import { PromptInputParser } from './PromptInputParser';

export class GuidedInputManager {
  private sessions: Map<string, GuidedInputSession> = new Map();

  /**
   * 开始填空式生成会话
   */
  startSession(originalInput: string): GuidedInputSession {
    // 解析用户输入
    const parsed = PromptInputParser.parse({ text: originalInput });

    // 生成引导步骤
    const steps = this.generateSteps(parsed);

    // 创建会话
    const session: GuidedInputSession = {
      sessionId: uuidv4(),
      inputMode: InputMode.GUIDED,
      originalInput,
      parsedElements: parsed,
      steps,
      currentStepIndex: 0,
      answers: {},
      completed: false
    };

    this.sessions.set(session.sessionId, session);

    return session;
  }

  /**
   * 生成引导步骤
   */
  private generateSteps(parsed: ParsedPromptElements): GuidedInputStep[] {
    const steps: GuidedInputStep[] = [];

    // 1. 角色年龄
    if (!parsed.character?.age) {
      steps.push({
        dimension: 'character',
        field: 'age',
        question: '请选择角色年龄',
        options: ['child (儿童)', 'teen (青少年)', 'youngAdult (年轻人)', 'adult (成年人)', 'elderly (老年人)'],
        required: true,
        hint: '年龄会影响角色的整体外观和气质'
      });
    }

    // 2. 发型
    if (!parsed.character?.hair) {
      steps.push({
        dimension: 'character',
        field: 'hairStyle',
        question: '请选择发型',
        options: ['long (长发)', 'short (短发)', 'medium (中长发)', 'ponytail (马尾)', 'twintails (双马尾)'],
        required: true,
        hint: '发型是角色的重要特征'
      });

      steps.push({
        dimension: 'character',
        field: 'hairColor',
        question: '请选择发色',
        options: ['black (黑色)', 'brown (棕色)', 'blonde (金色)', 'red (红色)', 'blue (蓝色)', 'pink (粉色)'],
        required: true,
        hint: '发色会影响角色的视觉印象'
      });
    }

    // 3. 眼睛颜色
    steps.push({
      dimension: 'character',
      field: 'eyeColor',
      question: '请选择眼睛颜色',
      options: ['brown (棕色)', 'blue (蓝色)', 'green (绿色)', 'hazel (褐色)', 'gray (灰色)'],
      required: false,
      defaultValue: 'brown',
      hint: '眼睛颜色可以增加角色细节'
    });

    // 4. 服装
    if (!parsed.character?.clothing) {
      steps.push({
        dimension: 'character',
        field: 'clothing',
        question: '请描述服装',
        options: ['school uniform (校服)', 'casual dress (休闲裙装)', 'formal dress (正装)', 'casual wear (休闲装)'],
        required: true,
        hint: '服装描述要具体，如"白色衬衫配蓝色百褶裙"'
      });
    }

    // 5. 场景
    if (!parsed.scene) {
      steps.push({
        dimension: 'scene',
        field: 'location',
        question: '请选择场景位置',
        options: ['classroom (教室)', 'outdoor park (户外公园)', 'city street (城市街道)', 'home (家中)', 'school rooftop (学校天台)'],
        required: true,
        hint: '场景会影响光线和氛围'
      });
    }

    // 6. 时间
    steps.push({
      dimension: 'scene',
      field: 'timeOfDay',
      question: '请选择时间',
      options: ['morning (早晨)', 'afternoon (下午)', 'evening (傍晚)', 'night (夜晚)'],
      required: true,
      defaultValue: 'afternoon',
      hint: '时间决定光线和色调'
    });

    // 7. 天气
    steps.push({
      dimension: 'scene',
      field: 'weather',
      question: '请选择天气',
      options: ['clear (晴朗)', 'cloudy (多云)', 'rainy (雨天)', 'snowy (雪天)'],
      required: false,
      defaultValue: 'clear',
      hint: '天气影响整体氛围'
    });

    // 8. 镜头类型
    steps.push({
      dimension: 'camera',
      field: 'shotType',
      question: '请选择镜头类型',
      options: [
        'close-up (特写)',
        'medium shot (中景)',
        'full shot (全景)',
        'wide shot (远景)'
      ],
      required: true,
      defaultValue: 'medium shot',
      hint: '镜头类型决定画面构图'
    });

    // 9. 镜头角度
    steps.push({
      dimension: 'camera',
      field: 'angle',
      question: '请选择镜头角度',
      options: ['eye level (平视)', 'low angle (仰视)', 'high angle (俯视)'],
      required: false,
      defaultValue: 'eye level',
      hint: '角度影响视觉感受'
    });

    // 10. 艺术风格
    steps.push({
      dimension: 'style',
      field: 'artStyle',
      question: '请选择艺术风格',
      options: [
        'anime (动漫风格)',
        'realistic anime (写实动漫)',
        'Studio Ghibli (吉卜力风格)',
        'Makoto Shinkai (新海诚风格)'
      ],
      required: true,
      defaultValue: 'anime',
      hint: '风格决定整体画面质感'
    });

    // 11. 情绪氛围
    steps.push({
      dimension: 'style',
      field: 'mood',
      question: '请选择情绪氛围',
      options: [
        'peaceful (平和)',
        'joyful (欢快)',
        'melancholic (忧郁)',
        'dramatic (戏剧性)',
        'romantic (浪漫)'
      ],
      required: false,
      defaultValue: 'peaceful',
      hint: '情绪影响色调和表现'
    });

    return steps;
  }

  /**
   * 获取当前步骤
   */
  getCurrentStep(sessionId: string): GuidedInputStep | null {
    const session = this.sessions.get(sessionId);
    if (!session || session.completed) return null;

    return session.steps[session.currentStepIndex] || null;
  }

  /**
   * 提交答案并前进到下一步
   */
  submitAnswer(sessionId: string, answer: string): {
    success: boolean;
    nextStep?: GuidedInputStep;
    completed?: boolean;
    message?: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, message: 'Session not found' };
    }

    const currentStep = session.steps[session.currentStepIndex];
    if (!currentStep) {
      return { success: false, message: 'No current step' };
    }

    // 验证答案
    if (currentStep.required && (!answer || answer.trim() === '')) {
      return { success: false, message: 'This field is required' };
    }

    // 保存答案
    const key = `${currentStep.dimension}.${currentStep.field}`;
    session.answers[key] = answer || currentStep.defaultValue;

    // 前进到下一步
    session.currentStepIndex++;

    // 检查是否完成
    if (session.currentStepIndex >= session.steps.length) {
      session.completed = true;
      return { success: true, completed: true };
    }

    // 返回下一步
    const nextStep = session.steps[session.currentStepIndex];
    return { success: true, nextStep };
  }

  /**
   * 跳过当前步骤（仅限非必填）
   */
  skipStep(sessionId: string): {
    success: boolean;
    nextStep?: GuidedInputStep;
    completed?: boolean;
    message?: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, message: 'Session not found' };
    }

    const currentStep = session.steps[session.currentStepIndex];
    if (!currentStep) {
      return { success: false, message: 'No current step' };
    }

    if (currentStep.required) {
      return { success: false, message: 'Cannot skip required field' };
    }

    // 使用默认值
    if (currentStep.defaultValue) {
      const key = `${currentStep.dimension}.${currentStep.field}`;
      session.answers[key] = currentStep.defaultValue;
    }

    // 前进到下一步
    session.currentStepIndex++;

    if (session.currentStepIndex >= session.steps.length) {
      session.completed = true;
      return { success: true, completed: true };
    }

    const nextStep = session.steps[session.currentStepIndex];
    return { success: true, nextStep };
  }

  /**
   * 获取会话摘要
   */
  getSessionSummary(sessionId: string): {
    originalInput: string;
    detectedElements: string[];
    answers: Record<string, any>;
    progress: string;
  } | null {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    return {
      originalInput: session.originalInput,
      detectedElements: session.parsedElements.detected,
      answers: session.answers,
      progress: `${session.currentStepIndex}/${session.steps.length}`
    };
  }

  /**
   * 获取最终答案
   */
  getFinalAnswers(sessionId: string): Record<string, any> | null {
    const session = this.sessions.get(sessionId);
    if (!session || !session.completed) return null;

    return session.answers;
  }

  /**
   * 清除会话
   */
  clearSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }
}

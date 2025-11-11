/**
 * 分层填空式生成管理器
 * 按照维度层级引导用户：大维度 → 小元素
 * 
 * 选择流程：
 * 第一层：选择主要维度（角色、场景、镜头、风格）
 * 第二层：在每个维度内选择子类别
 * 第三层：填写具体细节
 */

import { v4 as uuidv4 } from 'uuid';
import { InputMode, ParsedPromptElements } from './InputMode';
import { PromptInputParser } from './PromptInputParser';

// 维度层级定义
export enum DimensionLayer {
  CHARACTER = 'character',      // 角色维度
  SCENE = 'scene',              // 场景维度
  CAMERA = 'camera',            // 镜头维度
  STYLE = 'style',              // 风格维度
  ACTION = 'action'             // 动作维度
}

// 子维度定义
export enum CharacterSubDimension {
  APPEARANCE = 'appearance',    // 外貌特征
  PERSONALITY = 'personality',  // 性格特征
  CLOTHING = 'clothing',        // 服装配饰
  EXPRESSION = 'expression'     // 表情神态
}

export enum SceneSubDimension {
  LOCATION = 'location',        // 场景位置
  ATMOSPHERE = 'atmosphere',    // 环境氛围
  LIGHTING = 'lighting',        // 光线效果
  DETAILS = 'details'           // 场景细节
}

export enum CameraSubDimension {
  SHOT_TYPE = 'shotType',       // 镜头类型
  ANGLE = 'angle',              // 拍摄角度
  MOVEMENT = 'movement',        // 镜头运动
  FOCUS = 'focus'               // 焦点设置
}

export enum StyleSubDimension {
  ART_STYLE = 'artStyle',       // 艺术风格
  MOOD = 'mood',                // 情绪氛围
  COLOR_TONE = 'colorTone',     // 色调
  QUALITY = 'quality'           // 画质要求
}

// 分层步骤接口
export interface LayeredStep {
  layer: number;                // 层级：1=主维度, 2=子维度, 3=具体元素
  dimension?: DimensionLayer;   // 主维度
  subDimension?: string;        // 子维度
  field: string;                // 字段名
  question: string;             // 问题
  options: LayeredOption[];     // 选项
  required: boolean;            // 是否必填
  defaultValue?: string;        // 默认值
  hint?: string;                // 提示信息
  dependencies?: string[];      // 依赖的前置步骤
}

export interface LayeredOption {
  value: string;                // 选项值
  label: string;                // 显示标签
  description?: string;         // 描述
  icon?: string;                // 图标（可选）
  preview?: string;             // 预览图（可选）
}

export interface LayeredSession {
  sessionId: string;
  inputMode: InputMode;
  originalInput: string;
  parsedElements: ParsedPromptElements;

  // 分层结构
  selectedDimensions: DimensionLayer[];  // 用户选择的主维度
  currentLayer: number;                  // 当前层级
  currentDimension?: DimensionLayer;     // 当前主维度
  currentSubDimension?: string;          // 当前子维度

  steps: LayeredStep[];                  // 所有步骤
  currentStepIndex: number;              // 当前步骤索引
  answers: Record<string, any>;          // 答案记录
  completed: boolean;                    // 是否完成
}

export class LayeredGuidedInputManager {
  private sessions: Map<string, LayeredSession> = new Map();

  /**
   * 开始分层填空会话
   */
  startSession(originalInput: string): LayeredSession {
    const parsed = PromptInputParser.parse({ text: originalInput });

    const session: LayeredSession = {
      sessionId: uuidv4(),
      inputMode: InputMode.GUIDED,
      originalInput,
      parsedElements: parsed,
      selectedDimensions: [],
      currentLayer: 1,
      steps: [],
      currentStepIndex: 0,
      answers: {},
      completed: false
    };

    // 生成第一层步骤：选择主维度
    session.steps = this.generateLayer1Steps();

    this.sessions.set(session.sessionId, session);
    return session;
  }

  /**
   * 第一层：选择要填写的主维度
   */
  private generateLayer1Steps(): LayeredStep[] {
    return [{
      layer: 1,
      field: 'dimensions',
      question: '请选择要设置的内容维度（可多选）',
      options: [
        {
          value: DimensionLayer.CHARACTER,
          label: '👤 角色设定',
          description: '设置角色的外貌、性格、服装等特征'
        },
        {
          value: DimensionLayer.SCENE,
          label: '🌍 场景环境',
          description: '设置场景位置、氛围、光线等环境要素'
        },
        {
          value: DimensionLayer.CAMERA,
          label: '🎥 镜头语言',
          description: '设置镜头类型、角度、运动等拍摄参数'
        },
        {
          value: DimensionLayer.STYLE,
          label: '🎨 风格情绪',
          description: '设置艺术风格、色调、情绪氛围等'
        },
        {
          value: DimensionLayer.ACTION,
          label: '🎬 动作表演',
          description: '设置角色动作、表情、互动等表演细节'
        }
      ],
      required: true,
      hint: '建议至少选择"角色设定"和"场景环境"两个维度'
    }];
  }

  /**
   * 第二层：在选定的维度内选择子类别
   */
  private generateLayer2Steps(dimension: DimensionLayer): LayeredStep[] {
    const steps: LayeredStep[] = [];

    switch (dimension) {
      case DimensionLayer.CHARACTER:
        steps.push({
          layer: 2,
          dimension,
          field: 'characterSubDimensions',
          question: '角色设定 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: CharacterSubDimension.APPEARANCE,
              label: '外貌特征',
              description: '年龄、脸型、眼睛、发型、体型等'
            },
            {
              value: CharacterSubDimension.PERSONALITY,
              label: '性格特征',
              description: '性格类型、气质、特点等'
            },
            {
              value: CharacterSubDimension.CLOTHING,
              label: '服装配饰',
              description: '服装类型、颜色、配饰等'
            },
            {
              value: CharacterSubDimension.EXPRESSION,
              label: '表情神态',
              description: '面部表情、眼神、姿态等'
            }
          ],
          required: true,
          hint: '外貌特征是角色的基础，建议优先填写'
        });
        break;

      case DimensionLayer.SCENE:
        steps.push({
          layer: 2,
          dimension,
          field: 'sceneSubDimensions',
          question: '场景环境 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: SceneSubDimension.LOCATION,
              label: '场景位置',
              description: '室内/室外、具体地点等'
            },
            {
              value: SceneSubDimension.ATMOSPHERE,
              label: '环境氛围',
              description: '时间、天气、季节等'
            },
            {
              value: SceneSubDimension.LIGHTING,
              label: '光线效果',
              description: '光源类型、光线强度、阴影等'
            },
            {
              value: SceneSubDimension.DETAILS,
              label: '场景细节',
              description: '背景元素、道具、装饰等'
            }
          ],
          required: true,
          hint: '场景位置和环境氛围是必要的基础设定'
        });
        break;

      case DimensionLayer.CAMERA:
        steps.push({
          layer: 2,
          dimension,
          field: 'cameraSubDimensions',
          question: '镜头语言 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: CameraSubDimension.SHOT_TYPE,
              label: '镜头类型',
              description: '特写、中景、全景、远景等'
            },
            {
              value: CameraSubDimension.ANGLE,
              label: '拍摄角度',
              description: '平视、仰视、俯视等'
            },
            {
              value: CameraSubDimension.MOVEMENT,
              label: '镜头运动',
              description: '静止、推拉、摇移等'
            },
            {
              value: CameraSubDimension.FOCUS,
              label: '焦点设置',
              description: '景深、焦点对象等'
            }
          ],
          required: true,
          hint: '镜头类型是最基础的设定'
        });
        break;

      case DimensionLayer.STYLE:
        steps.push({
          layer: 2,
          dimension,
          field: 'styleSubDimensions',
          question: '风格情绪 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: StyleSubDimension.ART_STYLE,
              label: '艺术风格',
              description: '动漫、写实、特定艺术家风格等'
            },
            {
              value: StyleSubDimension.MOOD,
              label: '情绪氛围',
              description: '欢快、忧郁、紧张、浪漫等'
            },
            {
              value: StyleSubDimension.COLOR_TONE,
              label: '色调',
              description: '暖色调、冷色调、高饱和度等'
            },
            {
              value: StyleSubDimension.QUALITY,
              label: '画质要求',
              description: '高质量、电影级、细节程度等'
            }
          ],
          required: true,
          hint: '艺术风格会影响整体画面呈现'
        });
        break;
    }

    return steps;
  }

  /**
   * 第三层：填写具体元素细节
   */
  private generateLayer3Steps(dimension: DimensionLayer, subDimension: string): LayeredStep[] {
    const steps: LayeredStep[] = [];

    // 角色维度的具体元素
    if (dimension === DimensionLayer.CHARACTER) {
      switch (subDimension) {
        case CharacterSubDimension.APPEARANCE:
          steps.push(
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'age',
              question: '年龄段',
              options: [
                { value: 'child', label: '儿童 (5-12岁)', description: '天真可爱的儿童形象' },
                { value: 'teen', label: '青少年 (13-17岁)', description: '青春活力的少年形象' },
                { value: 'youngAdult', label: '年轻人 (18-25岁)', description: '成熟有活力的青年形象' },
                { value: 'adult', label: '成年人 (26-45岁)', description: '成熟稳重的成人形象' },
                { value: 'elderly', label: '老年人 (45岁以上)', description: '睿智沉稳的长者形象' }
              ],
              required: true,
              hint: '年龄是角色的基础特征'
            },
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'hairColor',
              question: '发色',
              options: [
                { value: 'black', label: '黑色', description: '自然的黑色头发' },
                { value: 'brown', label: '棕色', description: '温暖的棕色头发' },
                { value: 'blonde', label: '金色', description: '明亮的金色头发' },
                { value: 'red', label: '红色', description: '鲜艳的红色头发' },
                { value: 'blue', label: '蓝色', description: '梦幻的蓝色头发' },
                { value: 'pink', label: '粉色', description: '可爱的粉色头发' },
                { value: 'white', label: '白色/银色', description: '神秘的白色或银色头发' }
              ],
              required: true
            },
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'hairStyle',
              question: '发型',
              options: [
                { value: 'long', label: '长发', description: '飘逸的长发' },
                { value: 'short', label: '短发', description: '清爽的短发' },
                { value: 'medium', label: '中长发', description: '肩部长度的头发' },
                { value: 'ponytail', label: '马尾', description: '活力的马尾辫' },
                { value: 'twintails', label: '双马尾', description: '可爱的双马尾' },
                { value: 'braided', label: '编发', description: '精致的编发造型' }
              ],
              required: true
            },
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'eyeColor',
              question: '眼睛颜色',
              options: [
                { value: 'brown', label: '棕色', description: '温暖的棕色眼睛' },
                { value: 'blue', label: '蓝色', description: '清澈的蓝色眼睛' },
                { value: 'green', label: '绿色', description: '神秘的绿色眼睛' },
                { value: 'hazel', label: '褐色', description: '深邃的褐色眼睛' },
                { value: 'gray', label: '灰色', description: '冷静的灰色眼睛' }
              ],
              required: false,
              defaultValue: 'brown'
            }
          );
          break;

        case CharacterSubDimension.CLOTHING:
          steps.push(
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'clothingType',
              question: '服装类型',
              options: [
                { value: 'school_uniform', label: '校服', description: '学生制服' },
                { value: 'casual', label: '休闲装', description: '日常休闲服装' },
                { value: 'formal', label: '正装', description: '正式场合服装' },
                { value: 'dress', label: '裙装', description: '连衣裙或裙子' },
                { value: 'sportswear', label: '运动装', description: '运动服装' }
              ],
              required: true
            },
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'clothingColor',
              question: '服装主色调',
              options: [
                { value: 'white', label: '白色系', description: '纯净清爽' },
                { value: 'black', label: '黑色系', description: '沉稳神秘' },
                { value: 'blue', label: '蓝色系', description: '清新冷静' },
                { value: 'red', label: '红色系', description: '热情活力' },
                { value: 'pink', label: '粉色系', description: '温柔可爱' },
                { value: 'green', label: '绿色系', description: '自然清新' }
              ],
              required: false
            }
          );
          break;
      }
    }

    // 场景维度的具体元素
    if (dimension === DimensionLayer.SCENE) {
      switch (subDimension) {
        case SceneSubDimension.LOCATION:
          steps.push(
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'locationType',
              question: '场景类型',
              options: [
                { value: 'indoor', label: '室内场景', description: '封闭的室内空间' },
                { value: 'outdoor', label: '室外场景', description: '开放的室外环境' }
              ],
              required: true
            },
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'specificLocation',
              question: '具体位置',
              options: [
                { value: 'classroom', label: '教室', description: '学校教室' },
                { value: 'park', label: '公园', description: '户外公园' },
                { value: 'street', label: '街道', description: '城市街道' },
                { value: 'home', label: '家中', description: '居家环境' },
                { value: 'rooftop', label: '天台', description: '建筑天台' },
                { value: 'cafe', label: '咖啡厅', description: '咖啡店内' }
              ],
              required: true
            }
          );
          break;

        case SceneSubDimension.ATMOSPHERE:
          steps.push(
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'timeOfDay',
              question: '时间段',
              options: [
                { value: 'morning', label: '早晨', description: '清晨时分，柔和的晨光' },
                { value: 'midday', label: '正午', description: '中午时分，明亮的阳光' },
                { value: 'afternoon', label: '下午', description: '午后时光，温暖的光线' },
                { value: 'evening', label: '傍晚', description: '黄昏时刻，金色的夕阳' },
                { value: 'night', label: '夜晚', description: '夜幕降临，人工光源' }
              ],
              required: true
            },
            {
              layer: 3,
              dimension,
              subDimension,
              field: 'weather',
              question: '天气状况',
              options: [
                { value: 'clear', label: '晴朗', description: '晴空万里' },
                { value: 'cloudy', label: '多云', description: '云层密布' },
                { value: 'rainy', label: '雨天', description: '下雨天气' },
                { value: 'snowy', label: '雪天', description: '飘雪天气' }
              ],
              required: false,
              defaultValue: 'clear'
            }
          );
          break;
      }
    }

    // 镜头维度的具体元素
    if (dimension === DimensionLayer.CAMERA) {
      switch (subDimension) {
        case CameraSubDimension.SHOT_TYPE:
          steps.push({
            layer: 3,
            dimension,
            subDimension,
            field: 'shotType',
            question: '镜头景别',
            options: [
              { value: 'close-up', label: '特写 (Close-up)', description: '聚焦面部或细节' },
              { value: 'medium', label: '中景 (Medium Shot)', description: '腰部以上，适合对话' },
              { value: 'full', label: '全景 (Full Shot)', description: '全身入镜，展示动作' },
              { value: 'wide', label: '远景 (Wide Shot)', description: '展示环境和人物关系' }
            ],
            required: true,
            hint: '镜头景别决定画面的信息量和情感表达'
          });
          break;

        case CameraSubDimension.ANGLE:
          steps.push({
            layer: 3,
            dimension,
            subDimension,
            field: 'cameraAngle',
            question: '拍摄角度',
            options: [
              { value: 'eye-level', label: '平视 (Eye Level)', description: '与视线平行，自然视角' },
              { value: 'low-angle', label: '仰视 (Low Angle)', description: '从下往上拍，显得高大' },
              { value: 'high-angle', label: '俯视 (High Angle)', description: '从上往下拍，显得渺小' },
              { value: 'dutch', label: '倾斜 (Dutch Angle)', description: '倾斜角度，营造不安感' }
            ],
            required: false,
            defaultValue: 'eye-level'
          });
          break;
      }
    }

    // 风格维度的具体元素
    if (dimension === DimensionLayer.STYLE) {
      switch (subDimension) {
        case StyleSubDimension.ART_STYLE:
          steps.push({
            layer: 3,
            dimension,
            subDimension,
            field: 'artStyle',
            question: '艺术风格',
            options: [
              { value: 'anime', label: '动漫风格', description: '日式动漫画风' },
              { value: 'realistic-anime', label: '写实动漫', description: '偏写实的动漫风格' },
              { value: 'ghibli', label: '吉卜力风格', description: 'Studio Ghibli 画风' },
              { value: 'makoto-shinkai', label: '新海诚风格', description: '新海诚式唯美画风' }
            ],
            required: true
          });
          break;

        case StyleSubDimension.MOOD:
          steps.push({
            layer: 3,
            dimension,
            subDimension,
            field: 'mood',
            question: '情绪氛围',
            options: [
              { value: 'peaceful', label: '平和宁静', description: '安静祥和的氛围' },
              { value: 'joyful', label: '欢快愉悦', description: '快乐活泼的氛围' },
              { value: 'melancholic', label: '忧郁感伤', description: '淡淡的忧伤氛围' },
              { value: 'dramatic', label: '戏剧张力', description: '紧张激烈的氛围' },
              { value: 'romantic', label: '浪漫温馨', description: '温馨浪漫的氛围' }
            ],
            required: false,
            defaultValue: 'peaceful'
          });
          break;

        case StyleSubDimension.COLOR_TONE:
          steps.push({
            layer: 3,
            dimension,
            subDimension,
            field: 'colorTone',
            question: '色调',
            options: [
              { value: 'warm', label: '暖色调', description: '橙红黄等温暖色彩' },
              { value: 'cool', label: '冷色调', description: '蓝绿紫等冷静色彩' },
              { value: 'neutral', label: '中性色调', description: '平衡的自然色彩' },
              { value: 'vibrant', label: '高饱和', description: '鲜艳明亮的色彩' },
              { value: 'muted', label: '低饱和', description: '柔和淡雅的色彩' }
            ],
            required: false
          });
          break;
      }
    }

    return steps;
  }

  /**
   * 获取当前步骤
   */
  getCurrentStep(sessionId: string): LayeredStep | null {
    const session = this.sessions.get(sessionId);
    if (!session || session.completed) return null;

    return session.steps[session.currentStepIndex] || null;
  }

  /**
   * 提交答案
   */
  submitAnswer(sessionId: string, answer: string | string[]): {
    success: boolean;
    nextStep?: LayeredStep;
    completed?: boolean;
    message?: string;
    layerChanged?: boolean;
    newLayer?: number;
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
    if (currentStep.required && (!answer || (Array.isArray(answer) && answer.length === 0))) {
      return { success: false, message: 'This field is required' };
    }

    // 保存答案
    const key = currentStep.subDimension
      ? `${currentStep.dimension}.${currentStep.subDimension}.${currentStep.field}`
      : currentStep.dimension
        ? `${currentStep.dimension}.${currentStep.field}`
        : currentStep.field;

    session.answers[key] = answer || currentStep.defaultValue;

    // 处理第一层答案：用户选择的主维度
    if (currentStep.layer === 1 && currentStep.field === 'dimensions') {
      session.selectedDimensions = Array.isArray(answer) ? answer as DimensionLayer[] : [answer as DimensionLayer];

      // 生成第二层步骤
      const layer2Steps: LayeredStep[] = [];
      for (const dim of session.selectedDimensions) {
        layer2Steps.push(...this.generateLayer2Steps(dim));
      }

      session.steps.push(...layer2Steps);
      session.currentLayer = 2;
      session.currentStepIndex++;

      return {
        success: true,
        nextStep: session.steps[session.currentStepIndex],
        layerChanged: true,
        newLayer: 2
      };
    }

    // 处理第二层答案：用户选择的子维度
    if (currentStep.layer === 2) {
      const selectedSubDimensions = Array.isArray(answer) ? answer : [answer];

      // 生成第三层步骤
      const layer3Steps: LayeredStep[] = [];
      for (const subDim of selectedSubDimensions) {
        layer3Steps.push(...this.generateLayer3Steps(currentStep.dimension!, subDim));
      }

      session.steps.push(...layer3Steps);
      session.currentLayer = 3;
      session.currentStepIndex++;

      // 检查是否还有第二层步骤
      const nextStep = session.steps[session.currentStepIndex];
      if (nextStep && nextStep.layer === 2) {
        return {
          success: true,
          nextStep,
          layerChanged: false
        };
      }

      return {
        success: true,
        nextStep,
        layerChanged: true,
        newLayer: 3
      };
    }

    // 处理第三层答案：具体元素
    session.currentStepIndex++;

    // 检查是否完成
    if (session.currentStepIndex >= session.steps.length) {
      session.completed = true;
      return { success: true, completed: true };
    }

    const nextStep = session.steps[session.currentStepIndex];
    return { success: true, nextStep };
  }

  /**
   * 跳过当前步骤
   */
  skipStep(sessionId: string): {
    success: boolean;
    nextStep?: LayeredStep;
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
      const key = currentStep.subDimension
        ? `${currentStep.dimension}.${currentStep.subDimension}.${currentStep.field}`
        : `${currentStep.dimension}.${currentStep.field}`;
      session.answers[key] = currentStep.defaultValue;
    }

    session.currentStepIndex++;

    if (session.currentStepIndex >= session.steps.length) {
      session.completed = true;
      return { success: true, completed: true };
    }

    const nextStep = session.steps[session.currentStepIndex];
    return { success: true, nextStep };
  }

  /**
   * 返回上一步
   */
  goBack(sessionId: string): {
    success: boolean;
    previousStep?: LayeredStep;
    message?: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, message: 'Session not found' };
    }

    if (session.currentStepIndex === 0) {
      return { success: false, message: 'Already at first step' };
    }

    session.currentStepIndex--;
    const previousStep = session.steps[session.currentStepIndex];

    return { success: true, previousStep };
  }

  /**
   * 获取会话进度
   */
  getProgress(sessionId: string): {
    currentLayer: number;
    currentStep: number;
    totalSteps: number;
    percentage: number;
    selectedDimensions: DimensionLayer[];
  } | null {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    return {
      currentLayer: session.currentLayer,
      currentStep: session.currentStepIndex + 1,
      totalSteps: session.steps.length,
      percentage: Math.round((session.currentStepIndex / session.steps.length) * 100),
      selectedDimensions: session.selectedDimensions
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
   * 获取会话摘要
   */
  getSessionSummary(sessionId: string) {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    return {
      sessionId: session.sessionId,
      originalInput: session.originalInput,
      selectedDimensions: session.selectedDimensions,
      currentLayer: session.currentLayer,
      progress: `${session.currentStepIndex}/${session.steps.length}`,
      answers: session.answers,
      completed: session.completed
    };
  }

  /**
   * 清除会话
   */
  clearSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }
}

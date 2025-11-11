/**
 * 统一引导输入管理器
 * 合并分层填空式和平铺填空式生成，以分层模式为主体
 * 
 * 支持两种模式：
 * 1. 分层模式 (LAYERED_GUIDED) - 三层渐进式选择 [推荐]
 * 2. 平铺模式 (GUIDED) - 传统逐步填写 [兼容]
 */

import { v4 as uuidv4 } from 'uuid';
import { InputMode, ParsedPromptElements } from './InputMode';
import { PromptInputParser } from './PromptInputParser';

// 统一的步骤接口
export interface UnifiedStep {
  // 基础信息
  stepId: string;
  mode: InputMode.LAYERED_GUIDED | InputMode.GUIDED;
  
  // 分层模式专用
  layer?: number;                // 层级：1=主维度, 2=子维度, 3=具体元素
  dimension?: string;            // 主维度
  subDimension?: string;         // 子维度
  
  // 通用字段
  field: string;                 // 字段名
  question: string;              // 问题
  options: UnifiedOption[];      // 选项
  required: boolean;             // 是否必填
  defaultValue?: string;         // 默认值
  hint?: string;                 // 提示信息
  dependencies?: string[];       // 依赖的前置步骤
}

export interface UnifiedOption {
  value: string;                 // 选项值
  label: string;                 // 显示标签
  description?: string;          // 描述
  icon?: string;                 // 图标（可选）
  preview?: string;              // 预览图（可选）
}

export interface UnifiedSession {
  sessionId: string;
  mode: InputMode.LAYERED_GUIDED | InputMode.GUIDED;
  originalInput: string;
  parsedElements: ParsedPromptElements;
  
  // 分层模式专用
  selectedDimensions?: string[];  // 用户选择的主维度
  currentLayer?: number;          // 当前层级
  currentDimension?: string;      // 当前主维度
  currentSubDimension?: string;   // 当前子维度
  
  // 通用字段
  steps: UnifiedStep[];          // 所有步骤
  currentStepIndex: number;      // 当前步骤索引
  answers: Record<string, any>;  // 答案记录
  completed: boolean;            // 是否完成
  
  // 时间戳
  createdAt: Date;
  updatedAt: Date;
}

export class UnifiedGuidedInputManager {
  private sessions: Map<string, UnifiedSession> = new Map();

  /**
   * 开始统一引导会话
   */
  startSession(originalInput: string, mode: InputMode.LAYERED_GUIDED | InputMode.GUIDED = InputMode.LAYERED_GUIDED): UnifiedSession {
    const parsed = PromptInputParser.parse({ text: originalInput });

    const session: UnifiedSession = {
      sessionId: uuidv4(),
      mode,
      originalInput,
      parsedElements: parsed,
      steps: [],
      currentStepIndex: 0,
      answers: {},
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // 根据模式生成步骤
    if (mode === InputMode.LAYERED_GUIDED) {
      session.selectedDimensions = [];
      session.currentLayer = 1;
      session.steps = this.generateLayeredSteps();
    } else {
      session.steps = this.generateFlatSteps(parsed);
    }

    this.sessions.set(session.sessionId, session);
    return session;
  }  /*
*
   * 生成分层模式的步骤（第一层：选择主维度）
   */
  private generateLayeredSteps(): UnifiedStep[] {
    return [{
      stepId: 'layer1_dimensions',
      mode: InputMode.LAYERED_GUIDED,
      layer: 1,
      field: 'dimensions',
      question: '请选择要设置的内容维度（可多选）',
      options: [
        {
          value: 'character',
          label: '👤 角色设定',
          description: '设置角色的外貌、性格、服装等特征'
        },
        {
          value: 'scene',
          label: '🌍 场景环境',
          description: '设置场景位置、氛围、光线等环境要素'
        },
        {
          value: 'camera',
          label: '🎥 镜头语言',
          description: '设置镜头类型、角度、运动等拍摄参数'
        },
        {
          value: 'style',
          label: '🎨 风格情绪',
          description: '设置艺术风格、色调、情绪氛围等'
        },
        {
          value: 'action',
          label: '🎬 动作表演',
          description: '设置角色动作、表情、互动等表演细节'
        }
      ],
      required: true,
      hint: '建议至少选择"角色设定"和"场景环境"两个维度'
    }];
  }

  /**
   * 生成平铺模式的步骤
   */
  private generateFlatSteps(parsed: ParsedPromptElements): UnifiedStep[] {
    const steps: UnifiedStep[] = [];

    // 1. 角色年龄
    if (!parsed.character?.age) {
      steps.push({
        stepId: 'flat_character_age',
        mode: InputMode.GUIDED,
        field: 'age',
        question: '请选择角色年龄',
        options: [
          { value: 'child', label: '儿童', description: '5-12岁，天真可爱' },
          { value: 'teen', label: '青少年', description: '13-17岁，青春活力' },
          { value: 'youngAdult', label: '年轻人', description: '18-25岁，成熟有活力' },
          { value: 'adult', label: '成年人', description: '26-45岁，成熟稳重' },
          { value: 'elderly', label: '老年人', description: '45岁以上，睿智沉稳' }
        ],
        required: true,
        hint: '年龄会影响角色的整体外观和气质'
      });
    }

    // 2. 发型
    if (!parsed.character?.hair) {
      steps.push({
        stepId: 'flat_character_hair_style',
        mode: InputMode.GUIDED,
        field: 'hairStyle',
        question: '请选择发型',
        options: [
          { value: 'long', label: '长发', description: '飘逸的长发' },
          { value: 'short', label: '短发', description: '清爽的短发' },
          { value: 'medium', label: '中长发', description: '肩部长度的头发' },
          { value: 'ponytail', label: '马尾', description: '活力的马尾辫' },
          { value: 'twintails', label: '双马尾', description: '可爱的双马尾' }
        ],
        required: true,
        hint: '发型是角色的重要特征'
      });

      steps.push({
        stepId: 'flat_character_hair_color',
        mode: InputMode.GUIDED,
        field: 'hairColor',
        question: '请选择发色',
        options: [
          { value: 'black', label: '黑色', description: '自然的黑色头发' },
          { value: 'brown', label: '棕色', description: '温暖的棕色头发' },
          { value: 'blonde', label: '金色', description: '明亮的金色头发' },
          { value: 'red', label: '红色', description: '鲜艳的红色头发' },
          { value: 'blue', label: '蓝色', description: '梦幻的蓝色头发' },
          { value: 'pink', label: '粉色', description: '可爱的粉色头发' }
        ],
        required: true,
        hint: '发色会影响角色的视觉印象'
      });
    }

    // 3. 眼睛颜色
    steps.push({
      stepId: 'flat_character_eye_color',
      mode: InputMode.GUIDED,
      field: 'eyeColor',
      question: '请选择眼睛颜色',
      options: [
        { value: 'brown', label: '棕色', description: '温暖的棕色眼睛' },
        { value: 'blue', label: '蓝色', description: '清澈的蓝色眼睛' },
        { value: 'green', label: '绿色', description: '神秘的绿色眼睛' },
        { value: 'hazel', label: '褐色', description: '深邃的褐色眼睛' },
        { value: 'gray', label: '灰色', description: '冷静的灰色眼睛' }
      ],
      required: false,
      defaultValue: 'brown',
      hint: '眼睛颜色可以增加角色细节'
    });

    // 4. 服装
    if (!parsed.character?.clothing) {
      steps.push({
        stepId: 'flat_character_clothing',
        mode: InputMode.GUIDED,
        field: 'clothing',
        question: '请选择服装',
        options: [
          { value: 'school_uniform', label: '校服', description: '学生制服' },
          { value: 'casual_dress', label: '休闲裙装', description: '日常休闲裙子' },
          { value: 'formal_dress', label: '正装', description: '正式场合服装' },
          { value: 'casual_wear', label: '休闲装', description: '日常休闲服装' }
        ],
        required: true,
        hint: '服装描述要具体'
      });
    }

    // 5. 场景
    if (!parsed.scene) {
      steps.push({
        stepId: 'flat_scene_location',
        mode: InputMode.GUIDED,
        field: 'location',
        question: '请选择场景位置',
        options: [
          { value: 'classroom', label: '教室', description: '学校教室' },
          { value: 'outdoor_park', label: '户外公园', description: '自然公园环境' },
          { value: 'city_street', label: '城市街道', description: '都市街道' },
          { value: 'home', label: '家中', description: '居家环境' },
          { value: 'school_rooftop', label: '学校天台', description: '学校楼顶' }
        ],
        required: true,
        hint: '场景会影响光线和氛围'
      });
    }

    // 6. 时间
    steps.push({
      stepId: 'flat_scene_time',
      mode: InputMode.GUIDED,
      field: 'timeOfDay',
      question: '请选择时间',
      options: [
        { value: 'morning', label: '早晨', description: '清晨时分，柔和的晨光' },
        { value: 'afternoon', label: '下午', description: '午后时光，温暖的光线' },
        { value: 'evening', label: '傍晚', description: '黄昏时刻，金色的夕阳' },
        { value: 'night', label: '夜晚', description: '夜幕降临，人工光源' }
      ],
      required: true,
      defaultValue: 'afternoon',
      hint: '时间决定光线和色调'
    });

    // 7. 天气
    steps.push({
      stepId: 'flat_scene_weather',
      mode: InputMode.GUIDED,
      field: 'weather',
      question: '请选择天气',
      options: [
        { value: 'clear', label: '晴朗', description: '晴空万里' },
        { value: 'cloudy', label: '多云', description: '云层密布' },
        { value: 'rainy', label: '雨天', description: '下雨天气' },
        { value: 'snowy', label: '雪天', description: '飘雪天气' }
      ],
      required: false,
      defaultValue: 'clear',
      hint: '天气影响整体氛围'
    });

    // 8. 镜头类型
    steps.push({
      stepId: 'flat_camera_shot_type',
      mode: InputMode.GUIDED,
      field: 'shotType',
      question: '请选择镜头类型',
      options: [
        { value: 'close-up', label: '特写', description: '聚焦面部或细节' },
        { value: 'medium', label: '中景', description: '腰部以上，适合对话' },
        { value: 'full', label: '全景', description: '全身入镜，展示动作' },
        { value: 'wide', label: '远景', description: '展示环境和人物关系' }
      ],
      required: true,
      defaultValue: 'medium',
      hint: '镜头类型决定画面构图'
    });

    // 9. 镜头角度
    steps.push({
      stepId: 'flat_camera_angle',
      mode: InputMode.GUIDED,
      field: 'angle',
      question: '请选择镜头角度',
      options: [
        { value: 'eye-level', label: '平视', description: '与视线平行，自然视角' },
        { value: 'low-angle', label: '仰视', description: '从下往上拍，显得高大' },
        { value: 'high-angle', label: '俯视', description: '从上往下拍，显得渺小' }
      ],
      required: false,
      defaultValue: 'eye-level',
      hint: '角度影响视觉感受'
    });

    // 10. 艺术风格
    steps.push({
      stepId: 'flat_style_art',
      mode: InputMode.GUIDED,
      field: 'artStyle',
      question: '请选择艺术风格',
      options: [
        { value: 'anime', label: '动漫风格', description: '日式动漫画风' },
        { value: 'realistic-anime', label: '写实动漫', description: '偏写实的动漫风格' },
        { value: 'ghibli', label: '吉卜力风格', description: 'Studio Ghibli 画风' },
        { value: 'makoto-shinkai', label: '新海诚风格', description: '新海诚式唯美画风' }
      ],
      required: true,
      defaultValue: 'anime',
      hint: '风格决定整体画面质感'
    });

    // 11. 情绪氛围
    steps.push({
      stepId: 'flat_style_mood',
      mode: InputMode.GUIDED,
      field: 'mood',
      question: '请选择情绪氛围',
      options: [
        { value: 'peaceful', label: '平和', description: '安静祥和的氛围' },
        { value: 'joyful', label: '欢快', description: '快乐活泼的氛围' },
        { value: 'melancholic', label: '忧郁', description: '淡淡的忧伤氛围' },
        { value: 'dramatic', label: '戏剧性', description: '紧张激烈的氛围' },
        { value: 'romantic', label: '浪漫', description: '温馨浪漫的氛围' }
      ],
      required: false,
      defaultValue: 'peaceful',
      hint: '情绪影响色调和表现'
    });

    return steps;
  } 
 /**
   * 动态生成分层模式的第二层步骤（选择子类别）
   */
  private generateLayer2Steps(dimension: string): UnifiedStep[] {
    const steps: UnifiedStep[] = [];

    switch (dimension) {
      case 'character':
        steps.push({
          stepId: `layer2_${dimension}_subdimensions`,
          mode: InputMode.LAYERED_GUIDED,
          layer: 2,
          dimension,
          field: 'characterSubDimensions',
          question: '角色设定 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: 'appearance',
              label: '外貌特征',
              description: '年龄、脸型、眼睛、发型、体型等'
            },
            {
              value: 'personality',
              label: '性格特征',
              description: '性格类型、气质、特点等'
            },
            {
              value: 'clothing',
              label: '服装配饰',
              description: '服装类型、颜色、配饰等'
            },
            {
              value: 'expression',
              label: '表情神态',
              description: '面部表情、眼神、姿态等'
            }
          ],
          required: true,
          hint: '外貌特征是角色的基础，建议优先填写'
        });
        break;

      case 'scene':
        steps.push({
          stepId: `layer2_${dimension}_subdimensions`,
          mode: InputMode.LAYERED_GUIDED,
          layer: 2,
          dimension,
          field: 'sceneSubDimensions',
          question: '场景环境 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: 'location',
              label: '场景位置',
              description: '室内/室外、具体地点等'
            },
            {
              value: 'atmosphere',
              label: '环境氛围',
              description: '时间、天气、季节等'
            },
            {
              value: 'lighting',
              label: '光线效果',
              description: '光源类型、光线强度、阴影等'
            },
            {
              value: 'details',
              label: '场景细节',
              description: '背景元素、道具、装饰等'
            }
          ],
          required: true,
          hint: '场景位置和环境氛围是必要的基础设定'
        });
        break;

      case 'camera':
        steps.push({
          stepId: `layer2_${dimension}_subdimensions`,
          mode: InputMode.LAYERED_GUIDED,
          layer: 2,
          dimension,
          field: 'cameraSubDimensions',
          question: '镜头语言 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: 'shotType',
              label: '镜头类型',
              description: '特写、中景、全景、远景等'
            },
            {
              value: 'angle',
              label: '拍摄角度',
              description: '平视、仰视、俯视等'
            },
            {
              value: 'movement',
              label: '镜头运动',
              description: '静止、推拉、摇移等'
            },
            {
              value: 'focus',
              label: '焦点设置',
              description: '景深、焦点对象等'
            }
          ],
          required: true,
          hint: '镜头类型是最基础的设定'
        });
        break;

      case 'style':
        steps.push({
          stepId: `layer2_${dimension}_subdimensions`,
          mode: InputMode.LAYERED_GUIDED,
          layer: 2,
          dimension,
          field: 'styleSubDimensions',
          question: '风格情绪 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: 'artStyle',
              label: '艺术风格',
              description: '动漫、写实、特定艺术家风格等'
            },
            {
              value: 'mood',
              label: '情绪氛围',
              description: '欢快、忧郁、紧张、浪漫等'
            },
            {
              value: 'colorTone',
              label: '色调',
              description: '暖色调、冷色调、高饱和度等'
            },
            {
              value: 'quality',
              label: '画质要求',
              description: '高质量、电影级、细节程度等'
            }
          ],
          required: true,
          hint: '艺术风格会影响整体画面呈现'
        });
        break;

      case 'action':
        steps.push({
          stepId: `layer2_${dimension}_subdimensions`,
          mode: InputMode.LAYERED_GUIDED,
          layer: 2,
          dimension,
          field: 'actionSubDimensions',
          question: '动作表演 - 请选择要填写的子类别（可多选）',
          options: [
            {
              value: 'basicActions',
              label: '基础动作',
              description: '走、站、坐、跑等基本动作'
            },
            {
              value: 'expressions',
              label: '表情动作',
              description: '微笑、思考、惊讶等表情'
            },
            {
              value: 'interactions',
              label: '互动动作',
              description: '指向、挥手、触摸等互动'
            }
          ],
          required: true,
          hint: '基础动作是表演的核心'
        });
        break;
    }

    return steps;
  }

  /**
   * 动态生成分层模式的第三层步骤（填写具体元素）
   */
  private generateLayer3Steps(dimension: string, subDimension: string): UnifiedStep[] {
    const steps: UnifiedStep[] = [];

    // 角色维度的具体元素
    if (dimension === 'character') {
      switch (subDimension) {
        case 'appearance':
          steps.push(
            {
              stepId: `layer3_${dimension}_${subDimension}_age`,
              mode: InputMode.LAYERED_GUIDED,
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
              stepId: `layer3_${dimension}_${subDimension}_hairColor`,
              mode: InputMode.LAYERED_GUIDED,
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
              stepId: `layer3_${dimension}_${subDimension}_hairStyle`,
              mode: InputMode.LAYERED_GUIDED,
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
              stepId: `layer3_${dimension}_${subDimension}_eyeColor`,
              mode: InputMode.LAYERED_GUIDED,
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

        case 'clothing':
          steps.push(
            {
              stepId: `layer3_${dimension}_${subDimension}_type`,
              mode: InputMode.LAYERED_GUIDED,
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
              stepId: `layer3_${dimension}_${subDimension}_color`,
              mode: InputMode.LAYERED_GUIDED,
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
    if (dimension === 'scene') {
      switch (subDimension) {
        case 'location':
          steps.push(
            {
              stepId: `layer3_${dimension}_${subDimension}_type`,
              mode: InputMode.LAYERED_GUIDED,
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
              stepId: `layer3_${dimension}_${subDimension}_specific`,
              mode: InputMode.LAYERED_GUIDED,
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

        case 'atmosphere':
          steps.push(
            {
              stepId: `layer3_${dimension}_${subDimension}_time`,
              mode: InputMode.LAYERED_GUIDED,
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
              stepId: `layer3_${dimension}_${subDimension}_weather`,
              mode: InputMode.LAYERED_GUIDED,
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
    if (dimension === 'camera') {
      switch (subDimension) {
        case 'shotType':
          steps.push({
            stepId: `layer3_${dimension}_${subDimension}_type`,
            mode: InputMode.LAYERED_GUIDED,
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

        case 'angle':
          steps.push({
            stepId: `layer3_${dimension}_${subDimension}_angle`,
            mode: InputMode.LAYERED_GUIDED,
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
    if (dimension === 'style') {
      switch (subDimension) {
        case 'artStyle':
          steps.push({
            stepId: `layer3_${dimension}_${subDimension}_style`,
            mode: InputMode.LAYERED_GUIDED,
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

        case 'mood':
          steps.push({
            stepId: `layer3_${dimension}_${subDimension}_mood`,
            mode: InputMode.LAYERED_GUIDED,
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

        case 'colorTone':
          steps.push({
            stepId: `layer3_${dimension}_${subDimension}_tone`,
            mode: InputMode.LAYERED_GUIDED,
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
  }  /**

   * 获取当前步骤
   */
  getCurrentStep(sessionId: string): UnifiedStep | null {
    const session = this.sessions.get(sessionId);
    if (!session || session.completed) return null;

    return session.steps[session.currentStepIndex] || null;
  }

  /**
   * 提交答案
   */
  submitAnswer(sessionId: string, answer: string | string[]): {
    success: boolean;
    nextStep?: UnifiedStep;
    completed?: boolean;
    message?: string;
    layerChanged?: boolean;
    newLayer?: number;
    modeInfo?: {
      mode: InputMode.LAYERED_GUIDED | InputMode.GUIDED;
      currentLayer?: number;
      totalLayers?: number;
    };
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
    const key = this.generateAnswerKey(currentStep);
    session.answers[key] = answer || currentStep.defaultValue;
    session.updatedAt = new Date();

    // 分层模式的特殊处理
    if (session.mode === InputMode.LAYERED_GUIDED) {
      return this.handleLayeredAnswer(session, currentStep, answer);
    } else {
      return this.handleFlatAnswer(session, currentStep);
    }
  }

  /**
   * 处理分层模式的答案
   */
  private handleLayeredAnswer(session: UnifiedSession, currentStep: UnifiedStep, answer: string | string[]): any {
    // 第一层：用户选择的主维度
    if (currentStep.layer === 1 && currentStep.field === 'dimensions') {
      session.selectedDimensions = Array.isArray(answer) ? answer as string[] : [answer as string];
      
      // 生成第二层步骤
      const layer2Steps: UnifiedStep[] = [];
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
        newLayer: 2,
        message: '✅ 已进入第 2 层：子类别',
        modeInfo: {
          mode: InputMode.LAYERED_GUIDED,
          currentLayer: 2,
          totalLayers: 3
        }
      };
    }

    // 第二层：用户选择的子维度
    if (currentStep.layer === 2) {
      const selectedSubDimensions = Array.isArray(answer) ? answer : [answer];
      
      // 生成第三层步骤
      const layer3Steps: UnifiedStep[] = [];
      for (const subDim of selectedSubDimensions) {
        layer3Steps.push(...this.generateLayer3Steps(currentStep.dimension!, subDim));
      }
      
      session.steps.push(...layer3Steps);
      session.currentStepIndex++;
      
      // 检查是否还有第二层步骤
      const nextStep = session.steps[session.currentStepIndex];
      if (nextStep && nextStep.layer === 2) {
        return {
          success: true,
          nextStep,
          layerChanged: false,
          modeInfo: {
            mode: InputMode.LAYERED_GUIDED,
            currentLayer: 2,
            totalLayers: 3
          }
        };
      }
      
      // 进入第三层
      session.currentLayer = 3;
      return {
        success: true,
        nextStep,
        layerChanged: true,
        newLayer: 3,
        message: '✅ 已进入第 3 层：具体元素',
        modeInfo: {
          mode: InputMode.LAYERED_GUIDED,
          currentLayer: 3,
          totalLayers: 3
        }
      };
    }

    // 第三层：具体元素
    session.currentStepIndex++;

    // 检查是否完成
    if (session.currentStepIndex >= session.steps.length) {
      session.completed = true;
      return { 
        success: true, 
        completed: true,
        modeInfo: {
          mode: InputMode.LAYERED_GUIDED,
          currentLayer: 3,
          totalLayers: 3
        }
      };
    }

    const nextStep = session.steps[session.currentStepIndex];
    return { 
      success: true, 
      nextStep,
      modeInfo: {
        mode: InputMode.LAYERED_GUIDED,
        currentLayer: 3,
        totalLayers: 3
      }
    };
  }

  /**
   * 处理平铺模式的答案
   */
  private handleFlatAnswer(session: UnifiedSession, currentStep: UnifiedStep): any {
    session.currentStepIndex++;

    // 检查是否完成
    if (session.currentStepIndex >= session.steps.length) {
      session.completed = true;
      return { 
        success: true, 
        completed: true,
        modeInfo: {
          mode: InputMode.GUIDED
        }
      };
    }

    const nextStep = session.steps[session.currentStepIndex];
    return { 
      success: true, 
      nextStep,
      modeInfo: {
        mode: InputMode.GUIDED
      }
    };
  }

  /**
   * 生成答案键
   */
  private generateAnswerKey(step: UnifiedStep): string {
    if (step.mode === InputMode.LAYERED_GUIDED && step.subDimension) {
      return `${step.dimension}.${step.subDimension}.${step.field}`;
    } else if (step.mode === InputMode.LAYERED_GUIDED && step.dimension) {
      return `${step.dimension}.${step.field}`;
    } else {
      return step.field;
    }
  }

  /**
   * 跳过当前步骤
   */
  skipStep(sessionId: string): {
    success: boolean;
    nextStep?: UnifiedStep;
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
      const key = this.generateAnswerKey(currentStep);
      session.answers[key] = currentStep.defaultValue;
    }

    session.currentStepIndex++;
    session.updatedAt = new Date();

    if (session.currentStepIndex >= session.steps.length) {
      session.completed = true;
      return { success: true, completed: true };
    }

    const nextStep = session.steps[session.currentStepIndex];
    return { success: true, nextStep };
  }

  /**
   * 返回上一步（仅分层模式支持）
   */
  goBack(sessionId: string): {
    success: boolean;
    previousStep?: UnifiedStep;
    message?: string;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, message: 'Session not found' };
    }

    if (session.mode !== InputMode.LAYERED_GUIDED) {
      return { success: false, message: 'Go back is only supported in layered mode' };
    }

    if (session.currentStepIndex === 0) {
      return { success: false, message: 'Already at first step' };
    }

    session.currentStepIndex--;
    session.updatedAt = new Date();
    const previousStep = session.steps[session.currentStepIndex];
    
    return { success: true, previousStep };
  }

  /**
   * 获取进度信息
   */
  getProgress(sessionId: string): {
    mode: InputMode.LAYERED_GUIDED | InputMode.GUIDED;
    currentStep: number;
    totalSteps: number;
    percentage: number;
    // 分层模式专用
    currentLayer?: number;
    totalLayers?: number;
    selectedDimensions?: string[];
    // 平铺模式专用
    completedFields?: string[];
  } | null {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    const baseProgress = {
      mode: session.mode,
      currentStep: session.currentStepIndex + 1,
      totalSteps: session.steps.length,
      percentage: Math.round(((session.currentStepIndex + 1) / session.steps.length) * 100)
    };

    if (session.mode === InputMode.LAYERED_GUIDED) {
      return {
        ...baseProgress,
        currentLayer: session.currentLayer || 1,
        totalLayers: 3,
        selectedDimensions: session.selectedDimensions || []
      };
    } else {
      return {
        ...baseProgress,
        completedFields: Object.keys(session.answers)
      };
    }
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
  getSessionSummary(sessionId: string): {
    sessionId: string;
    mode: InputMode.LAYERED_GUIDED | InputMode.GUIDED;
    originalInput: string;
    selectedDimensions?: string[];
    currentLayer?: number;
    progress: string;
    answers: Record<string, any>;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
  } | null {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    return {
      sessionId: session.sessionId,
      mode: session.mode,
      originalInput: session.originalInput,
      selectedDimensions: session.selectedDimensions,
      currentLayer: session.currentLayer,
      progress: `${session.currentStepIndex + 1}/${session.steps.length}`,
      answers: session.answers,
      completed: session.completed,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt
    };
  }

  /**
   * 清除会话
   */
  clearSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }

  /**
   * 获取所有活跃会话
   */
  getActiveSessions(): UnifiedSession[] {
    return Array.from(this.sessions.values())
      .filter(s => !s.completed);
  }

  /**
   * 切换模式（在会话开始后切换）
   */
  switchMode(sessionId: string, newMode: InputMode.LAYERED_GUIDED | InputMode.GUIDED): {
    success: boolean;
    message: string;
    newSession?: UnifiedSession;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { success: false, message: 'Session not found' };
    }

    if (session.currentStepIndex > 0) {
      return { success: false, message: 'Cannot switch mode after starting to fill answers' };
    }

    // 创建新会话
    const newSession = this.startSession(session.originalInput, newMode);
    
    // 删除旧会话
    this.sessions.delete(sessionId);

    return {
      success: true,
      message: `Successfully switched to ${newMode} mode`,
      newSession
    };
  }
}
import CharacterProfileModel from '../models/CharacterProfile';
import SceneProfileModel from '../models/SceneProfile';
import ScriptSegmentModel from '../models/ScriptSegment';
import {
  PromptInput,
  GeneratedPrompt,
  PromptSegment,
  SceneType,
  CharacterAppearance,
  SceneAtmosphere,
  CameraSpecification,
  StyleAndMood,
} from '../types/prompt';
import { createError } from '../middleware/errorHandler';
import logger from '../utils/logger';
import { PromptBuilder } from '../prompt/PromptBuilder';

/**
 * Prompt生成引擎
 * 基于6大维度元素库生成结构化的视频生成Prompt
 */
class PromptGeneratorService {
  /**
   * 生成单个片段的Prompt（使用智能构建系统）
   */
  async generatePrompt(input: PromptInput): Promise<GeneratedPrompt> {
    try {
      logger.info('Generating prompt for segment', { segmentId: input.segmentId });

      // 1. 收集所有元素
      const elements = await this.collectElements(input);

      // 2. 使用智能构建系统生成prompt
      const builder = new PromptBuilder();

      // 设置角色
      if (elements.characters && elements.characters.length > 0) {
        const characterAppearance = this.convertToCharacterAppearance(elements.characters[0]);
        builder.setCharacter(characterAppearance);
      }

      // 设置场景
      if (elements.scene) {
        const sceneAtmosphere = this.convertToSceneAtmosphere(elements.scene);
        builder.setScene(elements.scene.environment?.location || 'indoor scene', sceneAtmosphere);
      }

      // 设置镜头
      const cameraSpec = this.convertToCameraSpecification(input);
      builder.setCamera(cameraSpec);

      // 设置风格
      const styleAndMood = this.convertToStyleAndMood(input.stylePreferences, elements.scene);
      builder.setStyle(styleAndMood);

      // 设置动作
      if (input.actions && input.actions.length > 0) {
        builder.setActions(input.actions);
      }

      // 构建prompt
      const prompt = builder.build({
        useNaturalLanguage: false,
        includeQualityTags: true,
        includeTechnicalSpecs: false,
        separator: ', '
      });

      // 3. 生成各个部分的prompt（用于元数据）
      const segments = await this.generatePromptSegments(elements, input);

      // 4. 生成负面提示
      const negativePrompt = this.generateNegativePrompt(elements);

      // 5. 提取一致性标签
      const consistencyTags = this.extractConsistencyTags(elements);

      return {
        prompt,
        negativePrompt,
        metadata: {
          estimatedDuration: input.duration,
          consistencyTags,
          segments,
        },
      };
    } catch (error: any) {
      logger.error('Failed to generate prompt', error);
      throw createError('Failed to generate prompt', 500);
    }
  }

  /**
   * 转换为CharacterAppearance格式
   */
  private convertToCharacterAppearance(character: any): Partial<CharacterAppearance> {
    const appearance: Partial<CharacterAppearance> = {};

    if (character.appearance) {
      // 面部特征
      if (character.appearance.face) {
        appearance.face = {
          age: character.appearance.face.age || '',
          faceShape: character.appearance.face.shape || '',
          eyeColor: character.appearance.face.eyeColor || '',
          eyeShape: character.appearance.face.eyeShape || '',
          eyebrows: character.appearance.face.eyebrows || '',
          nose: character.appearance.face.nose || '',
          mouth: character.appearance.face.mouth || '',
          skin: character.appearance.face.skin || '',
          distinctiveFeatures: character.appearance.face.distinctiveFeatures || []
        };
      }

      // 发型
      if (character.appearance.hair) {
        appearance.hair = {
          color: character.appearance.hair.color || '',
          style: character.appearance.hair.style || '',
          texture: character.appearance.hair.texture || '',
          accessories: character.appearance.hair.accessories,
          bangs: character.appearance.hair.bangs
        };
      }

      // 体型
      if (character.appearance.body) {
        appearance.body = {
          height: character.appearance.body.height || '',
          build: character.appearance.body.build || '',
          posture: character.appearance.body.posture || ''
        };
      }

      // 签名特征
      if (character.appearance.signature) {
        appearance.signature = character.appearance.signature;
      }
    }

    return appearance;
  }

  /**
   * 转换为SceneAtmosphere格式
   */
  private convertToSceneAtmosphere(scene: any): Partial<SceneAtmosphere> {
    const atmosphere: Partial<SceneAtmosphere> = {};

    if (scene.environment) {
      atmosphere.timeOfDay = scene.environment.timeOfDay || '';
      atmosphere.timeSpecific = scene.environment.timeSpecific || '';
      
      if (scene.environment.weather) {
        atmosphere.weather = {
          condition: scene.environment.weather || '',
          sky: scene.environment.sky || '',
          clouds: scene.environment.clouds,
          visibility: scene.environment.visibility || ''
        };
      }

      if (scene.environment.lighting) {
        atmosphere.lighting = {
          primary: scene.environment.lighting || '',
          quality: scene.environment.lightingQuality || '',
          shadows: scene.environment.shadows || '',
          contrast: scene.environment.contrast || '',
          colorTemperature: scene.environment.colorTemperature || ''
        };
      }

      if (scene.environment.ambiance) {
        atmosphere.ambiance = Array.isArray(scene.environment.ambiance) 
          ? scene.environment.ambiance 
          : [scene.environment.ambiance];
      }
    }

    return atmosphere;
  }

  /**
   * 转换为CameraSpecification格式
   */
  private convertToCameraSpecification(input: PromptInput): Partial<CameraSpecification> {
    const camera: Partial<CameraSpecification> = {};

    // 镜头类型
    if (input.cameraAngle) {
      const shotTypeMap: Record<string, string> = {
        'close-up': 'close-up shot',
        'medium': 'medium shot',
        'full': 'full shot',
        'wide': 'wide shot',
      };
      
      camera.shotType = {
        name: shotTypeMap[input.cameraAngle] || 'medium shot',
        description: '',
      };
    }

    // 镜头角度
    camera.angle = {
      vertical: input.cameraAngle || 'eye level',
      horizontal: 'center'
    };

    // 镜头运动
    camera.movement = {
      type: 'static'
    };

    return camera;
  }

  /**
   * 转换为StyleAndMood格式
   */
  private convertToStyleAndMood(stylePrefs: any, scene: any): Partial<StyleAndMood> {
    const style: Partial<StyleAndMood> = {};

    // 艺术风格
    style.artStyle = {
      primary: stylePrefs?.artStyle?.primary || 'anime style',
      reference: stylePrefs?.artStyle?.reference || 'Studio Ghibli',
      specifics: stylePrefs?.artStyle?.specifics || ['highly detailed'],
      quality: stylePrefs?.artStyle?.quality || ['high quality', '4K']
    };

    // 情绪
    if (scene?.environment?.atmosphere) {
      style.mood = {
        overall: scene.environment.atmosphere || 'neutral',
        emotional: scene.environment.emotional || 'calm',
        energy: scene.environment.energy || 'medium',
        colorMood: {
          primary: scene.visual_style?.colorPalette?.[0] || 'neutral',
          secondary: scene.visual_style?.colorPalette?.[1] || 'neutral'
        }
      };
    }

    return style;
  }

  /**
   * 收集所有必要元素
   */
  private async collectElements(input: PromptInput) {
    const elements: any = {
      characters: [],
      scene: null,
      scriptSegment: null,
    };

    // 获取剧本片段
    const scriptSegment = await ScriptSegmentModel.findById(input.segmentId);
    if (!scriptSegment) {
      throw createError('Script segment not found', 404);
    }
    elements.scriptSegment = scriptSegment;

    // 获取角色信息
    if (input.characters && input.characters.length > 0) {
      for (const charId of input.characters) {
        const character = await CharacterProfileModel.findById(charId);
        if (character) {
          elements.characters.push(character);
        }
      }
    }

    // 获取场景信息
    if (scriptSegment.scene_id) {
      const scene = await SceneProfileModel.findById(scriptSegment.scene_id);
      if (scene) {
        elements.scene = scene;
      }
    }

    return elements;
  }

  /**
   * 检测场景类型
   */
  private detectSceneType(input: PromptInput): SceneType {
    const description = input.sceneDescription.toLowerCase();

    if (description.includes('对话') || description.includes('说话') || description.includes('交谈')) {
      return 'dialogue';
    }
    if (description.includes('跑') || description.includes('打') || description.includes('动作')) {
      return 'action';
    }
    if (description.includes('远景') || description.includes('全景') || description.includes('环境')) {
      return 'establishing';
    }
    if (description.includes('表情') || description.includes('情绪') || description.includes('特写')) {
      return 'emotional';
    }

    return 'dialogue'; // 默认
  }

  /**
   * 选择模板
   */
  private selectTemplate(sceneType: SceneType) {
    const templates = {
      dialogue: {
        priority: ['character_consistency', 'facial_expression', 'interaction'],
        cameraPreference: ['medium_shot', 'medium_close_up', 'over_shoulder'],
      },
      action: {
        priority: ['movement_clarity', 'dynamic_camera', 'energy'],
        cameraPreference: ['full_shot', 'tracking', 'dynamic_angles'],
      },
      establishing: {
        priority: ['environment_detail', 'atmosphere', 'scale'],
        cameraPreference: ['long_shot', 'extreme_long_shot', 'slow_pan'],
      },
      emotional: {
        priority: ['facial_detail', 'lighting_mood', 'intimate_framing'],
        cameraPreference: ['close_up', 'extreme_close_up'],
      },
    };

    return templates[sceneType];
  }

  /**
   * 生成Prompt片段
   */
  private async generatePromptSegments(
    elements: any,
    input: PromptInput
  ): Promise<PromptSegment[]> {
    const segments: PromptSegment[] = [];

    // 1. 角色描述（最高优先级）
    if (elements.characters && elements.characters.length > 0) {
      const characterDesc = this.generateCharacterDescription(elements.characters);
      segments.push({
        type: 'character',
        content: characterDesc,
        priority: 10,
      });
    }

    // 2. 场景环境描述
    if (elements.scene) {
      const sceneDesc = this.generateSceneDescription(elements.scene);
      segments.push({
        type: 'environment',
        content: sceneDesc,
        priority: 8,
      });

      // 3. 光线描述
      const lightingDesc = this.generateLightingDescription(elements.scene);
      segments.push({
        type: 'lighting',
        content: lightingDesc,
        priority: 7,
      });
    }

    // 4. 动作描述
    const actionDesc = this.generateActionDescription(input);
    segments.push({
      type: 'action',
      content: actionDesc,
      priority: 9,
    });

    // 5. 镜头描述
    const cameraDesc = this.generateCameraDescription(input);
    segments.push({
      type: 'camera',
      content: cameraDesc,
        priority: 6,
    });

    // 6. 风格描述
    const styleDesc = this.generateStyleDescription(input.stylePreferences);
    segments.push({
      type: 'style',
      content: styleDesc,
      priority: 5,
    });

    return segments;
  }

  /**
   * 生成角色描述
   */
  private generateCharacterDescription(characters: any[]): string {
    const descriptions = characters.map((char) => {
      const parts: string[] = [];

      // 签名特征（最重要）
      if (char.appearance?.signature && char.appearance.signature.length > 0) {
        parts.push(char.appearance.signature.join(', '));
      }

      // 基本外貌
      if (char.appearance?.face) {
        const face = char.appearance.face;
        if (face.age) parts.push(face.age);
        if (face.eyeColor) parts.push(face.eyeColor);
        if (face.skin) parts.push(face.skin);
      }

      // 发型
      if (char.appearance?.hair) {
        const hair = char.appearance.hair;
        if (hair.color && hair.style) {
          parts.push(`${hair.color} ${hair.style}`);
        }
      }

      // 服装
      if (char.appearance?.body) {
        parts.push(char.appearance.body.build);
      }

      return parts.join(', ');
    });

    return descriptions.join('; ');
  }

  /**
   * 生成场景描述
   */
  private generateSceneDescription(scene: any): string {
    const parts: string[] = [];

    if (scene.environment) {
      const env = scene.environment;
      if (env.location) parts.push(`in ${env.location}`);
      if (env.timeOfDay) parts.push(`during ${env.timeOfDay}`);
      if (env.atmosphere) parts.push(env.atmosphere);
    }

    return parts.join(', ');
  }

  /**
   * 生成光线描述
   */
  private generateLightingDescription(scene: any): string {
    const parts: string[] = [];

    if (scene.environment?.lighting) {
      parts.push(scene.environment.lighting);
    }

    if (scene.visual_style?.colorPalette) {
      parts.push(`color palette: ${scene.visual_style.colorPalette.join(', ')}`);
    }

    return parts.join(', ');
  }

  /**
   * 生成动作描述
   */
  private generateActionDescription(input: PromptInput): string {
    const parts: string[] = [];

    parts.push(input.sceneDescription);

    if (input.actions && input.actions.length > 0) {
      parts.push(input.actions.join(', '));
    }

    return parts.join(', ');
  }

  /**
   * 生成镜头描述
   */
  private generateCameraDescription(input: PromptInput): string {
    const parts: string[] = [];

    if (input.cameraAngle) {
      parts.push(`${input.cameraAngle} angle`);
    } else {
      parts.push('medium shot');
    }

    parts.push('cinematic composition');

    return parts.join(', ');
  }

  /**
   * 生成风格描述
   */
  private generateStyleDescription(stylePrefs?: any): string {
    const parts: string[] = [];

    // 默认风格
    parts.push('anime style');
    parts.push('Studio Ghibli inspired');
    parts.push('highly detailed');
    parts.push('4K quality');

    if (stylePrefs?.artStyle) {
      parts.push(stylePrefs.artStyle.primary);
    }

    return parts.join(', ');
  }

  /**
   * 组装完整Prompt
   */
  private assemblePrompt(segments: PromptSegment[]): string {
    // 按优先级排序
    const sorted = segments.sort((a, b) => b.priority - a.priority);

    // 组装
    const parts = sorted.map((seg) => seg.content).filter((c) => c.length > 0);

    return parts.join('. ');
  }

  /**
   * 生成负面提示
   */
  private generateNegativePrompt(elements: any): string {
    const negative = [
      'low quality',
      'blurry',
      'distorted',
      'bad anatomy',
      'watermark',
      'text',
      'multiple characters when only one specified',
      'inconsistent features',
    ];

    return negative.join(', ');
  }

  /**
   * 提取一致性标签
   */
  private extractConsistencyTags(elements: any): string[] {
    const tags: string[] = [];

    // 从角色提取
    if (elements.characters) {
      elements.characters.forEach((char: any) => {
        if (char.consistency_keywords) {
          tags.push(...char.consistency_keywords);
        }
      });
    }

    // 从场景提取
    if (elements.scene?.consistency_keywords) {
      tags.push(...elements.scene.consistency_keywords);
    }

    return [...new Set(tags)]; // 去重
  }

  /**
   * 批量生成Prompt
   */
  async batchGenerate(inputs: PromptInput[]): Promise<GeneratedPrompt[]> {
    const results: GeneratedPrompt[] = [];

    for (const input of inputs) {
      const prompt = await this.generatePrompt(input);
      results.push(prompt);
    }

    return results;
  }
}

export default new PromptGeneratorService();

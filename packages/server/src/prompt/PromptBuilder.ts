/**
 * Prompt智能构建系统 - 核心构建器
 */
import { ElementLibrary } from './ElementLibrary';
import { TemplateSystem } from './TemplateSystem';
import {
  PromptComponents,
  CharacterAppearance,
  SceneAtmosphere,
  CameraSpecification,
  StyleAndMood,
  AdvancedPromptTemplate
} from '../types/prompt';

export interface BuildOptions {
  template?: string;
  useNaturalLanguage?: boolean;
  includeQualityTags?: boolean;
  includeTechnicalSpecs?: boolean;
  separator?: string;
}

export class PromptBuilder {
  private components: Partial<PromptComponents> = {};
  private customElements: string[] = [];

  /**
   * 设置角色外观
   */
  setCharacter(appearance: Partial<CharacterAppearance>): this {
    this.components.character = appearance;
    return this;
  }

  /**
   * 设置场景环境
   */
  setScene(sceneType: string, atmosphere?: Partial<SceneAtmosphere>): this {
    this.components.scene = {
      type: sceneType,
      atmosphere
    };
    return this;
  }

  /**
   * 设置镜头规格
   */
  setCamera(cameraSpec: Partial<CameraSpecification>): this {
    this.components.camera = cameraSpec;
    return this;
  }

  /**
   * 设置风格和情绪
   */
  setStyle(style: Partial<StyleAndMood>): this {
    this.components.style = style;
    return this;
  }

  /**
   * 设置动作
   */
  setActions(actions: string[]): this {
    this.components.actions = actions;
    return this;
  }

  /**
   * 添加自定义元素
   */
  addCustomElement(element: string): this {
    this.customElements.push(element);
    return this;
  }

  /**
   * 构建提示词
   */
  build(options: BuildOptions = {}): string {
    const {
      template,
      useNaturalLanguage = false,
      includeQualityTags = true,
      includeTechnicalSpecs = false,
      separator = ', '
    } = options;

    // 如果指定了模板，使用模板构建
    if (template) {
      return this.buildWithTemplate(template, options);
    }

    // 否则使用默认构建逻辑
    return this.buildDefault(useNaturalLanguage, includeQualityTags, includeTechnicalSpecs, separator);
  }

  /**
   * 使用模板构建
   */
  private buildWithTemplate(templateId: string, options: BuildOptions): string {
    const template = TemplateSystem.getTemplate(templateId);
    if (!template) {
      throw new Error(`Template not found: ${templateId}`);
    }

    // 准备模板变量
    const variables = this.prepareTemplateVariables(template);

    // 填充模板
    return TemplateSystem.fillTemplate(template, variables);
  }

  /**
   * 准备模板变量
   */
  private prepareTemplateVariables(template: AdvancedPromptTemplate): Record<string, string> {
    const variables: Record<string, string> = {};

    // 根据模板类别准备不同的变量
    switch (template.category) {
      case 'character':
        variables.character_description = this.buildCharacterDescription();
        variables.appearance_details = this.buildAppearanceDetails();
        variables.clothing_description = this.buildClothingDescription();
        variables.action_description = this.buildActionDescription();
        break;

      case 'scene':
        variables.location_description = this.buildLocationDescription();
        variables.atmosphere_details = this.buildAtmosphereDetails();
        variables.lighting_description = this.buildLightingDescription();
        variables.environmental_elements = this.buildEnvironmentalElements();
        break;

      case 'action':
        variables.subject = this.buildSubject();
        variables.action_verb = this.buildActionVerb();
        variables.action_details = this.buildActionDetails();
        variables.result_or_reaction = this.buildResultOrReaction();
        break;

      case 'camera':
        variables.shot_type = this.buildShotType();
        variables.camera_angle = this.buildCameraAngle();
        variables.camera_movement = this.buildCameraMovement();
        variables.focus_description = this.buildFocusDescription();
        break;

      case 'mood':
        variables.mood_description = this.buildMoodDescription();
        variables.emotional_cues = this.buildEmotionalCues();
        variables.atmospheric_elements = this.buildAtmosphericElements();
        variables.overall_feeling = this.buildOverallFeeling();
        break;

      case 'comprehensive':
        variables.style_prefix = this.buildStylePrefix();
        variables.quality_tags = this.buildQualityTags();
        variables.character_section = this.buildCharacterSection();
        variables.scene_section = this.buildSceneSection();
        variables.camera_section = this.buildCameraSection();
        variables.mood_section = this.buildMoodSection();
        variables.technical_specs = this.buildTechnicalSpecs();
        break;
    }

    return variables;
  }

  /**
   * 默认构建逻辑 - 生成完整详细的prompt
   */
  private buildDefault(
    useNaturalLanguage: boolean,
    includeQualityTags: boolean,
    includeTechnicalSpecs: boolean,
    separator: string
  ): string {
    const sections: string[] = [];

    // 第一段：角色完整描述（最重要，放在最前面）
    if (this.components.character) {
      const characterDesc = this.buildDetailedCharacterDescription();
      if (characterDesc) sections.push(characterDesc);
    }

    // 第二段：场景和动作描述
    const sceneActionDesc = this.buildSceneAndActionDescription();
    if (sceneActionDesc) sections.push(sceneActionDesc);

    // 第三段：光线和色彩描述
    const lightingDesc = this.buildDetailedLightingDescription();
    if (lightingDesc) sections.push(lightingDesc);

    // 第四段：镜头规格描述
    const cameraDesc = this.buildDetailedCameraDescription();
    if (cameraDesc) sections.push(cameraDesc);

    // 第五段：艺术风格和质量
    const styleDesc = this.buildDetailedStyleDescription(includeQualityTags);
    if (styleDesc) sections.push(styleDesc);

    // 第六段：自定义元素
    if (this.customElements.length > 0) {
      sections.push(this.customElements.join('. '));
    }

    // 使用段落分隔（换行或句号）
    return sections.filter(s => s.length > 0).join('\n\n');
  }

  /**
   * 构建详细的角色描述
   */
  private buildDetailedCharacterDescription(): string {
    if (!this.components.character) return '';

    const parts: string[] = [];

    // 基础描述：年龄、主要特征
    if (this.components.character.face?.age) {
      parts.push(`A ${this.components.character.face.age}`);
    }

    // 发型描述
    if (this.components.character.hair) {
      const hairParts: string[] = [];
      if (this.components.character.hair.style) {
        hairParts.push(this.components.character.hair.style);
      }
      if (this.components.character.hair.color) {
        hairParts.push(this.components.character.hair.color);
      }
      if (this.components.character.hair.texture) {
        hairParts.push(this.components.character.hair.texture);
      }
      if (hairParts.length > 0) {
        parts.push(`with ${hairParts.join(' ')}`);
      }
    }

    // 眼睛描述
    if (this.components.character.face) {
      const faceParts: string[] = [];
      if (this.components.character.face.eyeColor) {
        faceParts.push(this.components.character.face.eyeColor);
      }
      if (this.components.character.face.eyeShape) {
        faceParts.push(this.components.character.face.eyeShape);
      }
      if (faceParts.length > 0) {
        parts.push(faceParts.join(', '));
      }
    }

    // 标志性特征（非常重要！）
    if (this.components.character.signature && this.components.character.signature.length > 0) {
      parts.push(`wearing ${this.components.character.signature.join(', ')}`);
    }

    // 面部细节
    if (this.components.character.face) {
      const faceDetails: string[] = [];
      if (this.components.character.face.skin) {
        faceDetails.push(this.components.character.face.skin);
      }
      if (this.components.character.face.distinctiveFeatures && this.components.character.face.distinctiveFeatures.length > 0) {
        faceDetails.push(...this.components.character.face.distinctiveFeatures);
      }
      if (faceDetails.length > 0) {
        parts.push(`She has ${faceDetails.join(', ')}`);
      }
    }

    // 体型描述
    if (this.components.character.body) {
      const bodyParts: string[] = [];
      if (this.components.character.body.height) {
        bodyParts.push(this.components.character.body.height);
      }
      if (this.components.character.body.build) {
        bodyParts.push(this.components.character.body.build);
      }
      if (bodyParts.length > 0) {
        parts.push(bodyParts.join(', '));
      }
    }

    return parts.join(', ') + '.';
  }

  /**
   * 构建场景和动作描述
   */
  private buildSceneAndActionDescription(): string {
    const parts: string[] = [];

    // 动作描述
    if (this.components.actions && this.components.actions.length > 0) {
      parts.push(this.components.actions.join(', '));
    }

    // 场景位置
    if (this.components.scene) {
      parts.push(`in ${this.components.scene.type}`);

      // 时间描述
      if (this.components.scene.atmosphere?.timeOfDay) {
        parts.push(`during ${this.components.scene.atmosphere.timeOfDay}`);
        if (this.components.scene.atmosphere.timeSpecific) {
          parts.push(`(${this.components.scene.atmosphere.timeSpecific})`);
        }
      }

      // 场景细节
      if (this.components.scene.atmosphere?.ambiance && this.components.scene.atmosphere.ambiance.length > 0) {
        parts.push(`The scene has ${this.components.scene.atmosphere.ambiance.join(', ')}`);
      }
    }

    return parts.join(' ') + '.';
  }

  /**
   * 构建详细的光线描述
   */
  private buildDetailedLightingDescription(): string {
    if (!this.components.scene?.atmosphere?.lighting) return '';

    const parts: string[] = [];

    const lighting = this.components.scene.atmosphere.lighting;

    // 主光源
    if (lighting.primary) {
      parts.push(`${lighting.primary} creates`);
    }

    // 光线质量
    if (lighting.quality) {
      parts.push(lighting.quality);
    }

    // 阴影
    if (lighting.shadows) {
      parts.push(`with ${lighting.shadows}`);
    }

    // 色温
    if (lighting.colorTemperature) {
      parts.push(`Color tone: ${lighting.colorTemperature}`);
    }

    // 天气和天空
    if (this.components.scene.atmosphere.weather) {
      const weather = this.components.scene.atmosphere.weather;
      const weatherParts: string[] = [];
      if (weather.condition) weatherParts.push(weather.condition);
      if (weather.sky) weatherParts.push(weather.sky);
      if (weather.clouds) weatherParts.push(weather.clouds);
      if (weatherParts.length > 0) {
        parts.push(weatherParts.join(', '));
      }
    }

    return parts.join(' ') + '.';
  }

  /**
   * 构建详细的镜头描述
   */
  private buildDetailedCameraDescription(): string {
    if (!this.components.camera) return '';

    const parts: string[] = [];

    // 镜头类型
    if (this.components.camera.shotType) {
      parts.push(this.components.camera.shotType.name);
      if (this.components.camera.shotType.description) {
        parts.push(`(${this.components.camera.shotType.description})`);
      }
    }

    // 镜头角度
    if (this.components.camera.angle) {
      const angleParts: string[] = [];
      if (this.components.camera.angle.vertical) {
        angleParts.push(`from ${this.components.camera.angle.vertical}`);
      }
      if (this.components.camera.angle.horizontal) {
        angleParts.push(this.components.camera.angle.horizontal);
      }
      if (angleParts.length > 0) {
        parts.push(angleParts.join(', '));
      }
    }

    // 镜头运动
    if (this.components.camera.movement && this.components.camera.movement.type !== 'static') {
      parts.push(`${this.components.camera.movement.type} camera`);
      if (this.components.camera.movement.speed) {
        parts.push(this.components.camera.movement.speed);
      }
    } else {
      parts.push('static camera');
    }

    // 构图
    if (this.components.camera.composition) {
      parts.push(`${this.components.camera.composition.rule} composition`);
    }

    // 景深
    if (this.components.camera.depthOfField) {
      const dofParts: string[] = [];
      if (this.components.camera.depthOfField.focus) {
        dofParts.push(this.components.camera.depthOfField.focus);
      }
      if (this.components.camera.depthOfField.background) {
        dofParts.push(this.components.camera.depthOfField.background);
      }
      if (dofParts.length > 0) {
        parts.push(dofParts.join(', '));
      }
    }

    return parts.join(', ') + '.';
  }

  /**
   * 构建详细的风格描述
   */
  private buildDetailedStyleDescription(includeQualityTags: boolean): string {
    if (!this.components.style) return '';

    const parts: string[] = [];

    // 艺术风格
    if (this.components.style.artStyle) {
      const styleParts: string[] = [];
      if (this.components.style.artStyle.primary) {
        styleParts.push(this.components.style.artStyle.primary);
      }
      if (this.components.style.artStyle.reference) {
        styleParts.push(`${this.components.style.artStyle.reference} inspired`);
      }
      if (this.components.style.artStyle.specifics && this.components.style.artStyle.specifics.length > 0) {
        styleParts.push(`with ${this.components.style.artStyle.specifics.join(', ')}`);
      }
      if (styleParts.length > 0) {
        parts.push(styleParts.join(' '));
      }
    }

    // 质量标签
    if (includeQualityTags && this.components.style.artStyle?.quality) {
      parts.push(this.components.style.artStyle.quality.join(', '));
    }

    // 情绪氛围
    if (this.components.style.mood) {
      const moodParts: string[] = [];
      if (this.components.style.mood.overall) {
        moodParts.push(`${this.components.style.mood.overall} mood`);
      }
      if (this.components.style.mood.emotional) {
        moodParts.push(this.components.style.mood.emotional);
      }
      if (this.components.style.mood.energy) {
        moodParts.push(`${this.components.style.mood.energy} energy`);
      }
      if (moodParts.length > 0) {
        parts.push(moodParts.join(', '));
      }
    }

    return parts.join('. ') + '.';
  }

  // ========== 构建各个部分的辅助方法 ==========

  private buildCharacterDescription(): string {
    if (!this.components.character) return '';
    const elements = ElementLibrary.getCharacterAppearanceElements(this.components.character);
    return elements.slice(0, 2).join(', ');
  }

  private buildAppearanceDetails(): string {
    if (!this.components.character) return '';
    const elements = ElementLibrary.getCharacterAppearanceElements(this.components.character);
    return elements.slice(2).join(', ');
  }

  private buildClothingDescription(): string {
    // 服装描述从签名特征中提取
    if (!this.components.character?.signature) return '';
    return this.components.character.signature.filter(s => s.includes('wear') || s.includes('uniform') || s.includes('dress')).join(', ');
  }

  private buildActionDescription(): string {
    if (!this.components.actions || this.components.actions.length === 0) return '';
    const elements = ElementLibrary.getActionElements(this.components.actions);
    return elements.join(', ');
  }

  private buildLocationDescription(): string {
    if (!this.components.scene) return '';
    return this.components.scene.type;
  }

  private buildAtmosphereDetails(): string {
    if (!this.components.scene?.atmosphere) return '';
    const elements = ElementLibrary.getSceneElements(
      this.components.scene.type,
      this.components.scene.atmosphere
    );
    return elements.slice(1, 3).join(', ');
  }

  private buildLightingDescription(): string {
    if (!this.components.scene?.atmosphere?.lighting) return '';
    return this.components.scene.atmosphere.lighting.primary || '';
  }

  private buildEnvironmentalElements(): string {
    if (!this.components.scene?.atmosphere?.ambiance) return '';
    return this.components.scene.atmosphere.ambiance.join(', ');
  }

  private buildSubject(): string {
    return this.buildCharacterDescription() || 'The character';
  }

  private buildActionVerb(): string {
    if (!this.components.actions || this.components.actions.length === 0) return '';
    return this.components.actions[0];
  }

  private buildActionDetails(): string {
    if (!this.components.actions || this.components.actions.length <= 1) return '';
    return this.components.actions.slice(1).join(', ');
  }

  private buildResultOrReaction(): string {
    // 可以从情绪或其他组件推断
    return '';
  }

  private buildShotType(): string {
    if (!this.components.camera?.shotType) return '';
    return this.components.camera.shotType.name;
  }

  private buildCameraAngle(): string {
    if (!this.components.camera?.angle) return '';
    return this.components.camera.angle.vertical || '';
  }

  private buildCameraMovement(): string {
    if (!this.components.camera?.movement) return '';
    return this.components.camera.movement.type || '';
  }

  private buildFocusDescription(): string {
    if (!this.components.camera?.depthOfField) return '';
    return this.components.camera.depthOfField.focus || '';
  }

  private buildMoodDescription(): string {
    if (!this.components.style?.mood) return '';
    return this.components.style.mood.overall || '';
  }

  private buildEmotionalCues(): string {
    if (!this.components.style?.mood?.emotional) return '';
    return this.components.style.mood.emotional;
  }

  private buildAtmosphericElements(): string {
    if (!this.components.scene?.atmosphere) return '';
    const elements: string[] = [];
    if (this.components.scene.atmosphere.timeOfDay) {
      elements.push(this.components.scene.atmosphere.timeOfDay);
    }
    if (this.components.scene.atmosphere.weather) {
      elements.push(this.components.scene.atmosphere.weather.condition);
    }
    return elements.join(', ');
  }

  private buildOverallFeeling(): string {
    if (!this.components.style?.mood) return '';
    return this.components.style.mood.overall || '';
  }

  private buildStylePrefix(): string {
    if (!this.components.style?.artStyle) return '';
    return this.components.style.artStyle.primary || 'anime style';
  }

  private buildQualityTags(): string {
    const tags = ['high quality', 'detailed artwork'];
    if (this.components.style?.artStyle?.quality) {
      tags.push(...this.components.style.artStyle.quality);
    }
    return tags.join(', ');
  }

  private buildCharacterSection(): string {
    if (!this.components.character) return '';
    const elements = ElementLibrary.getCharacterAppearanceElements(this.components.character);
    return elements.join(', ');
  }

  private buildSceneSection(): string {
    if (!this.components.scene) return '';
    const elements = ElementLibrary.getSceneElements(
      this.components.scene.type,
      this.components.scene.atmosphere
    );
    return elements.join(', ');
  }

  private buildCameraSection(): string {
    if (!this.components.camera) return '';
    const elements = ElementLibrary.getCameraElements(this.components.camera);
    return elements.join(', ');
  }

  private buildMoodSection(): string {
    if (!this.components.style) return '';
    const elements = ElementLibrary.getStyleElements(this.components.style);
    return elements.join(', ');
  }

  private buildTechnicalSpecs(): string {
    const specs: string[] = [];
    
    if (this.components.camera?.depthOfField) {
      if (this.components.camera.depthOfField.focus) {
        specs.push(`focus on ${this.components.camera.depthOfField.focus}`);
      }
      if (this.components.camera.depthOfField.bokeh) {
        specs.push(this.components.camera.depthOfField.bokeh);
      }
    }

    return specs.join(', ');
  }

  /**
   * 清理和合并字符串
   */
  private cleanAndJoin(parts: string[], separator: string): string {
    return parts
      .filter(part => part && part.trim().length > 0)
      .join(separator)
      .replace(/,\s*,/g, ',')
      .replace(/,\s*$/g, '')
      .trim();
  }

  /**
   * 重置构建器
   */
  reset(): this {
    this.components = {};
    this.customElements = [];
    return this;
  }

  /**
   * 获取当前组件
   */
  getComponents(): Partial<PromptComponents> {
    return { ...this.components };
  }
}

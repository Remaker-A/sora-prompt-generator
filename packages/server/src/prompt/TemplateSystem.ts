/**
 * Prompt智能构建系统 - 模板系统
 */
import { AdvancedPromptTemplate, TemplateVariable, PromptStructure } from '../types/prompt';

export class TemplateSystem {
  // 预定义的提示词模板库
  static readonly TEMPLATES: Record<string, AdvancedPromptTemplate> = {
    // 基础角色介绍模板
    characterIntroduction: {
      id: 'character-intro',
      name: 'Character Introduction',
      category: 'character',
      structure: {
        opening: '{{character_description}}',
        body: '{{appearance_details}}, {{clothing_description}}',
        closing: '{{action_description}}'
      },
      variables: [
        { name: 'character_description', type: 'string', required: true },
        { name: 'appearance_details', type: 'string', required: true },
        { name: 'clothing_description', type: 'string', required: false },
        { name: 'action_description', type: 'string', required: false }
      ],
      example: 'A young woman with long black hair, wearing a school uniform, standing in a classroom'
    },

    // 场景建立模板
    sceneEstablishment: {
      id: 'scene-establishment',
      name: 'Scene Establishment',
      category: 'scene',
      structure: {
        opening: '{{location_description}}',
        body: '{{atmosphere_details}}, {{lighting_description}}',
        closing: '{{environmental_elements}}'
      },
      variables: [
        { name: 'location_description', type: 'string', required: true },
        { name: 'atmosphere_details', type: 'string', required: true },
        { name: 'lighting_description', type: 'string', required: false },
        { name: 'environmental_elements', type: 'string', required: false }
      ],
      example: 'A bright classroom with morning sunlight streaming through windows, desks arranged in rows'
    },

    // 动作序列模板
    actionSequence: {
      id: 'action-sequence',
      name: 'Action Sequence',
      category: 'action',
      structure: {
        opening: '{{subject}}',
        body: '{{action_verb}} {{action_details}}',
        closing: '{{result_or_reaction}}'
      },
      variables: [
        { name: 'subject', type: 'string', required: true },
        { name: 'action_verb', type: 'string', required: true },
        { name: 'action_details', type: 'string', required: false },
        { name: 'result_or_reaction', type: 'string', required: false }
      ],
      example: 'The girl walks towards the window, looking outside with a gentle smile'
    },

    // 镜头运动模板
    cameraMovement: {
      id: 'camera-movement',
      name: 'Camera Movement',
      category: 'camera',
      structure: {
        opening: '{{shot_type}}',
        body: '{{camera_angle}}, {{camera_movement}}',
        closing: '{{focus_description}}'
      },
      variables: [
        { name: 'shot_type', type: 'string', required: true },
        { name: 'camera_angle', type: 'string', required: false },
        { name: 'camera_movement', type: 'string', required: false },
        { name: 'focus_description', type: 'string', required: false }
      ],
      example: 'Medium shot, eye level angle, camera slowly pans right, focusing on the character\'s expression'
    },

    // 情绪氛围模板
    emotionalAtmosphere: {
      id: 'emotional-atmosphere',
      name: 'Emotional Atmosphere',
      category: 'mood',
      structure: {
        opening: '{{mood_description}}',
        body: '{{emotional_cues}}, {{atmospheric_elements}}',
        closing: '{{overall_feeling}}'
      },
      variables: [
        { name: 'mood_description', type: 'string', required: true },
        { name: 'emotional_cues', type: 'string', required: false },
        { name: 'atmospheric_elements', type: 'string', required: false },
        { name: 'overall_feeling', type: 'string', required: false }
      ],
      example: 'Peaceful and serene mood, soft lighting creates a calm atmosphere, gentle and contemplative feeling'
    },

    // 完整场景模板（综合）
    completeScene: {
      id: 'complete-scene',
      name: 'Complete Scene',
      category: 'comprehensive',
      structure: {
        opening: '{{style_prefix}}, {{quality_tags}}',
        body: '{{character_section}}, {{scene_section}}, {{camera_section}}',
        closing: '{{mood_section}}, {{technical_specs}}'
      },
      variables: [
        { name: 'style_prefix', type: 'string', required: true },
        { name: 'quality_tags', type: 'string', required: true },
        { name: 'character_section', type: 'string', required: true },
        { name: 'scene_section', type: 'string', required: true },
        { name: 'camera_section', type: 'string', required: false },
        { name: 'mood_section', type: 'string', required: false },
        { name: 'technical_specs', type: 'string', required: false }
      ],
      example: 'Anime style, high quality, detailed artwork. A young woman with long black hair in school uniform. Bright classroom with morning light. Medium shot, eye level. Peaceful and calm mood.'
    }
  };

  /**
   * 获取模板
   */
  static getTemplate(templateId: string): AdvancedPromptTemplate | undefined {
    return this.TEMPLATES[templateId];
  }

  /**
   * 根据类别获取模板
   */
  static getTemplatesByCategory(category: string): AdvancedPromptTemplate[] {
    return Object.values(this.TEMPLATES).filter(template => template.category === category);
  }

  /**
   * 填充模板变量
   */
  static fillTemplate(template: AdvancedPromptTemplate, variables: Record<string, string>): string {
    // 验证必需变量
    const missingRequired = template.variables
      .filter(v => v.required && !variables[v.name])
      .map(v => v.name);

    if (missingRequired.length > 0) {
      throw new Error(`Missing required variables: ${missingRequired.join(', ')}`);
    }

    // 构建完整提示词
    const parts: string[] = [];

    // 填充结构的各个部分
    if (template.structure.opening) {
      parts.push(this.replaceVariables(template.structure.opening, variables));
    }

    if (template.structure.body) {
      parts.push(this.replaceVariables(template.structure.body, variables));
    }

    if (template.structure.closing) {
      parts.push(this.replaceVariables(template.structure.closing, variables));
    }

    // 合并并清理
    return parts
      .filter(part => part.trim().length > 0)
      .join(', ')
      .replace(/,\s*,/g, ',') // 移除连续逗号
      .replace(/,\s*$/g, '') // 移除末尾逗号
      .trim();
  }

  /**
   * 替换变量占位符
   */
  private static replaceVariables(text: string, variables: Record<string, string>): string {
    let result = text;

    // 替换所有 {{variable}} 格式的占位符
    for (const [key, value] of Object.entries(variables)) {
      const placeholder = `{{${key}}}`;
      result = result.replace(new RegExp(placeholder, 'g'), value || '');
    }

    // 清理未填充的占位符
    result = result.replace(/\{\{[^}]+\}\}/g, '');

    // 清理多余的逗号和空格
    result = result.replace(/,\s*,/g, ',').replace(/,\s*$/g, '').trim();

    return result;
  }

  /**
   * 创建自定义模板
   */
  static createCustomTemplate(
    id: string,
    name: string,
    category: string,
    structure: PromptStructure,
    variables: TemplateVariable[]
  ): AdvancedPromptTemplate {
    return {
      id,
      name,
      category,
      structure,
      variables,
      example: 'Custom template - no example provided'
    };
  }

  /**
   * 验证模板结构
   */
  static validateTemplate(template: AdvancedPromptTemplate): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // 检查必需字段
    if (!template.id) errors.push('Template ID is required');
    if (!template.name) errors.push('Template name is required');
    if (!template.category) errors.push('Template category is required');
    if (!template.structure) errors.push('Template structure is required');

    // 检查变量定义
    if (!template.variables || template.variables.length === 0) {
      errors.push('Template must have at least one variable');
    }

    // 检查结构中的变量是否都有定义
    const structureText = JSON.stringify(template.structure);
    const usedVariables = structureText.match(/\{\{([^}]+)\}\}/g) || [];
    const definedVariables = template.variables.map(v => `{{${v.name}}}`);

    for (const usedVar of usedVariables) {
      if (!definedVariables.includes(usedVar)) {
        errors.push(`Variable ${usedVar} used in structure but not defined`);
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * 合并多个模板
   */
  static mergeTemplates(templates: AdvancedPromptTemplate[], separator: string = ', '): string {
    const results: string[] = [];

    for (const template of templates) {
      // 使用模板的示例或空对象
      try {
        const filled = this.fillTemplate(template, {});
        if (filled) results.push(filled);
      } catch (error) {
        // 跳过无法填充的模板
        continue;
      }
    }

    return results.join(separator);
  }

  /**
   * 获取模板建议
   */
  static suggestTemplates(context: {
    hasCharacter?: boolean;
    hasScene?: boolean;
    hasAction?: boolean;
    hasCamera?: boolean;
  }): AdvancedPromptTemplate[] {
    const suggestions: AdvancedPromptTemplate[] = [];

    if (context.hasCharacter) {
      suggestions.push(this.TEMPLATES.characterIntroduction);
    }

    if (context.hasScene) {
      suggestions.push(this.TEMPLATES.sceneEstablishment);
    }

    if (context.hasAction) {
      suggestions.push(this.TEMPLATES.actionSequence);
    }

    if (context.hasCamera) {
      suggestions.push(this.TEMPLATES.cameraMovement);
    }

    // 如果有多个元素，建议使用完整场景模板
    const elementCount = Object.values(context).filter(Boolean).length;
    if (elementCount >= 2) {
      suggestions.push(this.TEMPLATES.completeScene);
    }

    return suggestions;
  }
}

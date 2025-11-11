import axios from 'axios';
import { GPTOptimizationResult } from '../types/prompt';
import { createError } from '../middleware/errorHandler';
import logger from '../utils/logger';

/**
 * ChatGPT集成优化器
 * 使用GPT-4进行深度Prompt优化
 */
class GPTOptimizerService {
  private apiKey: string;
  private model: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || '';
    this.model = process.env.OPENAI_MODEL || 'gpt-4-turbo';
    this.apiUrl = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * 使用ChatGPT优化Prompt
   */
  async enhance(
    basePrompt: string,
    context: {
      segmentId: string;
      totalSegments: number;
      sceneType: string;
      previousSegmentEnding?: any;
      characterSignatureFeatures?: string;
    }
  ): Promise<GPTOptimizationResult> {
    try {
      if (!this.apiKey) {
        logger.warn('OpenAI API key not configured, skipping GPT optimization');
        return {
          optimizedPrompt: basePrompt,
          changes: ['GPT optimization skipped - API key not configured'],
          consistencyScore: 7,
          suggestions: ['Configure OPENAI_API_KEY to enable GPT optimization'],
        };
      }

      logger.info('Enhancing prompt with GPT', { segmentId: context.segmentId });

      const systemPrompt = this.buildSystemPrompt();
      const userPrompt = this.buildUserPrompt(basePrompt, context);

      const response = await this.callGPT(systemPrompt, userPrompt);

      logger.info('Prompt enhanced successfully', { segmentId: context.segmentId });
      return response;
    } catch (error: any) {
      logger.error('Failed to enhance prompt with GPT', error);
      // 如果GPT失败，返回原始prompt
      return {
        optimizedPrompt: basePrompt,
        changes: ['GPT optimization failed, using original prompt'],
        consistencyScore: 7,
        suggestions: [],
      };
    }
  }

  /**
   * 构建系统提示
   */
  private buildSystemPrompt(): string {
    return `You are an expert prompt engineer specializing in video generation AI (Sora).

Your task: Optimize prompts for maximum consistency and quality in sequential video generation.

Key principles:
1. **Consistency First**: Ensure character and scene descriptions remain identical across segments
2. **Precision**: Use specific, visual language that AI can interpret unambiguously
3. **Conciseness**: Remove redundancy while keeping critical details
4. **Prioritization**: Place most important features at the beginning
5. **Continuity**: Emphasize connection points between sequential segments

Optimization rules:
- Keep character signature features verbatim in every prompt
- Use concrete visual descriptors over abstract concepts
- Specify lighting and color tones precisely
- Include camera technical terms when relevant
- Maintain consistent art style references
- Add temporal markers for continuity

Output format (JSON):
{
  "optimized_prompt": "your enhanced prompt",
  "changes": ["list of key changes made"],
  "consistency_score": 0-10,
  "suggestions": ["additional recommendations"]
}`;
  }

  /**
   * 构建用户提示
   */
  private buildUserPrompt(basePrompt: string, context: any): string {
    return `Optimize this video generation prompt:

BASE PROMPT:
${basePrompt}

CONTEXT:
- Segment: ${context.segmentId} of ${context.totalSegments}
- Scene type: ${context.sceneType}
${context.previousSegmentEnding ? `- Previous segment ending: ${JSON.stringify(context.previousSegmentEnding)}` : ''}
${context.characterSignatureFeatures ? `- Character signature features (MUST preserve): ${context.characterSignatureFeatures}` : ''}

REQUIREMENTS:
1. Maintain 100% consistency with character signature features
2. Ensure smooth transition from previous segment
3. Optimize for Sora's interpretation (visual, specific language)
4. Keep length between 150-300 words
5. Prioritize critical visual elements

Please optimize while preserving essential consistency anchors.`;
  }

  /**
   * 调用ChatGPT API
   */
  private async callGPT(systemPrompt: string, userPrompt: string): Promise<GPTOptimizationResult> {
    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: this.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.3, // 较低温度保证一致性
          response_format: { type: 'json_object' },
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        }
      );

      const result = JSON.parse(response.data.choices[0].message.content);

      return {
        optimizedPrompt: result.optimized_prompt,
        changes: result.changes || [],
        consistencyScore: result.consistency_score || 7,
        suggestions: result.suggestions || [],
      };
    } catch (error: any) {
      if (error.response) {
        logger.error('OpenAI API error', {
          status: error.response.status,
          data: error.response.data,
        });
      }
      throw error;
    }
  }

  /**
   * 批量优化（带延迟避免限流）
   */
  async batchOptimize(
    prompts: Array<{ prompt: string; context: any }>
  ): Promise<GPTOptimizationResult[]> {
    const results: GPTOptimizationResult[] = [];

    for (let i = 0; i < prompts.length; i++) {
      const { prompt, context } = prompts[i];

      try {
        const optimized = await this.enhance(prompt, context);
        results.push(optimized);

        // 避免API限流，添加延迟
        if (i < prompts.length - 1) {
          await this.sleep(500);
        }
      } catch (error) {
        logger.error(`Failed to optimize prompt ${i}`, error);
        // 失败时使用原始prompt
        results.push({
          optimizedPrompt: prompt,
          changes: ['Optimization failed'],
          consistencyScore: 7,
          suggestions: [],
        });
      }
    }

    return results;
  }

  /**
   * 睡眠函数
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * 检查API密钥是否配置
   */
  isConfigured(): boolean {
    return !!this.apiKey && this.apiKey.length > 0;
  }
}

export default new GPTOptimizerService();

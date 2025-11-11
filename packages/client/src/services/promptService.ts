import apiClient from './api';
import type { GeneratedPrompt } from '../types';

class PromptService {
  async generatePrompt(data: {
    segmentId: string;
    sceneDescription: string;
    characters: string[];
    actions: string[];
    cameraAngle?: string;
    duration: number;
  }) {
    return apiClient.post<GeneratedPrompt>('/prompts/generate', data);
  }

  async batchGeneratePrompts(data: { segments: any[] }) {
    return apiClient.post<{ prompts: GeneratedPrompt[] }>('/prompts/batch-generate', data);
  }

  async optimizePrompt(data: { prompt: string; context: any }) {
    return apiClient.post<{
      optimizedPrompt: string;
      changes: string[];
      consistencyScore: number;
      suggestions: string[];
    }>('/prompts/optimize', data);
  }

  async validateConsistency(data: { prompts: string[] }) {
    return apiClient.post<{
      valid: boolean;
      issues: any[];
      score: number;
    }>('/prompts/validate-consistency', data);
  }
}

export default new PromptService();

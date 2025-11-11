/**
 * Prompt 生成器 API 服务
 */

import axios from 'axios';
import type {
  AutoGenerationResult,
  GuidedSession,
  GuidedGenerationResult,
  AutoGenerateRequest,
  StartGuidedSessionRequest,
  SubmitAnswerRequest,
  GeneratePromptRequest
} from '../types/promptGenerator';

const API_BASE = '/api/prompt-generator';

export const promptGeneratorAPI = {
  /**
   * 自动生成 Prompt
   */
  async autoGenerate(input: string): Promise<AutoGenerationResult> {
    const response = await axios.post<AutoGenerationResult>(
      `${API_BASE}/auto`,
      { input } as AutoGenerateRequest
    );
    return response.data;
  },

  /**
   * 开始填空式生成会话
   */
  async startGuidedSession(input: string): Promise<GuidedSession> {
    const response = await axios.post<GuidedSession>(
      `${API_BASE}/guided/start`,
      { input } as StartGuidedSessionRequest
    );
    return response.data;
  },

  /**
   * 获取当前步骤
   */
  async getCurrentStep(sessionId: string) {
    const response = await axios.get(`${API_BASE}/guided/step/${sessionId}`);
    return response.data;
  },

  /**
   * 提交填空答案
   */
  async submitAnswer(sessionId: string, answer: string) {
    const response = await axios.post(
      `${API_BASE}/guided/answer`,
      { sessionId, answer } as SubmitAnswerRequest
    );
    return response.data;
  },

  /**
   * 跳过当前步骤
   */
  async skipStep(sessionId: string) {
    const response = await axios.post(`${API_BASE}/guided/skip`, {
      sessionId
    });
    return response.data;
  },

  /**
   * 生成最终 Prompt
   */
  async generatePrompt(sessionId: string): Promise<GuidedGenerationResult> {
    const response = await axios.post<GuidedGenerationResult>(
      `${API_BASE}/guided/generate`,
      { sessionId } as GeneratePromptRequest
    );
    return response.data;
  },

  /**
   * 获取会话摘要
   */
  async getSessionSummary(sessionId: string) {
    const response = await axios.get(`${API_BASE}/guided/summary/${sessionId}`);
    return response.data;
  }
};

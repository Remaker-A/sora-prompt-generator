/**
 * Prompt API 服务
 * 处理所有与 Prompt 构建相关的 API 请求
 */

import axios, { AxiosInstance } from 'axios';
import type {
  ApiResponse,
  StartSessionResponse,
  SelectModeResponse,
  SubmitAnswerResponse,
  GeneratePromptResponse,
  ProgressInfo
} from '../types/prompt';

// 创建 axios 实例
const createApiClient = (): AxiosInstance => {
  const baseURL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:3001';
  
  const client = axios.create({
    baseURL: `${baseURL}/api/v1/prompts/interactive`,
    headers: {
      'Content-Type': 'application/json'
    },
    timeout: 10000
  });

  // 请求拦截器
  client.interceptors.request.use(
    (config) => {
      // 可以在这里添加认证 token
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      console.error('Request error:', error);
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  client.interceptors.response.use(
    (response) => response.data,
    (error) => {
      const message = error.response?.data?.message || error.message || '请求失败';
      console.error('Response error:', message);
      return Promise.reject(new Error(message));
    }
  );

  return client;
};

const apiClient = createApiClient();

/**
 * Prompt API 服务对象
 */
export const promptAPI = {
  /**
   * 开始新的 Prompt 构建会话
   */
  startSession: async (userInput: string): Promise<ApiResponse<StartSessionResponse>> => {
    return apiClient.post('/start', { userInput });
  },

  /**
   * 选择输入模式
   */
  selectInputMode: async (
    sessionId: string,
    inputMode: string
  ): Promise<ApiResponse<SelectModeResponse>> => {
    return apiClient.post('/select-input-mode', { sessionId, inputMode });
  },

  /**
   * 提交答案
   */
  submitAnswer: async (
    sessionId: string,
    answer: string | string[]
  ): Promise<ApiResponse<SubmitAnswerResponse>> => {
    return apiClient.post('/submit-answer', { sessionId, answer });
  },

  /**
   * 返回上一步（仅分层模式）
   */
  goBack: async (sessionId: string): Promise<ApiResponse<any>> => {
    return apiClient.post('/go-back', { sessionId });
  },

  /**
   * 跳过当前步骤
   */
  skipStep: async (sessionId: string): Promise<ApiResponse<any>> => {
    return apiClient.post('/skip-step', { sessionId });
  },

  /**
   * 获取当前进度
   */
  getProgress: async (sessionId: string): Promise<ApiResponse<ProgressInfo>> => {
    return apiClient.get(`/progress/${sessionId}`);
  },

  /**
   * 选择生成模式
   */
  selectGenerationMode: async (
    sessionId: string,
    generationMode: string
  ): Promise<ApiResponse<any>> => {
    return apiClient.post('/select-generation-mode', { sessionId, generationMode });
  },

  /**
   * 生成最终 Prompt
   */
  generatePrompt: async (sessionId: string): Promise<ApiResponse<GeneratePromptResponse>> => {
    return apiClient.post('/generate', { sessionId });
  },

  /**
   * 获取会话状态
   */
  getSessionStatus: async (sessionId: string): Promise<ApiResponse<any>> => {
    return apiClient.get(`/status/${sessionId}`);
  },

  /**
   * 取消会话
   */
  cancelSession: async (sessionId: string): Promise<ApiResponse<any>> => {
    return apiClient.delete(`/session/${sessionId}`);
  },

  /**
   * 自动生成 Prompt（新功能）
   */
  autoGenerate: async (userInput: string): Promise<ApiResponse<any>> => {
    try {
      // TODO: 实现实际的自动生成 API 调用
      // 目前返回模拟数据
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            data: {
              analysis: {
                detectedElements: ['角色', '场景', '氛围'],
                autoFilledDimensions: ['光照', '镜头运动'],
                confidence: 0.85
              },
              prompt: `基于输入"${userInput}"生成的完整 Prompt...`,
              metadata: {
                wordCount: 50,
                characterCount: 200,
                quality: 0.9
              }
            }
          });
        }, 1500);
      });
    } catch (error: any) {
      throw new Error(error.message || '自动生成失败');
    }
  },

  /**
   * 获取示例场景（新功能）
   */
  getExamples: async (): Promise<ApiResponse<{ examples: string[] }>> => {
    try {
      // TODO: 从后端获取示例
      // 目前返回本地示例
      return Promise.resolve({
        success: true,
        data: {
          examples: [
            '一个穿着红色连衣裙的女孩在雨中撑着透明雨伞漫步，背景是霓虹灯闪烁的东京街头，画面温馨唯美',
            '日落时分，一位老人坐在海边的长椅上，远处海鸥飞过，金色的阳光洒在海面上，氛围宁静祥和',
            '未来科技城市，飞行汽车穿梭在摩天大楼之间，全息广告牌闪烁，赛博朋克风格，夜景，霓虹灯效果',
            '春天的樱花树下，一对情侣手牵手漫步，花瓣随风飘落，阳光透过树叶洒下斑驳的光影',
            '宇航员在月球表面行走，地球在远处升起，星空璀璨，科幻感十足，4K高清画质'
          ]
        }
      });
    } catch (error: any) {
      throw new Error(error.message || '获取示例失败');
    }
  }
};

export default promptAPI;

import apiClient from './api';
import type { GenerationTask, QueueStatus } from '../types';

class GenerationService {
  async createTask(data: {
    projectId: string;
    segmentId: string;
    prompt: string;
    mode: 'api' | 'manual';
  }) {
    return apiClient.post<GenerationTask>('/generation/tasks', data);
  }

  async getTaskStatus(taskId: string) {
    return apiClient.get<GenerationTask>(`/generation/tasks/${taskId}`);
  }

  async retryTask(taskId: string) {
    return apiClient.post<GenerationTask>(`/generation/tasks/${taskId}/retry`);
  }

  async cancelTask(taskId: string) {
    return apiClient.delete(`/generation/tasks/${taskId}`);
  }

  async uploadVideo(taskId: string, videoFile: File, metadata?: any) {
    const formData = new FormData();
    formData.append('taskId', taskId);
    formData.append('video', videoFile);
    if (metadata) {
      formData.append('metadata', JSON.stringify(metadata));
    }
    return apiClient.upload('/generation/upload', formData);
  }

  async exportPrompt(taskId: string) {
    return apiClient.get<{
      taskId: string;
      prompt: string;
      suggestedSettings: any;
      uploadInstructions: string;
    }>(`/generation/export-prompt/${taskId}`);
  }

  async getQueueStatus() {
    return apiClient.get<QueueStatus>('/generation/queue/status');
  }
}

export default new GenerationService();

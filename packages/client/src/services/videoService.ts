import apiClient from './api';
import type { TransitionType, ExportOptions } from '../types';

class VideoService {
  async concatenateVideos(data: {
    segmentIds: string[];
    transitions?: any[];
  }) {
    return apiClient.post('/video/concatenate', data);
  }

  async addTransition(data: {
    segment1Id: string;
    segment2Id: string;
    transitionType: TransitionType;
    duration: number;
  }) {
    return apiClient.post('/video/add-transition', data);
  }

  async trimVideo(data: {
    segmentId: string;
    startTime: number;
    endTime: number;
  }) {
    return apiClient.post('/video/trim', data);
  }

  async exportVideo(data: {
    projectId: string;
    options: ExportOptions;
  }) {
    return apiClient.post('/video/export', data);
  }

  async getPreview(segmentId: string) {
    return apiClient.get(`/video/preview/${segmentId}`);
  }

  async downloadVideo(exportId: string) {
    return apiClient.get(`/video/download/${exportId}`);
  }
}

export default new VideoService();

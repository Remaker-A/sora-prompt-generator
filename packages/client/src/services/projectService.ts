import apiClient from './api';
import type {
  Project,
  CharacterProfile,
  SceneProfile,
  ScriptSegment,
} from '../types';

export type { Project };

class ProjectService {
  // 项目管理
  async getProjects(page: number = 1, limit: number = 20) {
    return apiClient.get<Project[]>(`/projects?page=${page}&limit=${limit}`);
  }

  async getProject(id: string) {
    return apiClient.get<Project>(`/projects/${id}`);
  }

  async createProject(data: {
    name: string;
    description?: string;
    settings?: Partial<Project['settings']>;
  }) {
    return apiClient.post<Project>('/projects', data);
  }

  async updateProject(id: string, data: Partial<Project>) {
    return apiClient.put<Project>(`/projects/${id}`, data);
  }

  async deleteProject(id: string) {
    return apiClient.delete(`/projects/${id}`);
  }

  async getProjectVersions(id: string) {
    return apiClient.get(`/projects/${id}/versions`);
  }

  // 角色管理
  async createCharacter(projectId: string, data: Omit<CharacterProfile, 'id' | 'projectId' | 'createdAt'>) {
    return apiClient.post<CharacterProfile>(`/projects/${projectId}/characters`, data);
  }

  async updateCharacter(projectId: string, characterId: string, data: Partial<CharacterProfile>) {
    return apiClient.put<CharacterProfile>(`/projects/${projectId}/characters/${characterId}`, data);
  }

  async deleteCharacter(projectId: string, characterId: string) {
    return apiClient.delete(`/projects/${projectId}/characters/${characterId}`);
  }

  // 场景管理
  async createScene(projectId: string, data: Omit<SceneProfile, 'id' | 'projectId' | 'createdAt'>) {
    return apiClient.post<SceneProfile>(`/projects/${projectId}/scenes`, data);
  }

  async updateScene(projectId: string, sceneId: string, data: Partial<SceneProfile>) {
    return apiClient.put<SceneProfile>(`/projects/${projectId}/scenes/${sceneId}`, data);
  }

  async deleteScene(projectId: string, sceneId: string) {
    return apiClient.delete(`/projects/${projectId}/scenes/${sceneId}`);
  }

  // 剧本管理
  async createScriptSegment(projectId: string, data: Omit<ScriptSegment, 'id' | 'projectId' | 'createdAt'>) {
    return apiClient.post<ScriptSegment>(`/projects/${projectId}/script`, data);
  }

  async updateScriptSegment(projectId: string, segmentId: string, data: Partial<ScriptSegment>) {
    return apiClient.put<ScriptSegment>(`/projects/${projectId}/script/${segmentId}`, data);
  }

  async deleteScriptSegment(projectId: string, segmentId: string) {
    return apiClient.delete(`/projects/${projectId}/script/${segmentId}`);
  }

  async reorderScriptSegments(projectId: string, order: string[]) {
    return apiClient.put(`/projects/${projectId}/script/reorder`, { order });
  }
}

export default new ProjectService();

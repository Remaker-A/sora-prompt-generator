import SceneProfileModel, { SceneProfile } from '../models/SceneProfile';
import ProjectModel from '../models/Project';
import { createError } from '../middleware/errorHandler';
import logger from '../utils/logger';

class SceneService {
  /**
   * 获取项目的所有场景
   */
  async getScenesByProject(projectId: string): Promise<SceneProfile[]> {
    try {
      // 验证项目存在
      const project = await ProjectModel.findById(projectId);
      if (!project) {
        throw createError('Project not found', 404);
      }

      logger.info('Fetching scenes for project', { projectId });
      return await SceneProfileModel.getByProjectId(projectId);
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch scenes', error);
      throw createError('Failed to fetch scenes', 500);
    }
  }

  /**
   * 获取场景详情
   */
  async getSceneById(id: string): Promise<SceneProfile> {
    try {
      const scene = await SceneProfileModel.findById(id);
      if (!scene) {
        throw createError('Scene not found', 404);
      }
      return scene;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch scene', error);
      throw createError('Failed to fetch scene', 500);
    }
  }

  /**
   * 创建场景
   */
  async createScene(data: {
    projectId: string;
    name: string;
    environment: any;
    visualStyle: any;
    consistencyKeywords?: string[];
    referenceImages?: string[];
  }): Promise<SceneProfile> {
    try {
      // 验证项目存在
      const project = await ProjectModel.findById(data.projectId);
      if (!project) {
        throw createError('Project not found', 404);
      }

      // 验证场景名称
      if (!data.name || data.name.trim().length === 0) {
        throw createError('Scene name is required', 400);
      }

      // 检查名称唯一性
      const isUnique = await SceneProfileModel.isNameUnique(data.projectId, data.name);
      if (!isUnique) {
        throw createError('Scene name already exists in this project', 400);
      }

      // 验证环境和视觉风格数据
      if (!data.environment || typeof data.environment !== 'object') {
        throw createError('Scene environment is required', 400);
      }

      if (!data.visualStyle || typeof data.visualStyle !== 'object') {
        throw createError('Scene visual style is required', 400);
      }

      logger.info('Creating scene', { projectId: data.projectId, name: data.name });
      const scene = await SceneProfileModel.createScene(data);

      logger.info('Scene created successfully', { sceneId: scene.id });
      return scene;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to create scene', error);
      throw createError('Failed to create scene', 500);
    }
  }

  /**
   * 更新场景
   */
  async updateScene(
    id: string,
    data: {
      name?: string;
      environment?: any;
      visual_style?: any;
      consistency_keywords?: string[];
      reference_images?: string[];
    }
  ): Promise<SceneProfile> {
    try {
      const scene = await SceneProfileModel.findById(id);
      if (!scene) {
        throw createError('Scene not found', 404);
      }

      // 如果更新名称，检查唯一性
      if (data.name && data.name !== scene.name) {
        const isUnique = await SceneProfileModel.isNameUnique(
          scene.project_id,
          data.name,
          id
        );
        if (!isUnique) {
          throw createError('Scene name already exists in this project', 400);
        }
      }

      logger.info('Updating scene', { sceneId: id });
      const updatedScene = await SceneProfileModel.updateScene(id, data);

      if (!updatedScene) {
        throw createError('Failed to update scene', 500);
      }

      return updatedScene;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to update scene', error);
      throw createError('Failed to update scene', 500);
    }
  }

  /**
   * 删除场景
   */
  async deleteScene(id: string): Promise<boolean> {
    try {
      const scene = await SceneProfileModel.findById(id);
      if (!scene) {
        throw createError('Scene not found', 404);
      }

      logger.info('Deleting scene', { sceneId: id });
      const deleted = await SceneProfileModel.delete(id);

      if (!deleted) {
        throw createError('Failed to delete scene', 500);
      }

      logger.info('Scene deleted successfully', { sceneId: id });
      return true;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to delete scene', error);
      throw createError('Failed to delete scene', 500);
    }
  }
}

export default new SceneService();

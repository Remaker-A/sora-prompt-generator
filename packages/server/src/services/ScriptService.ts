import ScriptSegmentModel, { ScriptSegment } from '../models/ScriptSegment';
import ProjectModel from '../models/Project';
import SceneProfileModel from '../models/SceneProfile';
import CharacterProfileModel from '../models/CharacterProfile';
import { createError } from '../middleware/errorHandler';
import logger from '../utils/logger';

class ScriptService {
  /**
   * 获取项目的所有剧本片段
   */
  async getScriptByProject(projectId: string): Promise<ScriptSegment[]> {
    try {
      // 验证项目存在
      const project = await ProjectModel.findById(projectId);
      if (!project) {
        throw createError('Project not found', 404);
      }

      logger.info('Fetching script segments for project', { projectId });
      return await ScriptSegmentModel.getByProjectId(projectId);
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch script segments', error);
      throw createError('Failed to fetch script segments', 500);
    }
  }

  /**
   * 获取剧本片段详情（含角色信息）
   */
  async getSegmentById(id: string): Promise<ScriptSegment & { characterIds: string[] }> {
    try {
      const segment = await ScriptSegmentModel.findById(id);
      if (!segment) {
        throw createError('Script segment not found', 404);
      }

      const characterIds = await ScriptSegmentModel.getCharacters(id);

      return {
        ...segment,
        characterIds,
      };
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch script segment', error);
      throw createError('Failed to fetch script segment', 500);
    }
  }

  /**
   * 创建剧本片段
   */
  async createSegment(data: {
    projectId: string;
    sceneId?: string;
    description: string;
    dialogue?: string;
    duration: number;
    characterIds?: string[];
  }): Promise<ScriptSegment> {
    try {
      // 验证项目存在
      const project = await ProjectModel.findById(data.projectId);
      if (!project) {
        throw createError('Project not found', 404);
      }

      // 验证场景存在（如果提供）
      if (data.sceneId) {
        const scene = await SceneProfileModel.findById(data.sceneId);
        if (!scene || scene.project_id !== data.projectId) {
          throw createError('Scene not found or does not belong to this project', 400);
        }
      }

      // 验证角色存在（如果提供）
      if (data.characterIds && data.characterIds.length > 0) {
        for (const charId of data.characterIds) {
          const character = await CharacterProfileModel.findById(charId);
          if (!character || character.project_id !== data.projectId) {
            throw createError(
              `Character ${charId} not found or does not belong to this project`,
              400
            );
          }
        }
      }

      // 验证必填字段
      if (!data.description || data.description.trim().length === 0) {
        throw createError('Description is required', 400);
      }

      if (!data.duration || data.duration <= 0) {
        throw createError('Duration must be greater than 0', 400);
      }

      if (data.duration > 10) {
        throw createError('Duration cannot exceed 10 seconds (Sora2 limit)', 400);
      }

      logger.info('Creating script segment', { projectId: data.projectId });
      const segment = await ScriptSegmentModel.createSegment(data);

      logger.info('Script segment created successfully', { segmentId: segment.id });
      return segment;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to create script segment', error);
      throw createError('Failed to create script segment', 500);
    }
  }

  /**
   * 更新剧本片段
   */
  async updateSegment(
    id: string,
    data: {
      sceneId?: string;
      description?: string;
      dialogue?: string;
      duration?: number;
      prompt?: string;
    }
  ): Promise<ScriptSegment> {
    try {
      const segment = await ScriptSegmentModel.findById(id);
      if (!segment) {
        throw createError('Script segment not found', 404);
      }

      // 验证场景（如果更新）
      if (data.sceneId) {
        const scene = await SceneProfileModel.findById(data.sceneId);
        if (!scene || scene.project_id !== segment.project_id) {
          throw createError('Scene not found or does not belong to this project', 400);
        }
      }

      // 验证时长
      if (data.duration !== undefined) {
        if (data.duration <= 0) {
          throw createError('Duration must be greater than 0', 400);
        }
        if (data.duration > 10) {
          throw createError('Duration cannot exceed 10 seconds (Sora2 limit)', 400);
        }
      }

      logger.info('Updating script segment', { segmentId: id });
      const updatedSegment = await ScriptSegmentModel.update(id, data as any);

      if (!updatedSegment) {
        throw createError('Failed to update script segment', 500);
      }

      return updatedSegment;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to update script segment', error);
      throw createError('Failed to update script segment', 500);
    }
  }

  /**
   * 删除剧本片段
   */
  async deleteSegment(id: string): Promise<boolean> {
    try {
      const segment = await ScriptSegmentModel.findById(id);
      if (!segment) {
        throw createError('Script segment not found', 404);
      }

      logger.info('Deleting script segment', { segmentId: id });
      const deleted = await ScriptSegmentModel.deleteAndReorder(id, segment.project_id);

      if (!deleted) {
        throw createError('Failed to delete script segment', 500);
      }

      logger.info('Script segment deleted successfully', { segmentId: id });
      return true;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to delete script segment', error);
      throw createError('Failed to delete script segment', 500);
    }
  }

  /**
   * 重新排序剧本片段
   */
  async reorderSegments(projectId: string, segmentIds: string[]): Promise<boolean> {
    try {
      // 验证项目存在
      const project = await ProjectModel.findById(projectId);
      if (!project) {
        throw createError('Project not found', 404);
      }

      // 验证所有片段都属于该项目
      const segments = await ScriptSegmentModel.getByProjectId(projectId);
      const projectSegmentIds = new Set(segments.map((s) => s.id));

      for (const segmentId of segmentIds) {
        if (!projectSegmentIds.has(segmentId)) {
          throw createError(`Segment ${segmentId} does not belong to this project`, 400);
        }
      }

      // 检查是否所有片段都包含在新顺序中
      if (segmentIds.length !== segments.length) {
        throw createError('All segments must be included in the new order', 400);
      }

      logger.info('Reordering script segments', { projectId, count: segmentIds.length });
      await ScriptSegmentModel.reorder(projectId, segmentIds);

      logger.info('Script segments reordered successfully', { projectId });
      return true;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to reorder script segments', error);
      throw createError('Failed to reorder script segments', 500);
    }
  }
}

export default new ScriptService();

import ProjectModel, { Project, ProjectSettings } from '../models/Project';
import CharacterProfileModel from '../models/CharacterProfile';
import SceneProfileModel from '../models/SceneProfile';
import ScriptSegmentModel from '../models/ScriptSegment';
import { createError } from '../middleware/errorHandler';
import logger from '../utils/logger';

class ProjectService {
  /**
   * 获取项目列表
   */
  async getProjects(page: number = 1, limit: number = 20) {
    try {
      logger.info('Fetching projects', { page, limit });
      return await ProjectModel.getProjects(page, limit);
    } catch (error) {
      logger.error('Failed to fetch projects', error);
      throw createError('Failed to fetch projects', 500);
    }
  }

  /**
   * 获取项目详情
   */
  async getProjectById(id: string) {
    try {
      const project = await ProjectModel.findById(id);
      if (!project) {
        throw createError('Project not found', 404);
      }

      // 获取关联数据
      const [characters, scenes, scriptSegments] = await Promise.all([
        CharacterProfileModel.getByProjectId(id),
        SceneProfileModel.getByProjectId(id),
        ScriptSegmentModel.getByProjectId(id),
      ]);

      return {
        ...project,
        characters,
        scenes,
        scriptSegments,
      };
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch project', error);
      throw createError('Failed to fetch project', 500);
    }
  }

  /**
   * 创建项目
   */
  async createProject(data: {
    name: string;
    description?: string;
    settings?: Partial<ProjectSettings>;
  }) {
    try {
      // 验证项目名称
      if (!data.name || data.name.trim().length === 0) {
        throw createError('Project name is required', 400);
      }

      if (data.name.length > 255) {
        throw createError('Project name is too long (max 255 characters)', 400);
      }

      logger.info('Creating project', { name: data.name });
      const project = await ProjectModel.createProject(data);

      logger.info('Project created successfully', { projectId: project.id });
      return project;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to create project', error);
      throw createError('Failed to create project', 500);
    }
  }

  /**
   * 更新项目
   */
  async updateProject(
    id: string,
    data: {
      name?: string;
      description?: string;
      settings?: Partial<ProjectSettings>;
    }
  ) {
    try {
      const project = await ProjectModel.findById(id);
      if (!project) {
        throw createError('Project not found', 404);
      }

      // 验证更新数据
      if (data.name !== undefined) {
        if (data.name.trim().length === 0) {
          throw createError('Project name cannot be empty', 400);
        }
        if (data.name.length > 255) {
          throw createError('Project name is too long (max 255 characters)', 400);
        }
      }

      // 合并设置
      const updateData: any = {};
      if (data.name !== undefined) updateData.name = data.name;
      if (data.description !== undefined) updateData.description = data.description;
      if (data.settings) {
        updateData.settings = {
          ...project.settings,
          ...data.settings,
        };
      }

      logger.info('Updating project', { projectId: id });
      const updatedProject = await ProjectModel.update(id, updateData);

      return updatedProject;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to update project', error);
      throw createError('Failed to update project', 500);
    }
  }

  /**
   * 删除项目
   */
  async deleteProject(id: string) {
    try {
      const project = await ProjectModel.findById(id);
      if (!project) {
        throw createError('Project not found', 404);
      }

      logger.info('Deleting project', { projectId: id });
      const deleted = await ProjectModel.delete(id);

      if (!deleted) {
        throw createError('Failed to delete project', 500);
      }

      logger.info('Project deleted successfully', { projectId: id });
      return true;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to delete project', error);
      throw createError('Failed to delete project', 500);
    }
  }

  /**
   * 获取项目统计信息
   */
  async getProjectStats(id: string) {
    try {
      const project = await ProjectModel.findById(id);
      if (!project) {
        throw createError('Project not found', 404);
      }

      const stats = await ProjectModel.getProjectStats(id);
      return stats;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch project stats', error);
      throw createError('Failed to fetch project stats', 500);
    }
  }

  /**
   * 更新项目元数据
   */
  async updateProjectMetadata(id: string, metadata: any) {
    try {
      const project = await ProjectModel.findById(id);
      if (!project) {
        throw createError('Project not found', 404);
      }

      logger.info('Updating project metadata', { projectId: id });
      const updatedProject = await ProjectModel.updateMetadata(id, metadata);

      return updatedProject;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to update project metadata', error);
      throw createError('Failed to update project metadata', 500);
    }
  }
}

export default new ProjectService();

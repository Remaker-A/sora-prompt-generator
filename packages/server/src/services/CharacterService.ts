import CharacterProfileModel, { CharacterProfile } from '../models/CharacterProfile';
import ProjectModel from '../models/Project';
import { createError } from '../middleware/errorHandler';
import logger from '../utils/logger';

class CharacterService {
  /**
   * 获取项目的所有角色
   */
  async getCharactersByProject(projectId: string): Promise<CharacterProfile[]> {
    try {
      // 验证项目存在
      const project = await ProjectModel.findById(projectId);
      if (!project) {
        throw createError('Project not found', 404);
      }

      logger.info('Fetching characters for project', { projectId });
      return await CharacterProfileModel.getByProjectId(projectId);
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch characters', error);
      throw createError('Failed to fetch characters', 500);
    }
  }

  /**
   * 获取角色详情
   */
  async getCharacterById(id: string): Promise<CharacterProfile> {
    try {
      const character = await CharacterProfileModel.findById(id);
      if (!character) {
        throw createError('Character not found', 404);
      }
      return character;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to fetch character', error);
      throw createError('Failed to fetch character', 500);
    }
  }

  /**
   * 创建角色
   */
  async createCharacter(data: {
    projectId: string;
    name: string;
    appearance: any;
    personality?: string;
    consistencyKeywords?: string[];
    referenceImages?: string[];
  }): Promise<CharacterProfile> {
    try {
      // 验证项目存在
      const project = await ProjectModel.findById(data.projectId);
      if (!project) {
        throw createError('Project not found', 404);
      }

      // 验证角色名称
      if (!data.name || data.name.trim().length === 0) {
        throw createError('Character name is required', 400);
      }

      // 检查名称唯一性
      const isUnique = await CharacterProfileModel.isNameUnique(data.projectId, data.name);
      if (!isUnique) {
        throw createError('Character name already exists in this project', 400);
      }

      // 验证外貌数据
      if (!data.appearance || typeof data.appearance !== 'object') {
        throw createError('Character appearance is required', 400);
      }

      logger.info('Creating character', { projectId: data.projectId, name: data.name });
      const character = await CharacterProfileModel.createCharacter(data);

      logger.info('Character created successfully', { characterId: character.id });
      return character;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to create character', error);
      throw createError('Failed to create character', 500);
    }
  }

  /**
   * 更新角色
   */
  async updateCharacter(
    id: string,
    data: {
      name?: string;
      appearance?: any;
      personality?: string;
      consistencyKeywords?: string[];
      referenceImages?: string[];
    }
  ): Promise<CharacterProfile> {
    try {
      const character = await CharacterProfileModel.findById(id);
      if (!character) {
        throw createError('Character not found', 404);
      }

      // 如果更新名称，检查唯一性
      if (data.name && data.name !== character.name) {
        const isUnique = await CharacterProfileModel.isNameUnique(
          character.project_id,
          data.name,
          id
        );
        if (!isUnique) {
          throw createError('Character name already exists in this project', 400);
        }
      }

      logger.info('Updating character', { characterId: id });
      const updatedCharacter = await CharacterProfileModel.updateCharacter(id, data);

      if (!updatedCharacter) {
        throw createError('Failed to update character', 500);
      }

      return updatedCharacter;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to update character', error);
      throw createError('Failed to update character', 500);
    }
  }

  /**
   * 删除角色
   */
  async deleteCharacter(id: string): Promise<boolean> {
    try {
      const character = await CharacterProfileModel.findById(id);
      if (!character) {
        throw createError('Character not found', 404);
      }

      logger.info('Deleting character', { characterId: id });
      const deleted = await CharacterProfileModel.delete(id);

      if (!deleted) {
        throw createError('Failed to delete character', 500);
      }

      logger.info('Character deleted successfully', { characterId: id });
      return true;
    } catch (error: any) {
      if (error.statusCode) throw error;
      logger.error('Failed to delete character', error);
      throw createError('Failed to delete character', 500);
    }
  }
}

export default new CharacterService();

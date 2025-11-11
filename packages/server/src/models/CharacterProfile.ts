import { BaseModel } from './BaseModel';

export interface CharacterProfile {
  id: string;
  project_id: string;
  name: string;
  appearance: any; // JSONB
  personality?: string;
  consistency_keywords: string[];
  reference_images: string[];
  created_at: Date;
}

export class CharacterProfileModel extends BaseModel<CharacterProfile> {
  constructor() {
    super('character_profiles');
  }

  /**
   * 获取项目的所有角色
   */
  async getByProjectId(projectId: string): Promise<CharacterProfile[]> {
    return await this.findAll({ project_id: projectId } as any);
  }

  /**
   * 创建角色档案
   */
  async createCharacter(data: {
    projectId: string;
    name: string;
    appearance: any;
    personality?: string;
    consistencyKeywords?: string[];
    referenceImages?: string[];
  }): Promise<CharacterProfile> {
    return await this.create({
      project_id: data.projectId,
      name: data.name,
      appearance: data.appearance,
      personality: data.personality,
      consistency_keywords: data.consistencyKeywords || [],
      reference_images: data.referenceImages || [],
    } as any);
  }

  /**
   * 更新角色档案
   */
  async updateCharacter(
    id: string,
    data: Partial<Omit<CharacterProfile, 'id' | 'project_id' | 'created_at'>>
  ): Promise<CharacterProfile | null> {
    return await this.update(id, data);
  }

  /**
   * 检查角色名称是否在项目中唯一
   */
  async isNameUnique(projectId: string, name: string, excludeId?: string): Promise<boolean> {
    const query = excludeId
      ? `SELECT COUNT(*) FROM ${this.tableName} WHERE project_id = $1 AND name = $2 AND id != $3`
      : `SELECT COUNT(*) FROM ${this.tableName} WHERE project_id = $1 AND name = $2`;

    const params = excludeId ? [projectId, name, excludeId] : [projectId, name];
    const result = await this.db.query(query, params);
    return parseInt(result.rows[0].count, 10) === 0;
  }
}

export default new CharacterProfileModel();

import { BaseModel } from './BaseModel';

export interface SceneProfile {
  id: string;
  project_id: string;
  name: string;
  environment: any; // JSONB
  visual_style: any; // JSONB
  consistency_keywords: string[];
  reference_images: string[];
  created_at: Date;
}

export class SceneProfileModel extends BaseModel<SceneProfile> {
  constructor() {
    super('scene_profiles');
  }

  /**
   * 获取项目的所有场景
   */
  async getByProjectId(projectId: string): Promise<SceneProfile[]> {
    return await this.findAll({ project_id: projectId } as any);
  }

  /**
   * 创建场景档案
   */
  async createScene(data: {
    projectId: string;
    name: string;
    environment: any;
    visualStyle: any;
    consistencyKeywords?: string[];
    referenceImages?: string[];
  }): Promise<SceneProfile> {
    return await this.create({
      project_id: data.projectId,
      name: data.name,
      environment: data.environment,
      visual_style: data.visualStyle,
      consistency_keywords: data.consistencyKeywords || [],
      reference_images: data.referenceImages || [],
    } as any);
  }

  /**
   * 更新场景档案
   */
  async updateScene(
    id: string,
    data: Partial<Omit<SceneProfile, 'id' | 'project_id' | 'created_at'>>
  ): Promise<SceneProfile | null> {
    return await this.update(id, data);
  }

  /**
   * 检查场景名称是否在项目中唯一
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

export default new SceneProfileModel();

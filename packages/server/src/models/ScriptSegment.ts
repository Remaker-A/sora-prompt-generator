import { BaseModel } from './BaseModel';

export interface ScriptSegment {
  id: string;
  project_id: string;
  scene_id?: string;
  order_index: number;
  description: string;
  dialogue?: string;
  duration: number;
  prompt?: string;
  created_at: Date;
}

export class ScriptSegmentModel extends BaseModel<ScriptSegment> {
  constructor() {
    super('script_segments');
  }

  /**
   * 获取项目的所有剧本片段（按顺序）
   */
  async getByProjectId(projectId: string): Promise<ScriptSegment[]> {
    const query = `
      SELECT * FROM ${this.tableName}
      WHERE project_id = $1
      ORDER BY order_index ASC
    `;
    const result = await this.db.query(query, [projectId]);
    return result.rows;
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
    // 获取当前最大的order_index
    const maxOrderQuery = `
      SELECT COALESCE(MAX(order_index), -1) as max_order
      FROM ${this.tableName}
      WHERE project_id = $1
    `;
    const maxOrderResult = await this.db.query(maxOrderQuery, [data.projectId]);
    const nextOrder = maxOrderResult.rows[0].max_order + 1;

    // 创建片段
    const segment = await this.create({
      project_id: data.projectId,
      scene_id: data.sceneId,
      order_index: nextOrder,
      description: data.description,
      dialogue: data.dialogue,
      duration: data.duration,
    } as any);

    // 如果有角色，创建关联
    if (data.characterIds && data.characterIds.length > 0) {
      await this.addCharacters(segment.id, data.characterIds);
    }

    return segment;
  }

  /**
   * 添加角色到剧本片段
   */
  async addCharacters(segmentId: string, characterIds: string[]): Promise<void> {
    if (characterIds.length === 0) return;

    const values = characterIds
      .map((charId, index) => `($${index * 2 + 1}, $${index * 2 + 2})`)
      .join(', ');

    const params = characterIds.flatMap((charId) => [segmentId, charId]);

    const query = `
      INSERT INTO script_segment_characters (script_segment_id, character_id)
      VALUES ${values}
      ON CONFLICT DO NOTHING
    `;

    await this.db.query(query, params);
  }

  /**
   * 获取片段的角色
   */
  async getCharacters(segmentId: string): Promise<string[]> {
    const query = `
      SELECT character_id
      FROM script_segment_characters
      WHERE script_segment_id = $1
    `;
    const result = await this.db.query(query, [segmentId]);
    return result.rows.map((row) => row.character_id);
  }

  /**
   * 重新排序片段
   */
  async reorder(projectId: string, segmentIds: string[]): Promise<void> {
    await this.transaction(async (client) => {
      for (let i = 0; i < segmentIds.length; i++) {
        await client.query(
          `UPDATE ${this.tableName} SET order_index = $1 WHERE id = $2 AND project_id = $3`,
          [i, segmentIds[i], projectId]
        );
      }
    });
  }

  /**
   * 删除片段并重新排序
   */
  async deleteAndReorder(id: string, projectId: string): Promise<boolean> {
    return await this.transaction(async (client) => {
      // 获取要删除的片段的order_index
      const segmentResult = await client.query(
        `SELECT order_index FROM ${this.tableName} WHERE id = $1`,
        [id]
      );

      if (segmentResult.rows.length === 0) return false;

      const deletedOrder = segmentResult.rows[0].order_index;

      // 删除片段
      await client.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);

      // 更新后续片段的order_index
      await client.query(
        `UPDATE ${this.tableName} 
         SET order_index = order_index - 1 
         WHERE project_id = $1 AND order_index > $2`,
        [projectId, deletedOrder]
      );

      return true;
    });
  }
}

export default new ScriptSegmentModel();

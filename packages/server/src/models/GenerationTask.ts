import { BaseModel } from './BaseModel';

export type TaskStatus =
  | 'pending'
  | 'queued'
  | 'generating'
  | 'waiting_upload'
  | 'completed'
  | 'failed'
  | 'cancelled';

export type GenerationMode = 'api' | 'manual';

export interface GenerationTask {
  id: string;
  project_id: string;
  script_segment_id: string;
  video_segment_id?: string;
  prompt: string;
  mode: GenerationMode;
  status: TaskStatus;
  priority: number;
  retry_count: number;
  max_retries: number;
  error_info?: any;
  created_at: Date;
  updated_at: Date;
}

export class GenerationTaskModel extends BaseModel<GenerationTask> {
  constructor() {
    super('generation_tasks');
  }

  /**
   * 创建生成任务
   */
  async createTask(data: {
    projectId: string;
    scriptSegmentId: string;
    prompt: string;
    mode: GenerationMode;
    priority?: number;
  }): Promise<GenerationTask> {
    return await this.create({
      project_id: data.projectId,
      script_segment_id: data.scriptSegmentId,
      prompt: data.prompt,
      mode: data.mode,
      status: 'pending',
      priority: data.priority || 0,
      retry_count: 0,
      max_retries: 3,
    } as any);
  }

  /**
   * 更新任务状态
   */
  async updateStatus(
    id: string,
    status: TaskStatus,
    errorInfo?: any
  ): Promise<GenerationTask | null> {
    const updateData: any = { status };
    if (errorInfo) {
      updateData.error_info = errorInfo;
    }
    return await this.update(id, updateData);
  }

  /**
   * 增加重试次数
   */
  async incrementRetry(id: string): Promise<GenerationTask | null> {
    const task = await this.findById(id);
    if (!task) return null;

    return await this.update(id, {
      retry_count: task.retry_count + 1,
      status: 'queued',
    } as any);
  }

  /**
   * 获取项目的所有任务
   */
  async getByProjectId(projectId: string): Promise<GenerationTask[]> {
    return await this.findAll({ project_id: projectId } as any);
  }

  /**
   * 获取待处理的任务（按优先级）
   */
  async getPendingTasks(limit: number = 10): Promise<GenerationTask[]> {
    const query = `
      SELECT * FROM ${this.tableName}
      WHERE status IN ('pending', 'queued')
      ORDER BY priority DESC, created_at ASC
      LIMIT $1
    `;
    const result = await this.db.query(query, [limit]);
    return result.rows;
  }

  /**
   * 获取任务统计
   */
  async getTaskStats(projectId?: string): Promise<{
    pending: number;
    queued: number;
    generating: number;
    waiting_upload: number;
    completed: number;
    failed: number;
    cancelled: number;
  }> {
    const whereClause = projectId ? 'WHERE project_id = $1' : '';
    const params = projectId ? [projectId] : [];

    const query = `
      SELECT 
        status,
        COUNT(*) as count
      FROM ${this.tableName}
      ${whereClause}
      GROUP BY status
    `;

    const result = await this.db.query(query, params);

    const stats = {
      pending: 0,
      queued: 0,
      generating: 0,
      waiting_upload: 0,
      completed: 0,
      failed: 0,
      cancelled: 0,
    };

    result.rows.forEach((row) => {
      stats[row.status as keyof typeof stats] = parseInt(row.count, 10);
    });

    return stats;
  }

  /**
   * 检查任务是否可以重试
   */
  async canRetry(id: string): Promise<boolean> {
    const task = await this.findById(id);
    if (!task) return false;
    return task.retry_count < task.max_retries && task.status === 'failed';
  }
}

export default new GenerationTaskModel();

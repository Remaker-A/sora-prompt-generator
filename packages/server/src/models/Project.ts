import { BaseModel } from './BaseModel';

export interface Project {
  id: string;
  name: string;
  description?: string;
  settings: ProjectSettings;
  metadata: ProjectMetadata;
  created_at: Date;
  updated_at: Date;
}

export interface ProjectSettings {
  defaultGenerationMode: 'api' | 'manual';
  videoQuality: 'draft' | 'standard' | 'high';
  autoSave: boolean;
  strictConsistencyMode: boolean;
  defaultTransitionType: string;
  targetResolution: string;
}

export interface ProjectMetadata {
  totalDuration: number;
  completedSegments: number;
  totalSegments: number;
  storageUsed: number;
  lastGeneratedAt?: Date;
}

export class ProjectModel extends BaseModel<Project> {
  constructor() {
    super('projects');
  }

  /**
   * 获取项目列表（带分页）
   */
  async getProjects(page: number = 1, limit: number = 20): Promise<{
    projects: Project[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const offset = (page - 1) * limit;
    const projects = await this.findAll({}, limit, offset);
    const total = await this.count();

    return {
      projects,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * 创建项目（带默认设置）
   */
  async createProject(data: {
    name: string;
    description?: string;
    settings?: Partial<ProjectSettings>;
  }): Promise<Project> {
    const defaultSettings: ProjectSettings = {
      defaultGenerationMode: 'api',
      videoQuality: 'standard',
      autoSave: true,
      strictConsistencyMode: false,
      defaultTransitionType: 'fade',
      targetResolution: '1080p',
      ...data.settings,
    };

    const defaultMetadata: ProjectMetadata = {
      totalDuration: 0,
      completedSegments: 0,
      totalSegments: 0,
      storageUsed: 0,
    };

    return await this.create({
      name: data.name,
      description: data.description,
      settings: defaultSettings as any,
      metadata: defaultMetadata as any,
    });
  }

  /**
   * 更新项目元数据
   */
  async updateMetadata(id: string, metadata: Partial<ProjectMetadata>): Promise<Project | null> {
    const project = await this.findById(id);
    if (!project) return null;

    const updatedMetadata = {
      ...project.metadata,
      ...metadata,
    };

    return await this.update(id, {
      metadata: updatedMetadata as any,
    });
  }

  /**
   * 获取项目统计信息
   */
  async getProjectStats(id: string): Promise<{
    totalSegments: number;
    completedSegments: number;
    totalDuration: number;
    storageUsed: number;
  } | null> {
    const project = await this.findById(id);
    if (!project) return null;

    // 这里可以添加更复杂的统计逻辑
    return {
      totalSegments: project.metadata.totalSegments,
      completedSegments: project.metadata.completedSegments,
      totalDuration: project.metadata.totalDuration,
      storageUsed: project.metadata.storageUsed,
    };
  }
}

export default new ProjectModel();

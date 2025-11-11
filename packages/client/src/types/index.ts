// 项目相关类型
export interface Project {
  id: string;
  name: string;
  description?: string;
  settings: ProjectSettings;
  metadata: ProjectMetadata;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectSettings {
  defaultGenerationMode: 'api' | 'manual';
  videoQuality: 'draft' | 'standard' | 'high';
  autoSave: boolean;
  strictConsistencyMode: boolean;
  defaultTransitionType: TransitionType;
  targetResolution: string;
}

export interface ProjectMetadata {
  totalDuration: number;
  completedSegments: number;
  totalSegments: number;
  storageUsed: number;
  lastGeneratedAt?: string;
}

// 角色相关类型
export interface CharacterProfile {
  id: string;
  projectId: string;
  name: string;
  appearance: CharacterAppearance;
  personality?: string;
  consistencyKeywords: string[];
  referenceImages: string[];
  createdAt: string;
}

export interface CharacterAppearance {
  face: {
    age: string;
    faceShape: string;
    eyeColor: string;
    eyeShape: string;
    eyebrows: string;
    nose: string;
    mouth: string;
    skin: string;
    distinctiveFeatures: string[];
  };
  hair: {
    color: string;
    style: string;
    texture: string;
    accessories?: string;
    bangs?: string;
  };
  body: {
    height: string;
    build: string;
    posture: string;
  };
  signature: string[];
}

// 场景相关类型
export interface SceneProfile {
  id: string;
  projectId: string;
  name: string;
  environment: SceneEnvironment;
  visualStyle: VisualStyle;
  consistencyKeywords: string[];
  referenceImages: string[];
  createdAt: string;
}

export interface SceneEnvironment {
  location: string;
  timeOfDay: string;
  weather?: string;
  lighting: string;
  atmosphere: string;
}

export interface VisualStyle {
  colorPalette: string[];
  artStyle: string;
}

// 剧本相关类型
export interface ScriptSegment {
  id: string;
  projectId: string;
  sceneId: string;
  order: number;
  characterIds: string[];
  description: string;
  dialogue?: string;
  duration: number;
  prompt?: string;
  videoSegmentId?: string;
  createdAt: string;
}

// 视频片段类型
export interface VideoSegment {
  id: string;
  scriptSegmentId: string;
  order: number;
  filePath: string;
  duration: number;
  resolution: string;
  fileSize: number;
  generatedAt: string;
  generationMode: 'api' | 'manual';
  prompt: string;
  consistencyScore?: number;
  referenceFrames: {
    start: string;
    end: string;
  };
}

// 生成任务类型
export interface GenerationTask {
  id: string;
  projectId: string;
  scriptSegmentId: string;
  videoSegmentId?: string;
  prompt: string;
  mode: 'api' | 'manual';
  status: TaskStatus;
  priority: number;
  retryCount: number;
  maxRetries: number;
  errorInfo?: any;
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus =
  | 'pending'
  | 'queued'
  | 'generating'
  | 'waiting_upload'
  | 'completed'
  | 'failed'
  | 'cancelled';

// Prompt相关类型
export interface GeneratedPrompt {
  prompt: string;
  negativePrompt: string;
  metadata: {
    estimatedDuration: number;
    consistencyTags: string[];
  };
}

// 一致性报告类型
export interface ConsistencyReport {
  overallScore: number;
  issues: ConsistencyIssue[];
  suggestions: string[];
  needsRegeneration: boolean;
}

export interface ConsistencyIssue {
  type: 'character' | 'scene' | 'motion' | 'lighting' | 'style';
  severity: 'low' | 'medium' | 'high';
  description: string;
  affectedFrames?: number[];
  suggestion: string;
}

// 视频处理类型
export type TransitionType = 'cut' | 'fade' | 'dissolve' | 'wipe' | 'slide';

export interface TransitionConfig {
  type: TransitionType;
  duration: number;
  position: number;
}

export interface ExportOptions {
  resolution: '720p' | '1080p' | '4K';
  format: 'mp4' | 'mov' | 'webm';
  codec: 'h264' | 'h265' | 'vp9';
  bitrate?: number;
  fps?: number;
}

// 队列状态类型
export interface QueueStatus {
  pending: number;
  processing: number;
  completed: number;
  failed: number;
  estimatedWaitTime: number;
}

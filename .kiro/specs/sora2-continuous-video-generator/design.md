# 设计文档

## 概述

本系统是一个基于Sora2的连续视频生成平台，专注于剧情动画的创作。系统采用模块化架构，将视频生成流程分解为prompt构建、分段管理、一致性控制、视频拼接和项目管理五个核心模块。

### 核心设计理念

1. **一致性优先**：通过角色档案、场景档案和帧参考机制确保视频连贯性
2. **用户友好**：提供向导式界面和智能提示，降低创作门槛
3. **灵活生成**：支持API调用和手动上传两种生成模式，适应不同用户需求
4. **可扩展性**：预留配音、字幕等功能接口，支持未来功能扩展

### 技术栈选择

- **前端**：React + TypeScript + Tailwind CSS（提供响应式UI）
- **后端**：Node.js + Express（处理业务逻辑和API调用）
- **数据库**：PostgreSQL（存储项目数据）+ Redis（缓存和队列管理）
- **视频处理**：FFmpeg（视频拼接、转码、过渡效果）
- **文件存储**：本地文件系统 + 可选云存储（S3兼容）

## 架构设计

### 系统架构图

```
┌─────────────────────────────────────────────────────────────┐
│                        前端层 (React)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │项目管理  │  │Prompt构建│  │视频预览  │  │剪辑工具  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │ REST API
┌─────────────────────────────────────────────────────────────┐
│                      业务逻辑层 (Node.js)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │Prompt服务    │  │生成管理服务  │  │一致性服务    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │视频处理服务  │  │项目管理服务  │  │队列管理服务  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                        数据层                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │PostgreSQL    │  │Redis队列     │  │文件存储      │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                      外部服务层                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │Sora2 API     │  │FFmpeg        │  │云存储(可选)  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```


### 核心工作流程

```mermaid
graph TD
    A[创建项目] --> B[定义角色和场景]
    B --> C[编写剧情脚本]
    C --> D[智能Prompt生成]
    D --> E{选择生成模式}
    E -->|API模式| F[自动调用Sora2 API]
    E -->|手动模式| G[导出Prompt供用户使用]
    F --> H[生成队列管理]
    G --> I[用户手动上传视频]
    H --> J[一致性检查]
    I --> J
    J --> K{所有片段完成?}
    K -->|否| D
    K -->|是| L[自动视频拼接]
    L --> M[预览和剪辑]
    M --> N[导出最终视频]
```

## 组件和接口设计

### 1. Prompt构建服务 (PromptService)

#### 职责
- 根据用户输入生成结构化prompt
- 维护角色和场景的一致性描述
- 提供prompt模板和建议

#### 核心接口

```typescript
interface PromptService {
  // 生成单个片段的prompt
  generatePrompt(input: PromptInput): Promise<GeneratedPrompt>;
  
  // 验证prompt完整性
  validatePrompt(prompt: string): ValidationResult;
  
  // 基于上下文优化prompt（确保连贯性）
  optimizePromptForContinuity(
    currentPrompt: string,
    previousSegment: VideoSegment,
    characterProfiles: CharacterProfile[],
    sceneProfile: SceneProfile
  ): Promise<string>;
  
  // 生成prompt建议
  suggestPromptImprovements(prompt: string): Suggestion[];
}

interface PromptInput {
  sceneDescription: string;      // 场景描述
  characters: string[];          // 涉及的角色ID
  actions: string[];             // 动作描述
  cameraAngle?: string;          // 镜头角度
  duration: number;              // 目标时长（秒）
  stylePreferences?: StylePrefs; // 风格偏好
}

interface GeneratedPrompt {
  text: string;                  // 完整prompt文本
  segments: PromptSegment[];     // 结构化片段
  estimatedDuration: number;     // 预估时长
  consistencyTags: string[];     // 一致性标签
}
```

#### Prompt模板结构

```
[风格标签] [角色描述] [场景描述] [动作描述] [镜头描述] [连贯性约束]

示例：
"Japanese anime style, a young girl with long blue hair and red eyes wearing a school uniform, 
in a bright classroom with wooden desks and large windows, walking towards the door with a smile, 
medium shot following from behind, continuing from previous scene where she was sitting"
```


### 2. 视频生成管理服务 (GenerationService)

#### 职责
- 管理视频生成任务队列
- 支持两种生成模式：API调用和手动上传
- 处理生成失败和重试逻辑
- 跟踪生成进度

#### 核心接口

```typescript
interface GenerationService {
  // 创建生成任务
  createGenerationTask(
    projectId: string,
    segmentId: string,
    prompt: string,
    mode: GenerationMode
  ): Promise<GenerationTask>;
  
  // API模式：调用Sora2生成视频
  generateViaAPI(task: GenerationTask): Promise<VideoResult>;
  
  // 手动模式：导出prompt供用户使用
  exportPromptForManualGeneration(task: GenerationTask): PromptExport;
  
  // 手动模式：用户上传生成的视频
  uploadManuallyGeneratedVideo(
    taskId: string,
    videoFile: File,
    metadata?: VideoMetadata
  ): Promise<VideoSegment>;
  
  // 获取任务状态
  getTaskStatus(taskId: string): Promise<TaskStatus>;
  
  // 重试失败的任务
  retryTask(taskId: string): Promise<GenerationTask>;
  
  // 批量生成管理
  batchGenerate(tasks: GenerationTask[]): Promise<BatchResult>;
}

enum GenerationMode {
  API = 'api',           // 自动调用Sora2 API
  MANUAL = 'manual'      // 用户手动生成并上传
}

interface GenerationTask {
  id: string;
  projectId: string;
  segmentId: string;
  prompt: string;
  mode: GenerationMode;
  status: TaskStatus;
  priority: number;
  createdAt: Date;
  updatedAt: Date;
  retryCount: number;
  maxRetries: number;
  result?: VideoResult;
  error?: ErrorInfo;
}

enum TaskStatus {
  PENDING = 'pending',           // 等待处理
  QUEUED = 'queued',            // 已加入队列
  GENERATING = 'generating',     // 生成中（API模式）
  WAITING_UPLOAD = 'waiting_upload', // 等待用户上传（手动模式）
  COMPLETED = 'completed',       // 完成
  FAILED = 'failed',            // 失败
  CANCELLED = 'cancelled'        // 已取消
}

interface PromptExport {
  taskId: string;
  prompt: string;
  suggestedSettings: {
    duration: number;
    resolution: string;
    aspectRatio: string;
  };
  uploadInstructions: string;
  exportFormat: 'txt' | 'json' | 'markdown';
}
```

#### 生成模式详细设计

**API模式流程：**
1. 用户选择API模式
2. 系统自动调用Sora2 API
3. 实时监控生成进度
4. 自动下载生成的视频
5. 进行一致性检查

**手动模式流程：**
1. 用户选择手动模式
2. 系统导出格式化的prompt文件
3. 用户复制prompt到Sora2官网
4. 用户下载生成的视频
5. 用户上传视频到系统
6. 系统验证视频并进行一致性检查


### 3. 一致性控制服务 (ConsistencyService)

#### 职责
- 管理角色和场景档案
- 检测视频片段间的一致性问题
- 提供一致性修复建议
- 生成参考帧用于下一片段

#### 核心接口

```typescript
interface ConsistencyService {
  // 创建角色档案
  createCharacterProfile(profile: CharacterProfileInput): Promise<CharacterProfile>;
  
  // 创建场景档案
  createSceneProfile(profile: SceneProfileInput): Promise<SceneProfile>;
  
  // 检查片段一致性
  checkSegmentConsistency(
    segment: VideoSegment,
    previousSegment?: VideoSegment,
    profiles?: ConsistencyProfiles
  ): Promise<ConsistencyReport>;
  
  // 提取参考帧
  extractReferenceFrame(segment: VideoSegment, position: 'start' | 'end'): Promise<ReferenceFrame>;
  
  // 生成一致性约束
  generateConsistencyConstraints(
    profiles: ConsistencyProfiles,
    referenceFrame?: ReferenceFrame
  ): ConsistencyConstraints;
}

interface CharacterProfile {
  id: string;
  name: string;
  appearance: {
    physicalDescription: string;  // 身体特征
    facialFeatures: string;       // 面部特征
    hairStyle: string;            // 发型
    clothing: string;             // 服装
    accessories?: string;         // 配饰
  };
  personality?: string;           // 性格（用于动作建议）
  referenceImages?: string[];     // 参考图片URL
  consistencyKeywords: string[];  // 一致性关键词
}

interface SceneProfile {
  id: string;
  name: string;
  environment: {
    location: string;             // 地点
    timeOfDay: string;            // 时间
    weather?: string;             // 天气
    lighting: string;             // 光照
    atmosphere: string;           // 氛围
  };
  visualStyle: {
    colorPalette: string[];       // 色调
    artStyle: string;             // 艺术风格
  };
  referenceImages?: string[];
  consistencyKeywords: string[];
}

interface ConsistencyReport {
  overallScore: number;           // 0-100分
  issues: ConsistencyIssue[];
  suggestions: string[];
  needsRegeneration: boolean;
}

interface ConsistencyIssue {
  type: 'character' | 'scene' | 'motion' | 'lighting' | 'style';
  severity: 'low' | 'medium' | 'high';
  description: string;
  affectedFrames?: number[];
  suggestion: string;
}

interface ReferenceFrame {
  segmentId: string;
  frameData: string;              // Base64编码的图片
  timestamp: number;
  extractedFeatures: {
    dominantColors: string[];
    detectedObjects: string[];
    lighting: string;
  };
}
```

#### 一致性检查算法

```typescript
// 一致性评分算法
function calculateConsistencyScore(
  currentSegment: VideoSegment,
  previousSegment: VideoSegment,
  profiles: ConsistencyProfiles
): number {
  const weights = {
    characterAppearance: 0.35,
    sceneEnvironment: 0.25,
    motionContinuity: 0.20,
    lightingConsistency: 0.10,
    styleConsistency: 0.10
  };
  
  const scores = {
    characterAppearance: checkCharacterConsistency(currentSegment, previousSegment, profiles.characters),
    sceneEnvironment: checkSceneConsistency(currentSegment, previousSegment, profiles.scene),
    motionContinuity: checkMotionContinuity(currentSegment, previousSegment),
    lightingConsistency: checkLightingConsistency(currentSegment, previousSegment),
    styleConsistency: checkStyleConsistency(currentSegment, previousSegment)
  };
  
  return Object.entries(weights).reduce(
    (total, [key, weight]) => total + scores[key] * weight,
    0
  );
}
```


### 4. 视频处理服务 (VideoProcessingService)

#### 职责
- 视频片段拼接
- 添加过渡效果
- 视频格式转换
- 生成预览版本

#### 核心接口

```typescript
interface VideoProcessingService {
  // 拼接多个视频片段
  concatenateSegments(
    segments: VideoSegment[],
    transitions?: TransitionConfig[]
  ): Promise<ProcessedVideo>;
  
  // 添加过渡效果
  addTransition(
    segment1: VideoSegment,
    segment2: VideoSegment,
    transition: TransitionType
  ): Promise<VideoSegment>;
  
  // 裁剪视频
  trimVideo(
    segment: VideoSegment,
    startTime: number,
    endTime: number
  ): Promise<VideoSegment>;
  
  // 调整播放速度
  adjustSpeed(segment: VideoSegment, speedFactor: number): Promise<VideoSegment>;
  
  // 生成预览版本（低分辨率）
  generatePreview(video: ProcessedVideo): Promise<PreviewVideo>;
  
  // 导出最终视频
  exportVideo(
    video: ProcessedVideo,
    options: ExportOptions
  ): Promise<ExportedVideo>;
}

interface TransitionConfig {
  type: TransitionType;
  duration: number;           // 过渡时长（秒）
  position: number;           // 在时间轴上的位置
}

enum TransitionType {
  CUT = 'cut',               // 直接切换
  FADE = 'fade',             // 淡入淡出
  DISSOLVE = 'dissolve',     // 交叉溶解
  WIPE = 'wipe',             // 擦除
  SLIDE = 'slide'            // 滑动
}

interface ExportOptions {
  resolution: '720p' | '1080p' | '4K';
  format: 'mp4' | 'mov' | 'webm';
  codec: 'h264' | 'h265' | 'vp9';
  bitrate?: number;
  fps?: number;
}
```

#### FFmpeg命令封装

```typescript
class FFmpegWrapper {
  // 拼接视频
  async concatenate(inputFiles: string[], outputFile: string): Promise<void> {
    const listFile = this.createFileList(inputFiles);
    await this.execute([
      '-f', 'concat',
      '-safe', '0',
      '-i', listFile,
      '-c', 'copy',
      outputFile
    ]);
  }
  
  // 添加淡入淡出过渡
  async addFadeTransition(
    input1: string,
    input2: string,
    output: string,
    duration: number
  ): Promise<void> {
    await this.execute([
      '-i', input1,
      '-i', input2,
      '-filter_complex',
      `[0:v]fade=t=out:st=${duration}:d=0.5[v0];
       [1:v]fade=t=in:st=0:d=0.5[v1];
       [v0][v1]concat=n=2:v=1:a=0[outv]`,
      '-map', '[outv]',
      output
    ]);
  }
  
  // 生成预览版本
  async generatePreview(input: string, output: string): Promise<void> {
    await this.execute([
      '-i', input,
      '-vf', 'scale=640:-1',
      '-c:v', 'libx264',
      '-crf', '28',
      '-preset', 'fast',
      output
    ]);
  }
}
```


### 5. 项目管理服务 (ProjectService)

#### 职责
- 创建和管理项目
- 保存项目状态和历史版本
- 导入导出项目数据

#### 核心接口

```typescript
interface ProjectService {
  // 创建新项目
  createProject(input: ProjectInput): Promise<Project>;
  
  // 加载项目
  loadProject(projectId: string): Promise<Project>;
  
  // 保存项目
  saveProject(project: Project): Promise<void>;
  
  // 导出项目
  exportProject(projectId: string): Promise<ProjectExport>;
  
  // 导入项目
  importProject(exportData: ProjectExport): Promise<Project>;
  
  // 获取项目历史
  getProjectHistory(projectId: string): Promise<ProjectVersion[]>;
  
  // 回滚到历史版本
  rollbackToVersion(projectId: string, versionId: string): Promise<Project>;
}

interface Project {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
  
  // 角色和场景定义
  characters: CharacterProfile[];
  scenes: SceneProfile[];
  
  // 剧情脚本
  script: ScriptSegment[];
  
  // 视频片段
  segments: VideoSegment[];
  
  // 生成任务
  tasks: GenerationTask[];
  
  // 项目设置
  settings: ProjectSettings;
  
  // 元数据
  metadata: ProjectMetadata;
}

interface ScriptSegment {
  id: string;
  order: number;
  sceneId: string;
  characterIds: string[];
  description: string;
  dialogue?: string;
  duration: number;
  prompt?: string;
  videoSegmentId?: string;
}

interface VideoSegment {
  id: string;
  scriptSegmentId: string;
  order: number;
  filePath: string;
  duration: number;
  resolution: string;
  fileSize: number;
  generatedAt: Date;
  generationMode: GenerationMode;
  prompt: string;
  consistencyScore?: number;
  referenceFrames: {
    start: string;
    end: string;
  };
}

interface ProjectSettings {
  defaultGenerationMode: GenerationMode;
  videoQuality: 'draft' | 'standard' | 'high';
  autoSave: boolean;
  strictConsistencyMode: boolean;
  defaultTransitionType: TransitionType;
  targetResolution: string;
}

interface ProjectMetadata {
  totalDuration: number;
  completedSegments: number;
  totalSegments: number;
  storageUsed: number;
  lastGeneratedAt?: Date;
}
```


### 6. 队列管理服务 (QueueService)

#### 职责
- 管理生成任务队列
- 处理并发和限流
- 实现优先级调度

#### 核心接口

```typescript
interface QueueService {
  // 添加任务到队列
  enqueue(task: GenerationTask): Promise<void>;
  
  // 从队列获取下一个任务
  dequeue(): Promise<GenerationTask | null>;
  
  // 获取队列状态
  getQueueStatus(): Promise<QueueStatus>;
  
  // 调整任务优先级
  updatePriority(taskId: string, priority: number): Promise<void>;
  
  // 取消任务
  cancelTask(taskId: string): Promise<void>;
}

interface QueueStatus {
  pending: number;
  processing: number;
  completed: number;
  failed: number;
  estimatedWaitTime: number;
}
```

#### Redis队列实现

```typescript
class RedisQueueManager implements QueueService {
  private readonly QUEUE_KEY = 'generation:queue';
  private readonly PROCESSING_KEY = 'generation:processing';
  
  async enqueue(task: GenerationTask): Promise<void> {
    await this.redis.zadd(
      this.QUEUE_KEY,
      task.priority,
      JSON.stringify(task)
    );
  }
  
  async dequeue(): Promise<GenerationTask | null> {
    const result = await this.redis.zpopmax(this.QUEUE_KEY);
    if (!result) return null;
    
    const task = JSON.parse(result[0]);
    await this.redis.hset(this.PROCESSING_KEY, task.id, JSON.stringify(task));
    return task;
  }
}
```

## 数据模型

### 数据库Schema设计

```sql
-- 项目表
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  settings JSONB NOT NULL DEFAULT '{}',
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 角色档案表
CREATE TABLE character_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  appearance JSONB NOT NULL,
  personality TEXT,
  consistency_keywords TEXT[],
  reference_images TEXT[],
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 场景档案表
CREATE TABLE scene_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  environment JSONB NOT NULL,
  visual_style JSONB NOT NULL,
  consistency_keywords TEXT[],
  reference_images TEXT[],
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 剧本片段表
CREATE TABLE script_segments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  scene_id UUID REFERENCES scene_profiles(id),
  order_index INTEGER NOT NULL,
  description TEXT NOT NULL,
  dialogue TEXT,
  duration DECIMAL(5,2) NOT NULL,
  prompt TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 剧本片段-角色关联表
CREATE TABLE script_segment_characters (
  script_segment_id UUID REFERENCES script_segments(id) ON DELETE CASCADE,
  character_id UUID REFERENCES character_profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (script_segment_id, character_id)
);

-- 视频片段表
CREATE TABLE video_segments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  script_segment_id UUID NOT NULL REFERENCES script_segments(id) ON DELETE CASCADE,
  order_index INTEGER NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  duration DECIMAL(5,2) NOT NULL,
  resolution VARCHAR(20) NOT NULL,
  file_size BIGINT NOT NULL,
  generation_mode VARCHAR(20) NOT NULL,
  prompt TEXT NOT NULL,
  consistency_score DECIMAL(5,2),
  reference_frame_start TEXT,
  reference_frame_end TEXT,
  generated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 生成任务表
CREATE TABLE generation_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  script_segment_id UUID NOT NULL REFERENCES script_segments(id),
  video_segment_id UUID REFERENCES video_segments(id),
  prompt TEXT NOT NULL,
  mode VARCHAR(20) NOT NULL,
  status VARCHAR(20) NOT NULL,
  priority INTEGER NOT NULL DEFAULT 0,
  retry_count INTEGER NOT NULL DEFAULT 0,
  max_retries INTEGER NOT NULL DEFAULT 3,
  error_info JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 项目版本表
CREATE TABLE project_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  snapshot JSONB NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_projects_created_at ON projects(created_at);
CREATE INDEX idx_script_segments_project_order ON script_segments(project_id, order_index);
CREATE INDEX idx_video_segments_script_order ON video_segments(script_segment_id, order_index);
CREATE INDEX idx_generation_tasks_status ON generation_tasks(status);
CREATE INDEX idx_generation_tasks_project ON generation_tasks(project_id);
```


### 文件存储结构

```
projects/
├── {project-id}/
│   ├── metadata.json              # 项目元数据
│   ├── characters/                # 角色档案
│   │   ├── {character-id}.json
│   │   └── references/            # 参考图片
│   │       └── {image-files}
│   ├── scenes/                    # 场景档案
│   │   ├── {scene-id}.json
│   │   └── references/
│   │       └── {image-files}
│   ├── script/                    # 剧本
│   │   └── script.json
│   ├── segments/                  # 视频片段
│   │   ├── raw/                   # 原始生成的视频
│   │   │   └── {segment-id}.mp4
│   │   ├── processed/             # 处理后的视频
│   │   │   └── {segment-id}.mp4
│   │   └── previews/              # 预览版本
│   │       └── {segment-id}.mp4
│   ├── reference-frames/          # 参考帧
│   │   └── {segment-id}-{start|end}.jpg
│   ├── exports/                   # 导出的视频
│   │   └── {export-id}.mp4
│   ├── prompts/                   # 导出的prompt文件
│   │   └── {task-id}.txt
│   └── temp/                      # 临时文件
│       └── ...
```

## 错误处理

### 错误分类和处理策略

```typescript
enum ErrorType {
  // API相关错误
  API_RATE_LIMIT = 'api_rate_limit',
  API_TIMEOUT = 'api_timeout',
  API_INVALID_RESPONSE = 'api_invalid_response',
  API_AUTHENTICATION = 'api_authentication',
  
  // 视频处理错误
  VIDEO_PROCESSING_FAILED = 'video_processing_failed',
  VIDEO_INVALID_FORMAT = 'video_invalid_format',
  VIDEO_CORRUPTED = 'video_corrupted',
  
  // 一致性错误
  CONSISTENCY_CHECK_FAILED = 'consistency_check_failed',
  CONSISTENCY_SCORE_LOW = 'consistency_score_low',
  
  // 存储错误
  STORAGE_FULL = 'storage_full',
  FILE_NOT_FOUND = 'file_not_found',
  FILE_WRITE_FAILED = 'file_write_failed',
  
  // 业务逻辑错误
  INVALID_PROJECT_STATE = 'invalid_project_state',
  MISSING_REQUIRED_DATA = 'missing_required_data',
  VALIDATION_FAILED = 'validation_failed'
}

interface ErrorHandler {
  handle(error: AppError): ErrorResponse;
}

class GenerationErrorHandler implements ErrorHandler {
  handle(error: AppError): ErrorResponse {
    switch (error.type) {
      case ErrorType.API_RATE_LIMIT:
        return {
          shouldRetry: true,
          retryAfter: 60000, // 1分钟后重试
          userMessage: '生成服务繁忙，将在1分钟后自动重试'
        };
        
      case ErrorType.API_TIMEOUT:
        return {
          shouldRetry: true,
          retryAfter: 5000,
          userMessage: '生成超时，正在重试...'
        };
        
      case ErrorType.CONSISTENCY_SCORE_LOW:
        return {
          shouldRetry: false,
          userMessage: '生成的视频一致性较低，建议调整prompt后重新生成',
          suggestions: [
            '检查角色描述是否一致',
            '确认场景设置是否匹配',
            '考虑使用参考图片功能'
          ]
        };
        
      default:
        return {
          shouldRetry: false,
          userMessage: '发生未知错误，请联系支持团队'
        };
    }
  }
}
```

### 重试策略

```typescript
class RetryStrategy {
  async executeWithRetry<T>(
    operation: () => Promise<T>,
    options: RetryOptions
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 0; attempt <= options.maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        
        if (attempt < options.maxRetries && this.shouldRetry(error)) {
          const delay = this.calculateBackoff(attempt, options);
          await this.sleep(delay);
          continue;
        }
        
        throw error;
      }
    }
    
    throw lastError;
  }
  
  private calculateBackoff(attempt: number, options: RetryOptions): number {
    // 指数退避策略
    return Math.min(
      options.initialDelay * Math.pow(2, attempt),
      options.maxDelay
    );
  }
}

interface RetryOptions {
  maxRetries: number;
  initialDelay: number;
  maxDelay: number;
  retryableErrors: ErrorType[];
}
```


## 测试策略

### 测试层次

```
┌─────────────────────────────────────┐
│      E2E测试 (Playwright)           │  完整用户流程
├─────────────────────────────────────┤
│      集成测试 (Jest)                │  服务间交互
├─────────────────────────────────────┤
│      单元测试 (Jest)                │  单个函数/类
└─────────────────────────────────────┘
```

### 核心测试场景

#### 1. Prompt生成测试

```typescript
describe('PromptService', () => {
  it('应该生成包含所有必要元素的prompt', async () => {
    const input: PromptInput = {
      sceneDescription: '教室场景',
      characters: ['character-1'],
      actions: ['走向门口'],
      duration: 5
    };
    
    const result = await promptService.generatePrompt(input);
    
    expect(result.text).toContain('教室');
    expect(result.text).toContain(characterProfile.appearance.physicalDescription);
    expect(result.estimatedDuration).toBeCloseTo(5, 1);
  });
  
  it('应该在连续片段中保持角色描述一致', async () => {
    const prompt1 = await promptService.generatePrompt(input1);
    const prompt2 = await promptService.optimizePromptForContinuity(
      input2,
      segment1,
      [characterProfile],
      sceneProfile
    );
    
    // 验证角色描述关键词一致
    const keywords1 = extractCharacterKeywords(prompt1);
    const keywords2 = extractCharacterKeywords(prompt2);
    expect(keywords1).toEqual(keywords2);
  });
});
```

#### 2. 生成模式测试

```typescript
describe('GenerationService - API Mode', () => {
  it('应该成功调用Sora2 API并下载视频', async () => {
    const task = await generationService.createGenerationTask(
      projectId,
      segmentId,
      prompt,
      GenerationMode.API
    );
    
    const result = await generationService.generateViaAPI(task);
    
    expect(result.status).toBe('completed');
    expect(result.videoPath).toBeDefined();
    expect(fs.existsSync(result.videoPath)).toBe(true);
  });
  
  it('应该在API限流时正确重试', async () => {
    mockSora2API.mockRateLimitError();
    
    const result = await generationService.generateViaAPI(task);
    
    expect(result.retryCount).toBeGreaterThan(0);
    expect(result.status).toBe('completed');
  });
});

describe('GenerationService - Manual Mode', () => {
  it('应该导出格式化的prompt文件', async () => {
    const task = await generationService.createGenerationTask(
      projectId,
      segmentId,
      prompt,
      GenerationMode.MANUAL
    );
    
    const exportData = generationService.exportPromptForManualGeneration(task);
    
    expect(exportData.prompt).toBe(prompt);
    expect(exportData.suggestedSettings).toBeDefined();
    expect(exportData.uploadInstructions).toContain('上传');
  });
  
  it('应该接受用户上传的视频并验证', async () => {
    const videoFile = createMockVideoFile();
    
    const segment = await generationService.uploadManuallyGeneratedVideo(
      taskId,
      videoFile
    );
    
    expect(segment.filePath).toBeDefined();
    expect(segment.duration).toBeGreaterThan(0);
  });
});
```

#### 3. 一致性检查测试

```typescript
describe('ConsistencyService', () => {
  it('应该检测角色外观不一致', async () => {
    const segment1 = createSegmentWithCharacter('blue hair');
    const segment2 = createSegmentWithCharacter('red hair');
    
    const report = await consistencyService.checkSegmentConsistency(
      segment2,
      segment1,
      { characters: [characterProfile] }
    );
    
    expect(report.issues).toContainEqual(
      expect.objectContaining({
        type: 'character',
        severity: 'high'
      })
    );
  });
  
  it('应该为高一致性片段给出高分', async () => {
    const segment1 = createConsistentSegment();
    const segment2 = createConsistentSegment();
    
    const report = await consistencyService.checkSegmentConsistency(
      segment2,
      segment1,
      profiles
    );
    
    expect(report.overallScore).toBeGreaterThan(80);
  });
});
```

#### 4. 视频处理测试

```typescript
describe('VideoProcessingService', () => {
  it('应该成功拼接多个视频片段', async () => {
    const segments = [segment1, segment2, segment3];
    
    const result = await videoProcessingService.concatenateSegments(segments);
    
    expect(result.duration).toBeCloseTo(
      segments.reduce((sum, s) => sum + s.duration, 0),
      1
    );
    expect(fs.existsSync(result.filePath)).toBe(true);
  });
  
  it('应该在片段间添加过渡效果', async () => {
    const result = await videoProcessingService.addTransition(
      segment1,
      segment2,
      TransitionType.FADE
    );
    
    expect(result.duration).toBeGreaterThan(segment1.duration + segment2.duration);
  });
});
```

#### 5. E2E测试

```typescript
describe('完整视频生成流程', () => {
  it('应该完成从创建项目到导出视频的完整流程', async () => {
    // 1. 创建项目
    const project = await createProject('测试动画');
    
    // 2. 定义角色和场景
    const character = await createCharacter(project.id, characterData);
    const scene = await createScene(project.id, sceneData);
    
    // 3. 编写剧本
    const script = await createScript(project.id, [
      { description: '角色出现', duration: 5 },
      { description: '角色行走', duration: 5 },
      { description: '角色离开', duration: 5 }
    ]);
    
    // 4. 生成视频（使用mock）
    for (const segment of script) {
      await generateSegment(segment.id, GenerationMode.API);
    }
    
    // 5. 拼接视频
    const finalVideo = await concatenateAllSegments(project.id);
    
    // 6. 导出
    const exported = await exportVideo(finalVideo.id, {
      resolution: '1080p',
      format: 'mp4'
    });
    
    expect(exported.filePath).toBeDefined();
    expect(fs.existsSync(exported.filePath)).toBe(true);
  });
});
```

### 测试数据管理

```typescript
// 测试fixture
class TestDataFactory {
  static createCharacterProfile(): CharacterProfile {
    return {
      id: uuid(),
      name: '测试角色',
      appearance: {
        physicalDescription: 'young girl',
        facialFeatures: 'blue eyes',
        hairStyle: 'long blue hair',
        clothing: 'school uniform'
      },
      consistencyKeywords: ['blue hair', 'school uniform', 'blue eyes']
    };
  }
  
  static createMockVideoFile(duration: number = 5): File {
    // 创建测试用的视频文件
    return new File([mockVideoBuffer], 'test.mp4', { type: 'video/mp4' });
  }
}
```


## 用户界面设计

### 主要页面和组件

#### 1. 项目管理页面

```
┌─────────────────────────────────────────────────────────┐
│  我的项目                                    [+ 新建项目] │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ 项目缩略图   │  │ 项目缩略图   │  │ 项目缩略图   │ │
│  │ 项目名称     │  │ 项目名称     │  │ 项目名称     │ │
│  │ 3/10 片段    │  │ 完成         │  │ 0/5 片段     │ │
│  │ 2天前        │  │ 1周前        │  │ 刚刚         │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

#### 2. 项目编辑页面（主工作区）

```
┌─────────────────────────────────────────────────────────────────┐
│ 项目: 我的动画  [保存] [预览] [导出]                             │
├──────────┬──────────────────────────────────────────────────────┤
│          │  ┌─ 角色 ─────────────────────────────────────┐      │
│  侧边栏  │  │ [+ 添加角色]                                │      │
│          │  │ ○ 小明 (主角)                               │      │
│ □ 角色   │  │ ○ 小红 (配角)                               │      │
│ □ 场景   │  └─────────────────────────────────────────────┘      │
│ □ 剧本   │                                                       │
│ □ 生成   │  ┌─ 场景 ─────────────────────────────────────┐      │
│ □ 时间轴 │  │ [+ 添加场景]                                │      │
│ □ 设置   │  │ ○ 教室 (白天)                               │      │
│          │  │ ○ 操场 (下午)                               │      │
│          │  └─────────────────────────────────────────────┘      │
└──────────┴──────────────────────────────────────────────────────┘
```

#### 3. 角色定义界面

```
┌─────────────────────────────────────────────────────────┐
│  创建角色                                    [保存] [取消] │
├─────────────────────────────────────────────────────────┤
│  角色名称: [________________]                            │
│                                                          │
│  外观描述:                                               │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 身体特征: [年轻女孩，中等身高]                  │   │
│  │ 面部特征: [蓝色眼睛，圆脸]                      │   │
│  │ 发型:     [长长的蓝色头发，双马尾]              │   │
│  │ 服装:     [蓝白色校服，短裙]                    │   │
│  │ 配饰:     [红色发带]                            │   │
│  └─────────────────────────────────────────────────┘   │
│                                                          │
│  参考图片: [上传图片] [从AI生成]                        │
│  ┌────┐ ┌────┐ ┌────┐                                  │
│  │图1 │ │图2 │ │图3 │                                  │
│  └────┘ └────┘ └────┘                                  │
│                                                          │
│  一致性关键词: [蓝色头发] [校服] [蓝色眼睛]            │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

#### 4. 剧本编辑界面

```
┌─────────────────────────────────────────────────────────┐
│  剧本编辑                              [+ 添加场景片段]   │
├─────────────────────────────────────────────────────────┤
│  片段 1                                    [↑] [↓] [×]   │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 场景: [教室 ▼]                                  │   │
│  │ 角色: [☑ 小明] [☐ 小红]                        │   │
│  │ 时长: [5] 秒                                    │   │
│  │                                                  │   │
│  │ 描述:                                            │   │
│  │ [小明坐在教室的座位上，阳光从窗户照进来。      │   │
│  │  她正在看书，表情专注。]                        │   │
│  │                                                  │   │
│  │ 对话: [可选]                                     │   │
│  │ [今天天气真好...]                               │   │
│  │                                                  │   │
│  │ [生成Prompt] [预览Prompt]                       │   │
│  └─────────────────────────────────────────────────┘   │
│                                                          │
│  片段 2                                    [↑] [↓] [×]   │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 场景: [教室 ▼]                                  │   │
│  │ ...                                              │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

#### 5. 生成管理界面

```
┌─────────────────────────────────────────────────────────┐
│  视频生成                                                │
├─────────────────────────────────────────────────────────┤
│  生成模式: ○ API自动生成  ○ 手动生成                    │
│                                                          │
│  [开始批量生成]  [暂停]  [取消全部]                     │
│                                                          │
│  进度: 3/10 片段完成                                     │
│  ████████░░░░░░░░░░░░░░░░░░░░ 30%                       │
│                                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 片段 1  ✓ 已完成  一致性: 85分  [预览] [重新生成]│   │
│  │ 片段 2  ✓ 已完成  一致性: 92分  [预览] [重新生成]│   │
│  │ 片段 3  ⟳ 生成中... 预计剩余 2分钟               │   │
│  │ 片段 4  ⏸ 等待中                                 │   │
│  │ 片段 5  ⚠ 失败 - 一致性过低 [查看详情] [重试]   │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

**手动生成模式界面：**

```
┌─────────────────────────────────────────────────────────┐
│  手动生成 - 片段 3                                       │
├─────────────────────────────────────────────────────────┤
│  步骤 1: 复制Prompt                                      │
│  ┌─────────────────────────────────────────────────┐   │
│  │ Japanese anime style, a young girl with long    │   │
│  │ blue hair and blue eyes wearing a blue and      │   │
│  │ white school uniform...                         │   │
│  │                                     [复制Prompt] │   │
│  └─────────────────────────────────────────────────┘   │
│                                                          │
│  步骤 2: 前往Sora2生成                                   │
│  [打开Sora2官网]                                         │
│                                                          │
│  建议设置:                                               │
│  • 时长: 5秒                                             │
│  • 分辨率: 1080p                                         │
│  • 宽高比: 16:9                                          │
│                                                          │
│  步骤 3: 上传生成的视频                                  │
│  [选择文件] 或 拖拽文件到此处                           │
│                                                          │
│  [完成上传]  [取消]                                      │
└─────────────────────────────────────────────────────────┘
```

#### 6. 时间轴和剪辑界面

```
┌─────────────────────────────────────────────────────────┐
│  时间轴编辑                          [播放] [导出视频]   │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────┐   │
│  │           视频预览窗口                          │   │
│  │                                                  │   │
│  │              [播放画面]                         │   │
│  │                                                  │   │
│  │         ◀◀  ▶  ▶▶   00:15 / 00:50             │   │
│  └─────────────────────────────────────────────────┘   │
│                                                          │
│  时间轴:                                                 │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 0s    5s    10s   15s   20s   25s   30s   35s  │   │
│  │ ┌───┐┌───┐┌───┐┌───┐┌───┐┌───┐┌───┐          │   │
│  │ │ 1 ││ 2 ││ 3 ││ 4 ││ 5 ││ 6 ││ 7 │          │   │
│  │ └───┘└───┘└───┘└───┘└───┘└───┘└───┘          │   │
│  │   ✓    ✓    ⚠    ✓    ✓    ✓    ✓            │   │
│  └─────────────────────────────────────────────────┘   │
│                                                          │
│  选中片段: 片段 3                                        │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 裁剪: [开始 0.5s] [结束 4.8s]                   │   │
│  │ 速度: [1.0x ▼]                                  │   │
│  │ 过渡: [淡入淡出 ▼] 时长: [0.5s]                │   │
│  │ [删除片段] [重新生成]                           │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### 响应式设计考虑

- 桌面端（1920x1080及以上）：完整功能，多面板布局
- 平板端（768x1024）：简化侧边栏，单面板切换
- 移动端（375x667）：仅支持查看和基础编辑，不支持视频生成


## 性能优化

### 1. 视频处理优化

```typescript
class VideoOptimizer {
  // 使用硬件加速
  async processWithHardwareAcceleration(input: string, output: string): Promise<void> {
    await ffmpeg.execute([
      '-hwaccel', 'auto',  // 自动检测硬件加速
      '-i', input,
      '-c:v', 'h264_nvenc', // NVIDIA GPU加速
      output
    ]);
  }
  
  // 并行处理多个片段
  async processSegmentsInParallel(segments: VideoSegment[]): Promise<ProcessedVideo[]> {
    const concurrency = os.cpus().length;
    const queue = new PQueue({ concurrency });
    
    return Promise.all(
      segments.map(segment => 
        queue.add(() => this.processSegment(segment))
      )
    );
  }
  
  // 增量处理（只处理变更的片段）
  async incrementalProcess(
    project: Project,
    changedSegments: string[]
  ): Promise<void> {
    const cache = await this.loadProcessingCache(project.id);
    
    for (const segmentId of changedSegments) {
      const segment = project.segments.find(s => s.id === segmentId);
      await this.processSegment(segment);
      cache.set(segmentId, segment.filePath);
    }
    
    await this.saveProcessingCache(project.id, cache);
  }
}
```

### 2. 缓存策略

```typescript
class CacheManager {
  private redis: Redis;
  private localCache: LRUCache;
  
  // 多层缓存
  async get<T>(key: string): Promise<T | null> {
    // L1: 内存缓存
    let value = this.localCache.get(key);
    if (value) return value;
    
    // L2: Redis缓存
    value = await this.redis.get(key);
    if (value) {
      this.localCache.set(key, value);
      return JSON.parse(value);
    }
    
    return null;
  }
  
  // 预加载策略
  async preloadProjectData(projectId: string): Promise<void> {
    const project = await this.loadProject(projectId);
    
    // 预加载角色和场景档案
    await Promise.all([
      ...project.characters.map(c => this.cache.set(`character:${c.id}`, c)),
      ...project.scenes.map(s => this.cache.set(`scene:${s.id}`, s))
    ]);
    
    // 预加载最近的视频片段元数据
    const recentSegments = project.segments.slice(-5);
    await Promise.all(
      recentSegments.map(s => this.cache.set(`segment:${s.id}`, s))
    );
  }
}
```

### 3. 数据库优化

```sql
-- 使用物化视图加速项目统计查询
CREATE MATERIALIZED VIEW project_statistics AS
SELECT 
  p.id as project_id,
  p.name,
  COUNT(DISTINCT vs.id) as total_segments,
  COUNT(DISTINCT CASE WHEN gt.status = 'completed' THEN vs.id END) as completed_segments,
  SUM(vs.duration) as total_duration,
  SUM(vs.file_size) as total_size,
  AVG(vs.consistency_score) as avg_consistency_score
FROM projects p
LEFT JOIN script_segments ss ON ss.project_id = p.id
LEFT JOIN video_segments vs ON vs.script_segment_id = ss.id
LEFT JOIN generation_tasks gt ON gt.script_segment_id = ss.id
GROUP BY p.id, p.name;

-- 定期刷新物化视图
CREATE OR REPLACE FUNCTION refresh_project_statistics()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY project_statistics;
END;
$$ LANGUAGE plpgsql;

-- 分区表优化大数据量
CREATE TABLE generation_tasks_partitioned (
  LIKE generation_tasks INCLUDING ALL
) PARTITION BY RANGE (created_at);

CREATE TABLE generation_tasks_2024_01 PARTITION OF generation_tasks_partitioned
  FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
```

### 4. API调用优化

```typescript
class Sora2APIClient {
  private rateLimiter: RateLimiter;
  private requestQueue: PQueue;
  
  constructor() {
    // 限流器：每分钟最多10个请求
    this.rateLimiter = new RateLimiter({
      tokensPerInterval: 10,
      interval: 'minute'
    });
    
    // 请求队列
    this.requestQueue = new PQueue({
      concurrency: 3,
      interval: 1000,
      intervalCap: 3
    });
  }
  
  async generateVideo(prompt: string): Promise<VideoResult> {
    await this.rateLimiter.removeTokens(1);
    
    return this.requestQueue.add(async () => {
      const response = await this.makeRequest('/generate', {
        prompt,
        duration: 10
      });
      
      return this.pollForCompletion(response.taskId);
    });
  }
  
  // 批量请求优化
  async batchGenerate(prompts: string[]): Promise<VideoResult[]> {
    // 将请求分组，避免同时发送过多请求
    const batches = chunk(prompts, 5);
    const results: VideoResult[] = [];
    
    for (const batch of batches) {
      const batchResults = await Promise.all(
        batch.map(prompt => this.generateVideo(prompt))
      );
      results.push(...batchResults);
      
      // 批次间延迟
      await sleep(2000);
    }
    
    return results;
  }
}
```

### 5. 前端性能优化

```typescript
// 虚拟滚动优化长列表
const SegmentList: React.FC = () => {
  const rowVirtualizer = useVirtualizer({
    count: segments.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 100,
    overscan: 5
  });
  
  return (
    <div ref={parentRef} style={{ height: '600px', overflow: 'auto' }}>
      <div style={{ height: `${rowVirtualizer.getTotalSize()}px` }}>
        {rowVirtualizer.getVirtualItems().map(virtualRow => (
          <SegmentItem
            key={virtualRow.index}
            segment={segments[virtualRow.index]}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              transform: `translateY(${virtualRow.start}px)`
            }}
          />
        ))}
      </div>
    </div>
  );
};

// 视频预览懒加载
const VideoPreview: React.FC<{ segment: VideoSegment }> = ({ segment }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  return (
    <div ref={ref}>
      {isVisible ? (
        <video src={segment.filePath} controls />
      ) : (
        <div className="placeholder">加载中...</div>
      )}
    </div>
  );
};

// 使用Web Worker处理一致性检查
const consistencyWorker = new Worker('/workers/consistency-check.worker.js');

async function checkConsistency(segment: VideoSegment): Promise<ConsistencyReport> {
  return new Promise((resolve) => {
    consistencyWorker.postMessage({ segment });
    consistencyWorker.onmessage = (e) => resolve(e.data);
  });
}
```


## 安全性设计

### 1. 认证和授权

```typescript
// JWT认证
interface AuthService {
  login(credentials: Credentials): Promise<AuthToken>;
  refreshToken(refreshToken: string): Promise<AuthToken>;
  validateToken(token: string): Promise<User>;
}

// 基于角色的访问控制
enum UserRole {
  FREE = 'free',           // 免费用户：限制项目数和生成次数
  PRO = 'pro',            // 专业用户：更多配额
  ENTERPRISE = 'enterprise' // 企业用户：无限制
}

interface AccessControl {
  canCreateProject(user: User): boolean;
  canGenerateVideo(user: User, project: Project): boolean;
  getQuotaLimits(user: User): QuotaLimits;
}

interface QuotaLimits {
  maxProjects: number;
  maxSegmentsPerProject: number;
  maxGenerationsPerDay: number;
  maxStorageGB: number;
}
```

### 2. 数据安全

```typescript
// 敏感数据加密
class EncryptionService {
  // 加密Sora2 API密钥
  async encryptAPIKey(apiKey: string): Promise<string> {
    const cipher = crypto.createCipheriv('aes-256-gcm', this.key, this.iv);
    return cipher.update(apiKey, 'utf8', 'hex') + cipher.final('hex');
  }
  
  // 文件上传验证
  async validateUpload(file: File): Promise<ValidationResult> {
    // 检查文件类型
    if (!this.allowedMimeTypes.includes(file.type)) {
      throw new Error('不支持的文件类型');
    }
    
    // 检查文件大小
    if (file.size > this.maxFileSize) {
      throw new Error('文件过大');
    }
    
    // 病毒扫描（可选）
    await this.scanForMalware(file);
    
    return { valid: true };
  }
}

// 输入验证和清理
class InputValidator {
  validatePrompt(prompt: string): ValidationResult {
    // 长度限制
    if (prompt.length > 2000) {
      return { valid: false, error: 'Prompt过长' };
    }
    
    // 内容过滤（敏感词）
    if (this.containsBlockedContent(prompt)) {
      return { valid: false, error: '包含不允许的内容' };
    }
    
    return { valid: true };
  }
  
  sanitizeInput(input: string): string {
    // 移除潜在的注入攻击
    return input
      .replace(/<script[^>]*>.*?<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .trim();
  }
}
```

### 3. API安全

```typescript
// API密钥管理
class APIKeyManager {
  // 安全存储API密钥
  async storeAPIKey(userId: string, apiKey: string): Promise<void> {
    const encrypted = await this.encryption.encrypt(apiKey);
    await this.db.query(
      'INSERT INTO user_api_keys (user_id, encrypted_key) VALUES ($1, $2)',
      [userId, encrypted]
    );
  }
  
  // 使用环境变量或密钥管理服务
  getSystemAPIKey(): string {
    return process.env.SORA2_API_KEY || this.keyVault.getSecret('sora2-api-key');
  }
}

// 请求签名验证
class RequestSigner {
  signRequest(request: Request): string {
    const timestamp = Date.now();
    const payload = `${request.method}:${request.url}:${timestamp}`;
    return crypto
      .createHmac('sha256', this.secret)
      .update(payload)
      .digest('hex');
  }
  
  verifySignature(request: Request, signature: string): boolean {
    const expectedSignature = this.signRequest(request);
    return crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );
  }
}
```

## 部署架构

### 开发环境

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://user:pass@db:5432/sora_dev
      - REDIS_URL=redis://redis:6379
    volumes:
      - ./src:/app/src
      - ./projects:/app/projects
    depends_on:
      - db
      - redis

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=sora_dev
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

  ffmpeg:
    image: jrottenberg/ffmpeg:latest
    volumes:
      - ./projects:/projects

volumes:
  postgres_data:
  redis_data:
```

### 生产环境架构

```
                    ┌─────────────┐
                    │   CDN       │
                    │  (静态资源)  │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ Load Balancer│
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
   │ Web     │       │ Web     │       │ Web     │
   │ Server 1│       │ Server 2│       │ Server 3│
   └────┬────┘       └────┬────┘       └────┬────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
   │ Worker  │       │ Worker  │       │ Worker  │
   │ Node 1  │       │ Node 2  │       │ Node 3  │
   └────┬────┘       └────┬────┘       └────┬────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
   │PostgreSQL│      │  Redis  │       │  S3     │
   │ Primary  │      │ Cluster │       │ Storage │
   └────┬────┘       └─────────┘       └─────────┘
        │
   ┌────▼────┐
   │PostgreSQL│
   │ Replica  │
   └─────────┘
```

### 扩展性考虑

```typescript
// 微服务拆分（未来扩展）
interface ServiceArchitecture {
  // 核心服务
  apiGateway: 'Kong' | 'Nginx';
  
  // 业务服务
  services: {
    promptService: MicroService;
    generationService: MicroService;
    consistencyService: MicroService;
    videoProcessingService: MicroService;
    projectService: MicroService;
  };
  
  // 消息队列
  messageQueue: 'RabbitMQ' | 'Kafka';
  
  // 服务发现
  serviceDiscovery: 'Consul' | 'Eureka';
}

// 水平扩展策略
class ScalingStrategy {
  // 根据队列长度自动扩展worker
  async autoScaleWorkers(): Promise<void> {
    const queueLength = await this.queue.getLength();
    const currentWorkers = await this.getWorkerCount();
    
    if (queueLength > 100 && currentWorkers < 10) {
      await this.scaleUp(2); // 增加2个worker
    } else if (queueLength < 20 && currentWorkers > 3) {
      await this.scaleDown(1); // 减少1个worker
    }
  }
}
```

## 监控和日志

### 监控指标

```typescript
interface Metrics {
  // 业务指标
  business: {
    projectsCreated: Counter;
    videosGenerated: Counter;
    averageConsistencyScore: Gauge;
    generationSuccessRate: Gauge;
  };
  
  // 性能指标
  performance: {
    apiResponseTime: Histogram;
    videoProcessingTime: Histogram;
    queueWaitTime: Histogram;
  };
  
  // 系统指标
  system: {
    cpuUsage: Gauge;
    memoryUsage: Gauge;
    diskUsage: Gauge;
    activeConnections: Gauge;
  };
}

// Prometheus集成
class MetricsCollector {
  private registry = new Registry();
  
  constructor() {
    this.initializeMetrics();
  }
  
  recordGeneration(duration: number, success: boolean): void {
    this.metrics.business.videosGenerated.inc({ success: success.toString() });
    this.metrics.performance.videoProcessingTime.observe(duration);
  }
  
  async getMetrics(): Promise<string> {
    return this.registry.metrics();
  }
}
```

### 日志系统

```typescript
// 结构化日志
class Logger {
  log(level: LogLevel, message: string, context: LogContext): void {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...context,
      traceId: this.getTraceId()
    };
    
    // 输出到不同目标
    this.outputs.forEach(output => output.write(logEntry));
  }
  
  // 关键操作日志
  logGeneration(task: GenerationTask, result: VideoResult): void {
    this.log('info', 'Video generation completed', {
      taskId: task.id,
      projectId: task.projectId,
      mode: task.mode,
      duration: result.duration,
      consistencyScore: result.consistencyScore
    });
  }
}

// ELK Stack集成
class LogShipper {
  async shipToElasticsearch(logs: LogEntry[]): Promise<void> {
    await this.elasticsearch.bulk({
      index: 'sora-generator-logs',
      body: logs.flatMap(log => [
        { index: { _index: 'sora-generator-logs' } },
        log
      ])
    });
  }
}
```

## 未来扩展接口

### 配音功能接口

```typescript
interface VoiceoverService {
  // 文本转语音
  generateVoiceover(
    text: string,
    voice: VoiceProfile,
    options: VoiceoverOptions
  ): Promise<AudioTrack>;
  
  // 同步音频到视频
  syncAudioToVideo(
    video: VideoSegment,
    audio: AudioTrack,
    syncPoints: SyncPoint[]
  ): Promise<VideoWithAudio>;
}

interface AudioTrack {
  id: string;
  filePath: string;
  duration: number;
  format: string;
  sampleRate: number;
}

interface VoiceProfile {
  id: string;
  name: string;
  language: string;
  gender: 'male' | 'female' | 'neutral';
  style: 'narrative' | 'conversational' | 'dramatic';
}
```

### 字幕功能接口

```typescript
interface SubtitleService {
  // 创建字幕
  createSubtitle(
    text: string,
    startTime: number,
    endTime: number
  ): Subtitle;
  
  // 自动生成字幕时间轴
  autoGenerateTimeline(
    script: string,
    videoDuration: number
  ): Subtitle[];
  
  // 渲染字幕到视频
  renderSubtitles(
    video: VideoSegment,
    subtitles: Subtitle[],
    style: SubtitleStyle
  ): Promise<VideoWithSubtitles>;
  
  // 导出字幕文件
  exportSubtitles(
    subtitles: Subtitle[],
    format: 'srt' | 'vtt' | 'ass'
  ): string;
}

interface Subtitle {
  id: string;
  text: string;
  startTime: number;
  endTime: number;
  position?: SubtitlePosition;
  style?: SubtitleStyle;
}
```

## 总结

本设计文档详细描述了基于Sora2的连续视频生成系统的完整架构。系统的核心特点包括：

1. **双模式生成**：支持API自动调用和手动生成两种模式，灵活适应不同用户需求
2. **一致性保障**：通过角色档案、场景档案和参考帧机制确保视频连贯性
3. **智能Prompt构建**：自动生成结构化prompt，降低创作门槛
4. **完整工作流**：从项目创建到视频导出的端到端解决方案
5. **可扩展架构**：预留配音、字幕等功能接口，支持未来扩展

系统采用模块化设计，各服务职责清晰，便于开发、测试和维护。通过合理的缓存策略、并行处理和硬件加速，确保系统性能。安全性设计涵盖认证授权、数据加密和输入验证等多个方面。

下一步将基于此设计文档创建详细的实施任务列表。

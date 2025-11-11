-- 初始化数据库Schema
-- 创建时间: 2024-01-01
-- 描述: 创建所有核心表和索引

-- 启用UUID扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 项目表
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  settings JSONB NOT NULL DEFAULT '{}',
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 角色档案表
CREATE TABLE IF NOT EXISTS character_profiles (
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
CREATE TABLE IF NOT EXISTS scene_profiles (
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
CREATE TABLE IF NOT EXISTS script_segments (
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
CREATE TABLE IF NOT EXISTS script_segment_characters (
  script_segment_id UUID REFERENCES script_segments(id) ON DELETE CASCADE,
  character_id UUID REFERENCES character_profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (script_segment_id, character_id)
);

-- 视频片段表
CREATE TABLE IF NOT EXISTS video_segments (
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
CREATE TABLE IF NOT EXISTS generation_tasks (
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
CREATE TABLE IF NOT EXISTS project_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  snapshot JSONB NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at);
CREATE INDEX IF NOT EXISTS idx_character_profiles_project ON character_profiles(project_id);
CREATE INDEX IF NOT EXISTS idx_scene_profiles_project ON scene_profiles(project_id);
CREATE INDEX IF NOT EXISTS idx_script_segments_project_order ON script_segments(project_id, order_index);
CREATE INDEX IF NOT EXISTS idx_video_segments_script_order ON video_segments(script_segment_id, order_index);
CREATE INDEX IF NOT EXISTS idx_generation_tasks_status ON generation_tasks(status);
CREATE INDEX IF NOT EXISTS idx_generation_tasks_project ON generation_tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_project_versions_project ON project_versions(project_id, version_number);

-- 创建更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 为projects表添加更新时间触发器
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 为generation_tasks表添加更新时间触发器
CREATE TRIGGER update_generation_tasks_updated_at BEFORE UPDATE ON generation_tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 插入初始数据（可选）
-- 这里可以添加一些示例数据用于开发测试

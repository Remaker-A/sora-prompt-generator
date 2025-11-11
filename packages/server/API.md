# API 文档

## 基础信息

- **Base URL**: `http://localhost:3001/api/v1`
- **Content-Type**: `application/json`
- **Rate Limiting**: 100 requests per 15 minutes

## 响应格式

### 成功响应

```json
{
  "success": true,
  "message": "Success message",
  "data": {},
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 错误响应

```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "code": "ERROR_CODE",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 分页响应

```json
{
  "success": true,
  "message": "Success message",
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 端点列表

### 项目管理 (Projects)

#### 获取项目列表
```
GET /projects
Query Parameters:
  - page: number (optional, default: 1)
  - limit: number (optional, default: 20)
```

#### 创建项目
```
POST /projects
Body:
{
  "name": "string",
  "description": "string",
  "settings": {}
}
```

#### 获取项目详情
```
GET /projects/:id
```

#### 更新项目
```
PUT /projects/:id
Body:
{
  "name": "string",
  "description": "string",
  "settings": {}
}
```

#### 删除项目
```
DELETE /projects/:id
```

#### 获取项目版本历史
```
GET /projects/:id/versions
```

### 角色管理

#### 创建角色
```
POST /projects/:id/characters
Body:
{
  "name": "string",
  "appearance": {},
  "personality": "string",
  "consistencyKeywords": ["string"],
  "referenceImages": ["string"]
}
```

#### 更新角色
```
PUT /projects/:id/characters/:charId
```

#### 删除角色
```
DELETE /projects/:id/characters/:charId
```

### 场景管理

#### 创建场景
```
POST /projects/:id/scenes
Body:
{
  "name": "string",
  "environment": {},
  "visualStyle": {},
  "consistencyKeywords": ["string"]
}
```

#### 更新场景
```
PUT /projects/:id/scenes/:sceneId
```

#### 删除场景
```
DELETE /projects/:id/scenes/:sceneId
```

### 剧本管理

#### 创建剧本片段
```
POST /projects/:id/script
Body:
{
  "sceneId": "uuid",
  "characterIds": ["uuid"],
  "description": "string",
  "dialogue": "string",
  "duration": number
}
```

#### 更新剧本片段
```
PUT /projects/:id/script/:segmentId
```

#### 删除剧本片段
```
DELETE /projects/:id/script/:segmentId
```

#### 重新排序剧本片段
```
PUT /projects/:id/script/reorder
Body:
{
  "order": ["segmentId1", "segmentId2", ...]
}
```

### Prompt生成 (Prompts)

#### 生成单个Prompt
```
POST /prompts/generate
Body:
{
  "segmentId": "uuid",
  "sceneDescription": "string",
  "characters": ["uuid"],
  "actions": ["string"],
  "cameraAngle": "string",
  "duration": number
}
```

#### 批量生成Prompt
```
POST /prompts/batch-generate
Body:
{
  "segments": [...]
}
```

#### 优化Prompt
```
POST /prompts/optimize
Body:
{
  "prompt": "string",
  "context": {}
}
```

#### 验证一致性
```
POST /prompts/validate-consistency
Body:
{
  "prompts": ["string"]
}
```

### 视频生成 (Generation)

#### 创建生成任务
```
POST /generation/tasks
Body:
{
  "projectId": "uuid",
  "segmentId": "uuid",
  "prompt": "string",
  "mode": "api" | "manual"
}
```

#### 获取任务状态
```
GET /generation/tasks/:taskId
```

#### 重试任务
```
POST /generation/tasks/:taskId/retry
```

#### 取消任务
```
DELETE /generation/tasks/:taskId
```

#### 上传手动生成的视频
```
POST /generation/upload
Content-Type: multipart/form-data
Body:
  - taskId: string
  - video: file
```

#### 导出Prompt
```
GET /generation/export-prompt/:taskId
```

#### 获取队列状态
```
GET /generation/queue/status
```

### 视频处理 (Video)

#### 拼接视频
```
POST /video/concatenate
Body:
{
  "segmentIds": ["uuid"],
  "transitions": [...]
}
```

#### 添加过渡效果
```
POST /video/add-transition
Body:
{
  "segment1Id": "uuid",
  "segment2Id": "uuid",
  "transitionType": "fade" | "dissolve" | "wipe" | "slide",
  "duration": number
}
```

#### 裁剪视频
```
POST /video/trim
Body:
{
  "segmentId": "uuid",
  "startTime": number,
  "endTime": number
}
```

#### 导出视频
```
POST /video/export
Body:
{
  "projectId": "uuid",
  "resolution": "720p" | "1080p" | "4K",
  "format": "mp4" | "mov" | "webm"
}
```

#### 获取预览
```
GET /video/preview/:segmentId
```

#### 下载导出的视频
```
GET /video/download/:exportId
```

### 一致性检查 (Consistency)

#### 检查片段一致性
```
POST /consistency/check
Body:
{
  "segmentId": "uuid",
  "previousSegmentId": "uuid",
  "profiles": {}
}
```

#### 提取参考帧
```
POST /consistency/extract-frame
Body:
{
  "segmentId": "uuid",
  "position": "start" | "end"
}
```

#### 获取一致性报告
```
GET /consistency/report/:segmentId
```

## 错误代码

| 代码 | 描述 |
|------|------|
| 400 | Bad Request - 请求参数错误 |
| 401 | Unauthorized - 未授权 |
| 403 | Forbidden - 禁止访问 |
| 404 | Not Found - 资源不存在 |
| 429 | Too Many Requests - 请求过多 |
| 500 | Internal Server Error - 服务器错误 |
| 503 | Service Unavailable - 服务不可用 |

## 示例

### 创建项目并生成视频

```bash
# 1. 创建项目
curl -X POST http://localhost:3001/api/v1/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "我的动画项目",
    "description": "测试项目"
  }'

# 2. 创建角色
curl -X POST http://localhost:3001/api/v1/projects/{projectId}/characters \
  -H "Content-Type: application/json" \
  -d '{
    "name": "小美",
    "appearance": {
      "face": {...},
      "hair": {...}
    }
  }'

# 3. 创建场景
curl -X POST http://localhost:3001/api/v1/projects/{projectId}/scenes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "学校天台",
    "environment": {...}
  }'

# 4. 创建剧本片段
curl -X POST http://localhost:3001/api/v1/projects/{projectId}/script \
  -H "Content-Type: application/json" \
  -d '{
    "sceneId": "{sceneId}",
    "characterIds": ["{characterId}"],
    "description": "角色站在天台上",
    "duration": 10
  }'

# 5. 生成Prompt
curl -X POST http://localhost:3001/api/v1/prompts/generate \
  -H "Content-Type: application/json" \
  -d '{
    "segmentId": "{segmentId}"
  }'

# 6. 创建生成任务
curl -X POST http://localhost:3001/api/v1/generation/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "{projectId}",
    "segmentId": "{segmentId}",
    "prompt": "{generatedPrompt}",
    "mode": "api"
  }'
```

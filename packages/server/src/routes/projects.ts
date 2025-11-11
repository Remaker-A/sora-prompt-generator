import { Router } from 'express';
import ProjectService from '../services/ProjectService';
import { sendSuccess, sendPaginated } from '../utils/response';
import { validateBody, validateParams, uuidSchema } from '../middleware/validation';
import { z } from 'zod';

const router = Router();

// 验证schema
const createProjectSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  settings: z.object({
    defaultGenerationMode: z.enum(['api', 'manual']).optional(),
    videoQuality: z.enum(['draft', 'standard', 'high']).optional(),
    autoSave: z.boolean().optional(),
    strictConsistencyMode: z.boolean().optional(),
    defaultTransitionType: z.string().optional(),
    targetResolution: z.string().optional(),
  }).optional(),
});

const updateProjectSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().optional(),
  settings: z.object({
    defaultGenerationMode: z.enum(['api', 'manual']).optional(),
    videoQuality: z.enum(['draft', 'standard', 'high']).optional(),
    autoSave: z.boolean().optional(),
    strictConsistencyMode: z.boolean().optional(),
    defaultTransitionType: z.string().optional(),
    targetResolution: z.string().optional(),
  }).optional(),
});

// GET /api/v1/projects - 获取项目列表
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const result = await ProjectService.getProjects(page, limit);

    sendPaginated(
      res,
      result.projects,
      result.page,
      limit,
      result.total,
      'Projects retrieved successfully'
    );
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/projects - 创建新项目
router.post('/', validateBody(createProjectSchema), async (req, res, next) => {
  try {
    const project = await ProjectService.createProject(req.body);
    sendSuccess(res, project, 'Project created successfully', 201);
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/projects/:id - 获取项目详情
router.get('/:id', validateParams(uuidSchema), async (req, res, next) => {
  try {
    const project = await ProjectService.getProjectById(req.params.id);
    sendSuccess(res, project, 'Project retrieved successfully');
  } catch (error) {
    next(error);
  }
});

// PUT /api/v1/projects/:id - 更新项目
router.put(
  '/:id',
  validateParams(uuidSchema),
  validateBody(updateProjectSchema),
  async (req, res, next) => {
    try {
      const project = await ProjectService.updateProject(req.params.id, req.body);
      sendSuccess(res, project, 'Project updated successfully');
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/v1/projects/:id - 删除项目
router.delete('/:id', validateParams(uuidSchema), async (req, res, next) => {
  try {
    await ProjectService.deleteProject(req.params.id);
    sendSuccess(res, null, 'Project deleted successfully');
  } catch (error) {
    next(error);
  }
});

// 导入服务
import CharacterService from '../services/CharacterService';
import SceneService from '../services/SceneService';
import ScriptService from '../services/ScriptService';
import { createError } from '../middleware/errorHandler';

// 角色验证schema
const createCharacterSchema = z.object({
  name: z.string().min(1).max(255),
  appearance: z.object({}).passthrough(),
  personality: z.string().optional(),
  consistencyKeywords: z.array(z.string()).optional(),
  referenceImages: z.array(z.string()).optional(),
});

// 场景验证schema
const createSceneSchema = z.object({
  name: z.string().min(1).max(255),
  environment: z.object({}).passthrough(),
  visualStyle: z.object({}).passthrough(),
  consistencyKeywords: z.array(z.string()).optional(),
  referenceImages: z.array(z.string()).optional(),
});

// 剧本片段验证schema
const createScriptSegmentSchema = z.object({
  sceneId: z.string().uuid().optional(),
  description: z.string().min(1),
  dialogue: z.string().optional(),
  duration: z.number().min(0.1).max(10),
  characterIds: z.array(z.string().uuid()).optional(),
});

// GET /api/v1/projects/:id/versions - 获取项目历史版本
router.get('/:id/versions', validateParams(uuidSchema), async (req, res, next) => {
  try {
    // TODO: 实现版本控制功能
    sendSuccess(res, [], 'Project versions retrieved successfully');
  } catch (error) {
    next(error);
  }
});

// ===== 角色管理路由 =====

// POST /api/v1/projects/:id/characters - 创建角色
router.post(
  '/:id/characters',
  validateParams(uuidSchema),
  validateBody(createCharacterSchema),
  async (req, res, next) => {
    try {
      const character = await CharacterService.createCharacter({
        projectId: req.params.id,
        ...req.body,
      });
      sendSuccess(res, character, 'Character created successfully', 201);
    } catch (error) {
      next(error);
    }
  }
);

// PUT /api/v1/projects/:id/characters/:charId - 更新角色
router.put('/:id/characters/:charId', async (req, res, next) => {
  try {
    const character = await CharacterService.updateCharacter(req.params.charId, req.body);
    sendSuccess(res, character, 'Character updated successfully');
  } catch (error) {
    next(error);
  }
});

// DELETE /api/v1/projects/:id/characters/:charId - 删除角色
router.delete('/:id/characters/:charId', async (req, res, next) => {
  try {
    await CharacterService.deleteCharacter(req.params.charId);
    sendSuccess(res, null, 'Character deleted successfully');
  } catch (error) {
    next(error);
  }
});

// ===== 场景管理路由 =====

// POST /api/v1/projects/:id/scenes - 创建场景
router.post(
  '/:id/scenes',
  validateParams(uuidSchema),
  validateBody(createSceneSchema),
  async (req, res, next) => {
    try {
      const scene = await SceneService.createScene({
        projectId: req.params.id,
        ...req.body,
      });
      sendSuccess(res, scene, 'Scene created successfully', 201);
    } catch (error) {
      next(error);
    }
  }
);

// PUT /api/v1/projects/:id/scenes/:sceneId - 更新场景
router.put('/:id/scenes/:sceneId', async (req, res, next) => {
  try {
    const scene = await SceneService.updateScene(req.params.sceneId, req.body);
    sendSuccess(res, scene, 'Scene updated successfully');
  } catch (error) {
    next(error);
  }
});

// DELETE /api/v1/projects/:id/scenes/:sceneId - 删除场景
router.delete('/:id/scenes/:sceneId', async (req, res, next) => {
  try {
    await SceneService.deleteScene(req.params.sceneId);
    sendSuccess(res, null, 'Scene deleted successfully');
  } catch (error) {
    next(error);
  }
});

// ===== 剧本管理路由 =====

// POST /api/v1/projects/:id/script - 创建剧本片段
router.post(
  '/:id/script',
  validateParams(uuidSchema),
  validateBody(createScriptSegmentSchema),
  async (req, res, next) => {
    try {
      const segment = await ScriptService.createSegment({
        projectId: req.params.id,
        ...req.body,
      });
      sendSuccess(res, segment, 'Script segment created successfully', 201);
    } catch (error) {
      next(error);
    }
  }
);

// PUT /api/v1/projects/:id/script/:segmentId - 更新剧本片段
router.put('/:id/script/:segmentId', async (req, res, next) => {
  try {
    const segment = await ScriptService.updateSegment(req.params.segmentId, req.body);
    sendSuccess(res, segment, 'Script segment updated successfully');
  } catch (error) {
    next(error);
  }
});

// DELETE /api/v1/projects/:id/script/:segmentId - 删除剧本片段
router.delete('/:id/script/:segmentId', async (req, res, next) => {
  try {
    await ScriptService.deleteSegment(req.params.segmentId);
    sendSuccess(res, null, 'Script segment deleted successfully');
  } catch (error) {
    next(error);
  }
});

// PUT /api/v1/projects/:id/script/reorder - 重新排序剧本片段
router.put(
  '/:id/script/reorder',
  validateParams(uuidSchema),
  async (req, res, next) => {
    try {
      const { order } = req.body;
      if (!Array.isArray(order)) {
        throw createError('Order must be an array of segment IDs', 400);
      }
      await ScriptService.reorderSegments(req.params.id, order);
      sendSuccess(res, null, 'Script segments reordered successfully');
    } catch (error) {
      next(error);
    }
  }
);

export default router;

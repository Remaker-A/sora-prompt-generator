import { Router } from 'express';
import { InteractiveFlowManager } from '../prompt/InteractiveFlowManager';

const router = Router();
const flowManager = new InteractiveFlowManager();

// POST /api/v1/prompts/generate - 生成单个片段的Prompt
router.post('/generate', async (req, res, next) => {
  try {
    // TODO: 实现Prompt生成逻辑
    res.json({
      message: 'Prompt generated',
      data: {
        prompt: '',
        negativePrompt: '',
        metadata: {},
      },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/batch-generate - 批量生成Prompt
router.post('/batch-generate', async (req, res, next) => {
  try {
    // TODO: 实现批量Prompt生成逻辑
    res.json({
      message: 'Prompts generated',
      data: {
        prompts: [],
      },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/optimize - 优化Prompt
router.post('/optimize', async (req, res, next) => {
  try {
    // TODO: 实现Prompt优化逻辑（使用ChatGPT）
    res.json({
      message: 'Prompt optimized',
      data: {
        optimizedPrompt: '',
        changes: [],
        consistencyScore: 0,
        suggestions: [],
      },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/validate-consistency - 验证一致性
router.post('/validate-consistency', async (req, res, next) => {
  try {
    // TODO: 实现一致性验证逻辑
    res.json({
      message: 'Consistency validated',
      data: {
        valid: true,
        issues: [],
        score: 0,
      },
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// 交互式 Prompt 生成流程 API
// 支持分层填空式、平铺填空式和自动生成三种模式
// ============================================================================

// POST /api/v1/prompts/interactive/start - 开始交互式流程
router.post('/interactive/start', async (req, res, next) => {
  try {
    const { userInput } = req.body;

    if (!userInput || typeof userInput !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'userInput is required and must be a string'
      });
    }

    const result = flowManager.startFlow(userInput);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/interactive/select-input-mode - 选择输入模式
router.post('/interactive/select-input-mode', async (req, res, next) => {
  try {
    const { sessionId, inputMode } = req.body;

    if (!sessionId || !inputMode) {
      return res.status(400).json({
        success: false,
        message: 'sessionId and inputMode are required'
      });
    }

    const result = flowManager.selectInputMode(sessionId, inputMode);

    res.json({
      success: result.success,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/interactive/submit-answer - 提交答案
router.post('/interactive/submit-answer', async (req, res, next) => {
  try {
    const { sessionId, answer } = req.body;

    if (!sessionId || answer === undefined) {
      return res.status(400).json({
        success: false,
        message: 'sessionId and answer are required'
      });
    }

    const result = flowManager.submitGuidedAnswer(sessionId, answer);

    res.json({
      success: result.success,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/interactive/go-back - 返回上一步
router.post('/interactive/go-back', async (req, res, next) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: 'sessionId is required'
      });
    }

    const result = flowManager.goBackStep(sessionId);

    res.json({
      success: result.success,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/prompts/interactive/progress/:sessionId - 获取进度
router.get('/interactive/progress/:sessionId', async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    const progress = flowManager.getProgress(sessionId);

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Session not found or progress not available'
      });
    }

    res.json({
      success: true,
      data: progress
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/interactive/select-generation-mode - 选择生成模式
router.post('/interactive/select-generation-mode', async (req, res, next) => {
  try {
    const { sessionId, generationMode } = req.body;

    if (!sessionId || !generationMode) {
      return res.status(400).json({
        success: false,
        message: 'sessionId and generationMode are required'
      });
    }

    const result = flowManager.selectGenerationMode(sessionId, generationMode);

    res.json({
      success: result.success,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/prompts/interactive/generate - 生成最终 prompt
router.post('/interactive/generate', async (req, res, next) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: 'sessionId is required'
      });
    }

    const result = flowManager.confirmAndGenerate(sessionId);

    res.json({
      success: result.success,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/prompts/interactive/status/:sessionId - 获取会话状态
router.get('/interactive/status/:sessionId', async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    const status = flowManager.getSessionStatus(sessionId);

    if (!status.exists) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.json({
      success: true,
      data: status
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/v1/prompts/interactive/session/:sessionId - 取消会话
router.delete('/interactive/session/:sessionId', async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    flowManager.cancelSession(sessionId);

    res.json({
      success: true,
      message: 'Session cancelled'
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/prompts/interactive/active-sessions - 获取活跃会话
router.get('/interactive/active-sessions', async (req, res, next) => {
  try {
    const sessions = flowManager.getActiveSessions();

    res.json({
      success: true,
      data: {
        count: sessions.length,
        sessions: sessions.map(s => ({
          sessionId: s.sessionId,
          stage: s.stage,
          inputMode: s.inputMode,
          createdAt: s.createdAt
        }))
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;

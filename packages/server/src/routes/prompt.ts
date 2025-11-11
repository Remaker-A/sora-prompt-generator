/**
 * Prompt 交互式生成路由
 * 支持分层填空式、平铺填空式和自动生成三种模式
 */

import { Router } from 'express';
import { InteractiveFlowManager } from '../prompt/InteractiveFlowManager';

const router = Router();
const flowManager = new InteractiveFlowManager();

/**
 * POST /api/v1/prompt/start
 * 开始交互式 prompt 生成流程
 */
router.post('/start', async (req, res, next) => {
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

/**
 * POST /api/v1/prompt/select-input-mode
 * 选择输入模式（分层填空/平铺填空/自动生成）
 */
router.post('/select-input-mode', async (req, res, next) => {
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

/**
 * POST /api/v1/prompt/submit-answer
 * 提交填空式答案
 */
router.post('/submit-answer', async (req, res, next) => {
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

/**
 * POST /api/v1/prompt/go-back
 * 返回上一步（仅分层模式支持）
 */
router.post('/go-back', async (req, res, next) => {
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

/**
 * GET /api/v1/prompt/progress/:sessionId
 * 获取当前进度（仅分层模式支持）
 */
router.get('/progress/:sessionId', async (req, res, next) => {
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

/**
 * POST /api/v1/prompt/select-generation-mode
 * 选择生成模式（单次/序列）
 */
router.post('/select-generation-mode', async (req, res, next) => {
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

/**
 * POST /api/v1/prompt/generate
 * 确认并生成最终 prompt
 */
router.post('/generate', async (req, res, next) => {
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

/**
 * GET /api/v1/prompt/status/:sessionId
 * 获取会话状态
 */
router.get('/status/:sessionId', async (req, res, next) => {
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

/**
 * DELETE /api/v1/prompt/session/:sessionId
 * 取消会话
 */
router.delete('/session/:sessionId', async (req, res, next) => {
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

/**
 * GET /api/v1/prompt/active-sessions
 * 获取所有活跃会话
 */
router.get('/active-sessions', async (req, res, next) => {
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

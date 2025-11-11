import { Router } from 'express';
import projectRoutes from './projects';
import promptRoutes from './prompts';
import generationRoutes from './generation';
import videoRoutes from './video';
import consistencyRoutes from './consistency';

const router = Router();

// API版本前缀
const API_VERSION = '/v1';

// 挂载各模块路由
router.use(`${API_VERSION}/projects`, projectRoutes);
router.use(`${API_VERSION}/prompts`, promptRoutes);
router.use(`${API_VERSION}/generation`, generationRoutes);
router.use(`${API_VERSION}/video`, videoRoutes);
router.use(`${API_VERSION}/consistency`, consistencyRoutes);

// API根路径
router.get('/', (req, res) => {
  res.json({
    message: 'Sora2 Continuous Video Generator API',
    version: '1.0.0',
    endpoints: {
      projects: `${API_VERSION}/projects`,
      prompts: `${API_VERSION}/prompts`,
      generation: `${API_VERSION}/generation`,
      video: `${API_VERSION}/video`,
      consistency: `${API_VERSION}/consistency`,
    },
  });
});

export default router;

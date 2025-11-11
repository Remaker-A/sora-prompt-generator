export const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Sora2 Continuous Video Generator API',
    version: '1.0.0',
    description: '基于Sora2的连续视频生成系统API文档',
    contact: {
      name: 'API Support',
    },
  },
  servers: [
    {
      url: 'http://localhost:3001',
      description: 'Development server',
    },
    {
      url: 'https://api.example.com',
      description: 'Production server',
    },
  ],
  tags: [
    {
      name: 'Projects',
      description: '项目管理相关接口',
    },
    {
      name: 'Prompts',
      description: 'Prompt生成和优化接口',
    },
    {
      name: 'Generation',
      description: '视频生成任务管理接口',
    },
    {
      name: 'Video',
      description: '视频处理接口',
    },
    {
      name: 'Consistency',
      description: '一致性检查接口',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'object',
            properties: {
              message: {
                type: 'string',
              },
              stack: {
                type: 'string',
              },
            },
          },
        },
      },
      Project: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
          },
          name: {
            type: 'string',
          },
          description: {
            type: 'string',
          },
          settings: {
            type: 'object',
          },
          metadata: {
            type: 'object',
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      CharacterProfile: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
          },
          projectId: {
            type: 'string',
            format: 'uuid',
          },
          name: {
            type: 'string',
          },
          appearance: {
            type: 'object',
          },
          personality: {
            type: 'string',
          },
          consistencyKeywords: {
            type: 'array',
            items: {
              type: 'string',
            },
          },
          referenceImages: {
            type: 'array',
            items: {
              type: 'string',
            },
          },
        },
      },
      GenerationTask: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
          },
          projectId: {
            type: 'string',
            format: 'uuid',
          },
          prompt: {
            type: 'string',
          },
          mode: {
            type: 'string',
            enum: ['api', 'manual'],
          },
          status: {
            type: 'string',
            enum: ['pending', 'queued', 'generating', 'waiting_upload', 'completed', 'failed', 'cancelled'],
          },
          priority: {
            type: 'integer',
          },
        },
      },
    },
  },
};

export const swaggerOptions = {
  swaggerDefinition,
  apis: ['./src/routes/*.ts'], // 路由文件路径
};

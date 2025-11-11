import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';
import { createError } from './errorHandler';

/**
 * 验证请求体的中间件工厂函数
 */
export const validateBody = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        }));
        next(
          createError(
            `Validation failed: ${errors.map((e) => `${e.path}: ${e.message}`).join(', ')}`,
            400
          )
        );
      } else {
        next(error);
      }
    }
  };
};

/**
 * 验证查询参数的中间件工厂函数
 */
export const validateQuery = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.query);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        }));
        next(
          createError(
            `Query validation failed: ${errors.map((e) => `${e.path}: ${e.message}`).join(', ')}`,
            400
          )
        );
      } else {
        next(error);
      }
    }
  };
};

/**
 * 验证路径参数的中间件工厂函数
 */
export const validateParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.params);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        }));
        next(
          createError(
            `Params validation failed: ${errors.map((e) => `${e.path}: ${e.message}`).join(', ')}`,
            400
          )
        );
      } else {
        next(error);
      }
    }
  };
};

// 常用的验证schema
export const uuidSchema = z.object({
  id: z.string().uuid('Invalid UUID format'),
});

export const paginationSchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
  limit: z.string().regex(/^\d+$/).transform(Number).optional(),
});

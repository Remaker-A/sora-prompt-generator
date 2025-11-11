import { Request, Response, NextFunction } from 'express';
import RedisClient from '../config/redis';
import { createError } from './errorHandler';

interface RateLimitOptions {
  windowMs: number; // 时间窗口（毫秒）
  maxRequests: number; // 最大请求数
  keyPrefix?: string; // Redis键前缀
}

/**
 * 基于Redis的速率限制中间件
 */
export const rateLimiter = (options: RateLimitOptions) => {
  const { windowMs, maxRequests, keyPrefix = 'ratelimit' } = options;

  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // 使用IP地址作为标识
      const identifier = req.ip || req.socket.remoteAddress || 'unknown';
      const key = `${keyPrefix}:${identifier}`;

      // 获取当前计数
      const current = await RedisClient.get(key);
      const count = current ? parseInt(current, 10) : 0;

      if (count >= maxRequests) {
        // 超过限制
        const ttl = await RedisClient.getClient().ttl(key);
        res.setHeader('X-RateLimit-Limit', maxRequests.toString());
        res.setHeader('X-RateLimit-Remaining', '0');
        res.setHeader('X-RateLimit-Reset', (Date.now() + ttl * 1000).toString());

        return next(
          createError(
            `Too many requests. Please try again in ${ttl} seconds.`,
            429
          )
        );
      }

      // 增加计数
      if (count === 0) {
        // 第一次请求，设置过期时间
        await RedisClient.set(key, '1', Math.floor(windowMs / 1000));
      } else {
        // 增加计数
        await RedisClient.getClient().incr(key);
      }

      // 设置响应头
      res.setHeader('X-RateLimit-Limit', maxRequests.toString());
      res.setHeader('X-RateLimit-Remaining', (maxRequests - count - 1).toString());

      next();
    } catch (error) {
      // 如果Redis出错，不阻止请求
      console.error('Rate limiter error:', error);
      next();
    }
  };
};

// 预定义的速率限制配置
export const apiLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15分钟
  maxRequests: 100, // 100个请求
  keyPrefix: 'api',
});

export const strictLimiter = rateLimiter({
  windowMs: 60 * 1000, // 1分钟
  maxRequests: 10, // 10个请求
  keyPrefix: 'strict',
});

export const uploadLimiter = rateLimiter({
  windowMs: 60 * 60 * 1000, // 1小时
  maxRequests: 20, // 20个上传
  keyPrefix: 'upload',
});

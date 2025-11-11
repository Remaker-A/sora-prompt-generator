import { createClient, RedisClientType } from 'redis';
import dotenv from 'dotenv';

dotenv.config();

class RedisClient {
  private client: RedisClientType;
  private static instance: RedisClient;
  private isConnected: boolean = false;

  private constructor() {
    const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

    this.client = createClient({
      url: redisUrl,
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > 10) {
            console.error('❌ Redis: Too many reconnection attempts');
            return new Error('Too many reconnection attempts');
          }
          // 指数退避重连策略
          return Math.min(retries * 100, 3000);
        },
      },
    });

    // 监听连接事件
    this.client.on('connect', () => {
      console.log('🔄 Redis: Connecting...');
    });

    this.client.on('ready', () => {
      console.log('✅ Redis: Connection established');
      this.isConnected = true;
    });

    this.client.on('error', (err) => {
      console.error('❌ Redis error:', err);
      this.isConnected = false;
    });

    this.client.on('end', () => {
      console.log('🔌 Redis: Connection closed');
      this.isConnected = false;
    });

    this.client.on('reconnecting', () => {
      console.log('🔄 Redis: Reconnecting...');
    });
  }

  public static getInstance(): RedisClient {
    if (!RedisClient.instance) {
      RedisClient.instance = new RedisClient();
    }
    return RedisClient.instance;
  }

  public async connect(): Promise<void> {
    if (!this.isConnected) {
      await this.client.connect();
    }
  }

  public getClient(): RedisClientType {
    return this.client;
  }

  public async disconnect(): Promise<void> {
    if (this.isConnected) {
      await this.client.quit();
    }
  }

  // 测试连接
  public async testConnection(): Promise<boolean> {
    try {
      await this.connect();
      const pong = await this.client.ping();
      console.log('✅ Redis connection test successful:', pong);
      return true;
    } catch (error) {
      console.error('❌ Redis connection test failed:', error);
      return false;
    }
  }

  // 常用操作封装
  public async get(key: string): Promise<string | null> {
    return await this.client.get(key);
  }

  public async set(key: string, value: string, expirySeconds?: number): Promise<void> {
    if (expirySeconds) {
      await this.client.setEx(key, expirySeconds, value);
    } else {
      await this.client.set(key, value);
    }
  }

  public async del(key: string): Promise<number> {
    return await this.client.del(key);
  }

  public async exists(key: string): Promise<number> {
    return await this.client.exists(key);
  }

  public async expire(key: string, seconds: number): Promise<boolean> {
    return await this.client.expire(key, seconds);
  }

  // Hash操作
  public async hGet(key: string, field: string): Promise<string | undefined> {
    return await this.client.hGet(key, field);
  }

  public async hSet(key: string, field: string, value: string): Promise<number> {
    return await this.client.hSet(key, field, value);
  }

  public async hGetAll(key: string): Promise<Record<string, string>> {
    return await this.client.hGetAll(key);
  }

  public async hDel(key: string, field: string): Promise<number> {
    return await this.client.hDel(key, field);
  }

  // 有序集合操作（用于队列）
  public async zAdd(key: string, score: number, member: string): Promise<number> {
    return await this.client.zAdd(key, { score, value: member });
  }

  public async zPopMax(key: string, count: number = 1): Promise<any[]> {
    return await this.client.zPopMax(key, count);
  }

  public async zCard(key: string): Promise<number> {
    return await this.client.zCard(key);
  }

  public async zRange(key: string, start: number, stop: number): Promise<string[]> {
    return await this.client.zRange(key, start, stop);
  }

  // 列表操作
  public async lPush(key: string, ...values: string[]): Promise<number> {
    return await this.client.lPush(key, values);
  }

  public async rPush(key: string, ...values: string[]): Promise<number> {
    return await this.client.rPush(key, values);
  }

  public async lPop(key: string): Promise<string | null> {
    return await this.client.lPop(key);
  }

  public async rPop(key: string): Promise<string | null> {
    return await this.client.rPop(key);
  }

  public async lLen(key: string): Promise<number> {
    return await this.client.lLen(key);
  }
}

export default RedisClient.getInstance();

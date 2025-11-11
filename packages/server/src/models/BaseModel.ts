import Database from '../config/database';
import { Pool, QueryResult } from 'pg';

/**
 * 基础模型类
 * 提供通用的CRUD操作
 */
export abstract class BaseModel<T> {
  protected tableName: string;
  protected db: Pool;

  constructor(tableName: string) {
    this.tableName = tableName;
    this.db = Database.getPool();
  }

  /**
   * 查找所有记录
   */
  async findAll(conditions?: Partial<T>, limit?: number, offset?: number): Promise<T[]> {
    let query = `SELECT * FROM ${this.tableName}`;
    const params: any[] = [];
    let paramIndex = 1;

    if (conditions && Object.keys(conditions).length > 0) {
      const whereClauses = Object.keys(conditions).map((key) => {
        params.push(conditions[key as keyof T]);
        return `${key} = $${paramIndex++}`;
      });
      query += ` WHERE ${whereClauses.join(' AND ')}`;
    }

    query += ' ORDER BY created_at DESC';

    if (limit) {
      query += ` LIMIT $${paramIndex++}`;
      params.push(limit);
    }

    if (offset) {
      query += ` OFFSET $${paramIndex++}`;
      params.push(offset);
    }

    const result = await this.db.query(query, params);
    return result.rows as T[];
  }

  /**
   * 根据ID查找单条记录
   */
  async findById(id: string): Promise<T | null> {
    const query = `SELECT * FROM ${this.tableName} WHERE id = $1`;
    const result = await this.db.query(query, [id]);
    return result.rows[0] || null;
  }

  /**
   * 查找单条记录
   */
  async findOne(conditions: Partial<T>): Promise<T | null> {
    const keys = Object.keys(conditions);
    const values = Object.values(conditions);
    const whereClauses = keys.map((key, index) => `${key} = $${index + 1}`);

    const query = `SELECT * FROM ${this.tableName} WHERE ${whereClauses.join(' AND ')} LIMIT 1`;
    const result = await this.db.query(query, values);
    return result.rows[0] || null;
  }

  /**
   * 创建记录
   */
  async create(data: Partial<T>): Promise<T> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const placeholders = keys.map((_, index) => `$${index + 1}`);

    const query = `
      INSERT INTO ${this.tableName} (${keys.join(', ')})
      VALUES (${placeholders.join(', ')})
      RETURNING *
    `;

    const result = await this.db.query(query, values);
    return result.rows[0] as T;
  }

  /**
   * 更新记录
   */
  async update(id: string, data: Partial<T>): Promise<T | null> {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const setClauses = keys.map((key, index) => `${key} = $${index + 1}`);

    const query = `
      UPDATE ${this.tableName}
      SET ${setClauses.join(', ')}
      WHERE id = $${keys.length + 1}
      RETURNING *
    `;

    const result = await this.db.query(query, [...values, id]);
    return result.rows[0] || null;
  }

  /**
   * 删除记录
   */
  async delete(id: string): Promise<boolean> {
    const query = `DELETE FROM ${this.tableName} WHERE id = $1`;
    const result = await this.db.query(query, [id]);
    return (result.rowCount ?? 0) > 0;
  }

  /**
   * 计数
   */
  async count(conditions?: Partial<T>): Promise<number> {
    let query = `SELECT COUNT(*) FROM ${this.tableName}`;
    const params: any[] = [];

    if (conditions && Object.keys(conditions).length > 0) {
      const whereClauses = Object.keys(conditions).map((key, index) => {
        params.push(conditions[key as keyof T]);
        return `${key} = $${index + 1}`;
      });
      query += ` WHERE ${whereClauses.join(' AND ')}`;
    }

    const result = await this.db.query(query, params);
    return parseInt(result.rows[0].count, 10);
  }

  /**
   * 批量创建
   */
  async createMany(dataArray: Partial<T>[]): Promise<T[]> {
    if (dataArray.length === 0) return [];

    const keys = Object.keys(dataArray[0]);
    const placeholders = dataArray
      .map((_, rowIndex) => {
        const rowPlaceholders = keys.map(
          (_, colIndex) => `$${rowIndex * keys.length + colIndex + 1}`
        );
        return `(${rowPlaceholders.join(', ')})`;
      })
      .join(', ');

    const values = dataArray.flatMap((data) => Object.values(data));

    const query = `
      INSERT INTO ${this.tableName} (${keys.join(', ')})
      VALUES ${placeholders}
      RETURNING *
    `;

    const result = await this.db.query(query, values);
    return result.rows as T[];
  }

  /**
   * 执行原始查询
   */
  async query(sql: string, params?: any[]): Promise<QueryResult> {
    return await this.db.query(sql, params);
  }

  /**
   * 在事务中执行操作
   */
  async transaction<R>(callback: (client: any) => Promise<R>): Promise<R> {
    return await Database.transaction(callback);
  }
}

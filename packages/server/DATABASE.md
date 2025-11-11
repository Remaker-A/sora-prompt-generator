# 数据库管理指南

## 数据库Schema

本项目使用PostgreSQL作为主数据库，Redis作为缓存和队列管理。

### 核心表结构

1. **projects** - 项目表
2. **character_profiles** - 角色档案表
3. **scene_profiles** - 场景档案表
4. **script_segments** - 剧本片段表
5. **script_segment_characters** - 剧本片段-角色关联表
6. **video_segments** - 视频片段表
7. **generation_tasks** - 生成任务表
8. **project_versions** - 项目版本表
9. **migrations** - 迁移记录表

## 管理命令

### 测试连接

```bash
npm run db:test
```

测试PostgreSQL和Redis连接是否正常。

### 运行迁移

```bash
npm run db:migrate
```

执行所有未运行的数据库迁移脚本。迁移脚本位于 `migrations/` 目录。

### 重置数据库（开发环境）

```bash
npm run db:reset
```

⚠️ **警告**: 这将删除所有表和数据！仅用于开发环境。

重置后需要重新运行迁移：
```bash
npm run db:migrate
```

## 创建新迁移

1. 在 `migrations/` 目录创建新的SQL文件
2. 文件命名格式：`{序号}_{描述}.sql`
   - 例如：`002_add_user_table.sql`
3. 编写SQL语句
4. 运行 `npm run db:migrate`

### 迁移文件示例

```sql
-- 002_add_user_table.sql
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
```

## 数据库连接配置

在 `.env` 文件中配置：

```env
# 方式1: 使用完整连接字符串
DATABASE_URL=postgresql://user:password@localhost:5432/sora_generator

# 方式2: 使用单独的配置项
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sora_generator
DB_USER=sora_user
DB_PASSWORD=sora_password
```

## Redis配置

```env
REDIS_URL=redis://localhost:6379
```

## 常见问题

### 连接被拒绝

确保PostgreSQL和Redis正在运行：

```bash
# 检查PostgreSQL
pg_isready

# 检查Redis
redis-cli ping
```

### 权限错误

确保数据库用户有足够的权限：

```sql
GRANT ALL PRIVILEGES ON DATABASE sora_generator TO sora_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO sora_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO sora_user;
```

### 迁移失败

如果迁移失败，检查：
1. SQL语法是否正确
2. 表是否已存在
3. 外键约束是否满足

可以手动回滚：
```bash
npm run db:reset
npm run db:migrate
```

## 备份和恢复

### 备份数据库

```bash
pg_dump -U sora_user -d sora_generator > backup.sql
```

### 恢复数据库

```bash
psql -U sora_user -d sora_generator < backup.sql
```

## 性能优化

### 查看慢查询

```sql
SELECT * FROM pg_stat_statements 
ORDER BY total_exec_time DESC 
LIMIT 10;
```

### 分析表

```sql
ANALYZE projects;
ANALYZE video_segments;
```

### 重建索引

```sql
REINDEX TABLE projects;
```

## 监控

### 查看活动连接

```sql
SELECT * FROM pg_stat_activity 
WHERE datname = 'sora_generator';
```

### 查看表大小

```sql
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

import fs from 'fs';
import path from 'path';
import Database from '../config/database';

async function runMigrations() {
  console.log('🚀 Starting database migrations...\n');

  try {
    // 测试数据库连接
    const isConnected = await Database.testConnection();
    if (!isConnected) {
      throw new Error('Failed to connect to database');
    }

    // 创建migrations表（如果不存在）
    await Database.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);

    // 获取已执行的迁移
    const executedMigrations = await Database.query(
      'SELECT name FROM migrations ORDER BY id'
    );
    const executedNames = new Set(executedMigrations.rows.map((row) => row.name));

    // 读取迁移文件
    const migrationsDir = path.join(__dirname, '../../migrations');
    const files = fs
      .readdirSync(migrationsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort();

    console.log(`Found ${files.length} migration files\n`);

    let executedCount = 0;

    // 执行未运行的迁移
    for (const file of files) {
      const migrationName = file.replace('.sql', '');

      if (executedNames.has(migrationName)) {
        console.log(`⏭️  Skipping ${migrationName} (already executed)`);
        continue;
      }

      console.log(`▶️  Executing ${migrationName}...`);

      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf-8');

      try {
        // 在事务中执行迁移
        await Database.transaction(async (client) => {
          await client.query(sql);
          await client.query('INSERT INTO migrations (name) VALUES ($1)', [migrationName]);
        });

        console.log(`✅ ${migrationName} executed successfully\n`);
        executedCount++;
      } catch (error) {
        console.error(`❌ Failed to execute ${migrationName}:`, error);
        throw error;
      }
    }

    if (executedCount === 0) {
      console.log('✨ All migrations are up to date!');
    } else {
      console.log(`\n✅ Successfully executed ${executedCount} migration(s)`);
    }

    await Database.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    await Database.close();
    process.exit(1);
  }
}

// 运行迁移
runMigrations();

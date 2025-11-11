import Database from '../config/database';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function resetDatabase() {
  console.log('⚠️  WARNING: This will delete ALL data in the database!\n');

  rl.question('Are you sure you want to reset the database? (yes/no): ', async (answer) => {
    if (answer.toLowerCase() !== 'yes') {
      console.log('❌ Database reset cancelled');
      rl.close();
      process.exit(0);
    }

    try {
      console.log('\n🗑️  Dropping all tables...');

      // 删除所有表
      await Database.query(`
        DROP TABLE IF EXISTS migrations CASCADE;
        DROP TABLE IF EXISTS project_versions CASCADE;
        DROP TABLE IF EXISTS generation_tasks CASCADE;
        DROP TABLE IF EXISTS video_segments CASCADE;
        DROP TABLE IF EXISTS script_segment_characters CASCADE;
        DROP TABLE IF EXISTS script_segments CASCADE;
        DROP TABLE IF EXISTS scene_profiles CASCADE;
        DROP TABLE IF EXISTS character_profiles CASCADE;
        DROP TABLE IF EXISTS projects CASCADE;
        DROP FUNCTION IF EXISTS update_updated_at_column CASCADE;
      `);

      console.log('✅ All tables dropped successfully\n');
      console.log('💡 Run "npm run db:migrate" to recreate the schema');

      await Database.close();
      rl.close();
      process.exit(0);
    } catch (error) {
      console.error('❌ Failed to reset database:', error);
      await Database.close();
      rl.close();
      process.exit(1);
    }
  });
}

resetDatabase();

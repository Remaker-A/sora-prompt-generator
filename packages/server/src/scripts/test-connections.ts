import Database from '../config/database';
import RedisClient from '../config/redis';

async function testConnections() {
  console.log('🧪 Testing database and Redis connections...\n');

  try {
    // Test PostgreSQL
    console.log('1️⃣  Testing PostgreSQL connection...');
    const dbConnected = await Database.testConnection();
    
    if (dbConnected) {
      // Get database info
      const result = await Database.query(`
        SELECT 
          current_database() as database,
          current_user as user,
          version() as version
      `);
      console.log('   Database:', result.rows[0].database);
      console.log('   User:', result.rows[0].user);
      console.log('   Version:', result.rows[0].version.split(',')[0]);
    }

    console.log('');

    // Test Redis
    console.log('2️⃣  Testing Redis connection...');
    await RedisClient.connect();
    const redisConnected = await RedisClient.testConnection();
    
    if (redisConnected) {
      // Test basic operations
      await RedisClient.set('test:key', 'test-value', 10);
      const value = await RedisClient.get('test:key');
      console.log('   Test write/read:', value === 'test-value' ? '✅ Success' : '❌ Failed');
      await RedisClient.del('test:key');
    }

    console.log('');

    // Summary
    if (dbConnected && redisConnected) {
      console.log('✅ All connections successful!\n');
      console.log('You can now run:');
      console.log('  npm run db:migrate  - to create database schema');
      console.log('  npm run dev         - to start the development server');
    } else {
      console.log('❌ Some connections failed. Please check your configuration.\n');
      if (!dbConnected) {
        console.log('PostgreSQL connection failed. Check:');
        console.log('  - Is PostgreSQL running?');
        console.log('  - Are the credentials in .env correct?');
        console.log('  - Can you connect manually: psql -U sora_user -d sora_generator');
      }
      if (!redisConnected) {
        console.log('Redis connection failed. Check:');
        console.log('  - Is Redis running?');
        console.log('  - Is the Redis URL in .env correct?');
        console.log('  - Can you connect manually: redis-cli ping');
      }
    }

    await Database.close();
    await RedisClient.disconnect();
    process.exit(dbConnected && redisConnected ? 0 : 1);
  } catch (error) {
    console.error('\n❌ Connection test failed:', error);
    await Database.close();
    await RedisClient.disconnect();
    process.exit(1);
  }
}

testConnections();

#!/usr/bin/env node

/**
 * 基础设施测试脚本
 * 自动检查项目配置和依赖
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkCommand(command, name, minVersion) {
  try {
    const output = execSync(command, { encoding: 'utf-8', stdio: 'pipe' });
    const version = output.trim().split('\n')[0];
    log(`✅ ${name}: ${version}`, 'green');
    return true;
  } catch (error) {
    log(`❌ ${name}: Not found or not in PATH`, 'red');
    if (minVersion) {
      log(`   Required: ${minVersion}`, 'yellow');
    }
    return false;
  }
}

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    log(`✅ ${description}`, 'green');
    return true;
  } else {
    log(`❌ ${description}`, 'red');
    log(`   Missing: ${filePath}`, 'yellow');
    return false;
  }
}

function checkDirectory(dirPath, description) {
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    const files = fs.readdirSync(dirPath);
    log(`✅ ${description} (${files.length} items)`, 'green');
    return true;
  } else {
    log(`❌ ${description}`, 'red');
    return false;
  }
}

async function main() {
  log('\n🧪 Testing Project Infrastructure\n', 'blue');

  let allPassed = true;

  // 1. 检查Node.js环境
  log('1️⃣  Checking Node.js Environment', 'blue');
  allPassed &= checkCommand('node --version', 'Node.js', '>= 18.0.0');
  allPassed &= checkCommand('npm --version', 'npm', '>= 9.0.0');
  console.log('');

  // 2. 检查数据库工具
  log('2️⃣  Checking Database Tools', 'blue');
  checkCommand('psql --version', 'PostgreSQL', '>= 15');
  checkCommand('redis-cli --version', 'Redis', '>= 7');
  console.log('');

  // 3. 检查FFmpeg
  log('3️⃣  Checking Video Processing Tools', 'blue');
  checkCommand('ffmpeg -version', 'FFmpeg', 'latest');
  console.log('');

  // 4. 检查项目结构
  log('4️⃣  Checking Project Structure', 'blue');
  allPassed &= checkFile('package.json', 'Root package.json');
  allPassed &= checkFile('tsconfig.json', 'TypeScript config');
  allPassed &= checkFile('.eslintrc.json', 'ESLint config');
  allPassed &= checkFile('.prettierrc.json', 'Prettier config');
  allPassed &= checkFile('docker-compose.yml', 'Docker Compose config');
  console.log('');

  // 5. 检查后端文件
  log('5️⃣  Checking Backend Files', 'blue');
  allPassed &= checkFile('packages/server/package.json', 'Server package.json');
  allPassed &= checkFile('packages/server/tsconfig.json', 'Server TypeScript config');
  allPassed &= checkFile('packages/server/.env.example', 'Server env example');
  allPassed &= checkFile('packages/server/src/index.ts', 'Server entry point');
  allPassed &= checkDirectory('packages/server/src/routes', 'Server routes');
  allPassed &= checkDirectory('packages/server/src/config', 'Server config');
  allPassed &= checkDirectory('packages/server/migrations', 'Database migrations');
  console.log('');

  // 6. 检查前端文件
  log('6️⃣  Checking Frontend Files', 'blue');
  allPassed &= checkFile('packages/client/package.json', 'Client package.json');
  allPassed &= checkFile('packages/client/tsconfig.json', 'Client TypeScript config');
  allPassed &= checkFile('packages/client/vite.config.ts', 'Vite config');
  allPassed &= checkFile('packages/client/tailwind.config.js', 'Tailwind config');
  allPassed &= checkFile('packages/client/src/App.tsx', 'App component');
  allPassed &= checkDirectory('packages/client/src/components', 'UI components');
  allPassed &= checkDirectory('packages/client/src/services', 'API services');
  allPassed &= checkDirectory('packages/client/src/pages', 'Pages');
  console.log('');

  // 7. 检查依赖安装
  log('7️⃣  Checking Dependencies', 'blue');
  const hasRootModules = checkDirectory('node_modules', 'Root node_modules');
  const hasServerModules = checkDirectory(
    'packages/server/node_modules',
    'Server node_modules'
  );
  const hasClientModules = checkDirectory(
    'packages/client/node_modules',
    'Client node_modules'
  );

  if (!hasRootModules && !hasServerModules && !hasClientModules) {
    log('\n⚠️  Dependencies not installed. Run: npm install', 'yellow');
  }
  console.log('');

  // 8. 检查环境变量
  log('8️⃣  Checking Environment Configuration', 'blue');
  const hasEnv = checkFile('packages/server/.env', 'Server .env file');
  if (!hasEnv) {
    log('   Run: cp packages/server/.env.example packages/server/.env', 'yellow');
  }
  console.log('');

  // 9. 检查文档
  log('9️⃣  Checking Documentation', 'blue');
  checkFile('README.md', 'Main README');
  checkFile('GETTING_STARTED.md', 'Getting Started guide');
  checkFile('TESTING.md', 'Testing guide');
  checkFile('packages/server/API.md', 'API documentation');
  checkFile('packages/server/DATABASE.md', 'Database documentation');
  console.log('');

  // 总结
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'blue');
  if (allPassed) {
    log('✅ All critical checks passed!', 'green');
    log('\nNext steps:', 'blue');
    log('1. Ensure PostgreSQL and Redis are running', 'reset');
    log('2. Configure packages/server/.env', 'reset');
    log('3. Run: npm run db:test', 'reset');
    log('4. Run: npm run db:migrate', 'reset');
    log('5. Run: npm run dev', 'reset');
  } else {
    log('❌ Some checks failed. Please fix the issues above.', 'red');
    log('\nCommon solutions:', 'yellow');
    log('- Run: npm install', 'reset');
    log('- Install missing tools (PostgreSQL, Redis, FFmpeg)', 'reset');
    log('- Check file paths and permissions', 'reset');
  }
  log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n', 'blue');
}

main().catch((error) => {
  log(`\n❌ Test script failed: ${error.message}`, 'red');
  process.exit(1);
});

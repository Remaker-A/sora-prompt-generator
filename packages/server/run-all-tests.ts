/**
 * 运行所有分层填空式系统测试
 * 
 * 运行命令：npx tsx run-all-tests.ts
 */

import { execSync } from 'child_process';

console.log('🧪 分层填空式系统 - 完整测试套件');
console.log('='.repeat(60));
console.log();

const tests = [
  {
    name: '基础功能测试',
    command: 'npx tsx demo-layered-input.ts',
    description: '测试 LayeredGuidedInputManager 的核心功能'
  },
  {
    name: '统一管理器测试',
    command: 'npx tsx test-unified-manager.ts',
    description: '测试 UnifiedGuidedInputManager 的双模式功能'
  },
  {
    name: '系统集成测试',
    command: 'npx tsx test-layered-integration.ts',
    description: '测试与 InteractiveFlowManager 的集成'
  },
  {
    name: 'API 端点测试',
    command: 'npx tsx test-api-standalone.ts',
    description: '测试 REST API 端点功能'
  }
];

let passedTests = 0;
let totalTests = tests.length;

for (let i = 0; i < tests.length; i++) {
  const test = tests[i];
  
  console.log(`📋 测试 ${i + 1}/${totalTests}: ${test.name}`);
  console.log(`📝 描述: ${test.description}`);
  console.log(`⚡ 命令: ${test.command}`);
  console.log();

  try {
    console.log('🔄 运行中...');
    const startTime = Date.now();
    
    // 运行测试命令
    execSync(test.command, { 
      stdio: 'pipe',
      cwd: process.cwd(),
      timeout: 30000 // 30 秒超时
    });
    
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    console.log(`✅ 通过 (${duration}s)`);
    passedTests++;
    
  } catch (error) {
    console.log(`❌ 失败`);
    console.log(`错误: ${error.message}`);
  }
  
  console.log('─'.repeat(60));
  console.log();
}

// 显示测试总结
console.log('📊 测试总结');
console.log('='.repeat(60));
console.log(`总测试数: ${totalTests}`);
console.log(`通过测试: ${passedTests}`);
console.log(`失败测试: ${totalTests - passedTests}`);
console.log(`成功率: ${Math.round((passedTests / totalTests) * 100)}%`);

if (passedTests === totalTests) {
  console.log();
  console.log('🎉 所有测试通过！');
  console.log('✅ 分层填空式系统已准备就绪');
  console.log();
  console.log('📚 下一步:');
  console.log('  1. 查看测试结果: cat TEST_RESULTS.md');
  console.log('  2. 阅读快速指南: cat QUICK_START.md');
  console.log('  3. 开始前端集成: cat LAYERED_UI_DESIGN.md');
  console.log('  4. 查看 API 文档: cat LAYERED_API_GUIDE.md');
} else {
  console.log();
  console.log('⚠️ 部分测试失败');
  console.log('请检查错误信息并修复问题');
}

console.log();
console.log('='.repeat(60));
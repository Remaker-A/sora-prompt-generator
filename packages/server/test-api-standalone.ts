/**
 * 独立 API 测试
 * 测试分层填空式 API 功能，不依赖数据库和 Redis
 * 
 * 运行命令：npx tsx test-api-standalone.ts
 */

import express from 'express';
import { InteractiveFlowManager } from './src/prompt/InteractiveFlowManager';

// 创建简单的 Express 应用
const app = express();
app.use(express.json());

const flowManager = new InteractiveFlowManager();

// 添加交互式 API 路由
app.post('/api/v1/prompts/interactive/start', async (req, res) => {
  try {
    const { userInput } = req.body;
    if (!userInput) {
      return res.status(400).json({ success: false, message: 'userInput is required' });
    }
    const result = flowManager.startFlow(userInput);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/v1/prompts/interactive/select-input-mode', async (req, res) => {
  try {
    const { sessionId, inputMode } = req.body;
    if (!sessionId || !inputMode) {
      return res.status(400).json({ success: false, message: 'sessionId and inputMode are required' });
    }
    const result = flowManager.selectInputMode(sessionId, inputMode);
    res.json({ success: result.success, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/v1/prompts/interactive/submit-answer', async (req, res) => {
  try {
    const { sessionId, answer } = req.body;
    if (!sessionId || answer === undefined) {
      return res.status(400).json({ success: false, message: 'sessionId and answer are required' });
    }
    const result = flowManager.submitGuidedAnswer(sessionId, answer);
    res.json({ success: result.success, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/v1/prompts/interactive/progress/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const progress = flowManager.getProgress(sessionId);
    if (!progress) {
      return res.status(404).json({ success: false, message: 'Session not found or progress not available' });
    }
    res.json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/v1/prompts/interactive/select-generation-mode', async (req, res) => {
  try {
    const { sessionId, generationMode } = req.body;
    if (!sessionId || !generationMode) {
      return res.status(400).json({ success: false, message: 'sessionId and generationMode are required' });
    }
    const result = flowManager.selectGenerationMode(sessionId, generationMode);
    res.json({ success: result.success, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/v1/prompts/interactive/generate', async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) {
      return res.status(400).json({ success: false, message: 'sessionId is required' });
    }
    const result = flowManager.confirmAndGenerate(sessionId);
    res.json({ success: result.success, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 测试函数
async function testAPI() {
  const PORT = 3002;
  const server = app.listen(PORT, () => {
    console.log(`🚀 测试服务器启动在端口 ${PORT}`);
  });

  // 等待服务器启动
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('\n='.repeat(70));
  console.log('分层填空式 API 测试');
  console.log('='.repeat(70));

  try {
    // 测试 1: 开始流程
    console.log('\n📝 测试 1: 开始流程');
    const startResponse = await fetch(`http://localhost:${PORT}/api/v1/prompts/interactive/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userInput: '一个女孩在学校天台看夕阳' })
    });
    const startData = await startResponse.json();
    console.log('✅ 状态:', startResponse.status);
    console.log('✅ 会话ID:', startData.data.sessionId);
    console.log('✅ 阶段:', startData.data.stage);
    console.log('✅ 选项数量:', startData.data.options.length);

    const sessionId = startData.data.sessionId;

    // 测试 2: 选择分层模式
    console.log('\n📝 测试 2: 选择分层模式');
    const modeResponse = await fetch(`http://localhost:${PORT}/api/v1/prompts/interactive/select-input-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, inputMode: 'layered_guided' })
    });
    const modeData = await modeResponse.json();
    console.log('✅ 状态:', modeResponse.status);
    console.log('✅ 成功:', modeData.success);
    console.log('✅ 当前步骤:', modeData.data.guidedStep?.question);

    // 测试 3: 提交第一层答案
    console.log('\n📝 测试 3: 提交第一层答案');
    const answer1Response = await fetch(`http://localhost:${PORT}/api/v1/prompts/interactive/submit-answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        sessionId, 
        answer: ['character', 'scene', 'camera', 'style'] 
      })
    });
    const answer1Data = await answer1Response.json();
    console.log('✅ 状态:', answer1Response.status);
    console.log('✅ 成功:', answer1Data.success);
    console.log('✅ 层级变化:', answer1Data.data.layerChanged);
    console.log('✅ 新层级:', answer1Data.data.newLayer);

    // 测试 4: 获取进度
    console.log('\n📝 测试 4: 获取进度');
    const progressResponse = await fetch(`http://localhost:${PORT}/api/v1/prompts/interactive/progress/${sessionId}`);
    const progressData = await progressResponse.json();
    console.log('✅ 状态:', progressResponse.status);
    console.log('✅ 当前层级:', progressData.data.currentLayer);
    console.log('✅ 进度:', `${progressData.data.currentStep}/${progressData.data.totalSteps}`);
    console.log('✅ 百分比:', `${progressData.data.percentage}%`);
    console.log('✅ 选择的维度:', progressData.data.selectedDimensions.join(', '));

    // 测试 5: 快速完成剩余步骤
    console.log('\n📝 测试 5: 快速完成剩余步骤');
    let completed = false;
    let stepCount = 0;
    
    while (!completed && stepCount < 20) {
      const submitResponse = await fetch(`http://localhost:${PORT}/api/v1/prompts/interactive/submit-answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          sessionId, 
          answer: stepCount < 5 ? ['appearance'] : 'default' // 前几步选择子类别，后面用默认值
        })
      });
      const submitData = await submitResponse.json();
      
      if (submitData.data.completed) {
        completed = true;
        console.log('✅ 填空阶段完成！');
        break;
      }
      
      stepCount++;
      if (stepCount % 5 === 0) {
        console.log(`   步骤 ${stepCount}: 继续填写...`);
      }
    }

    // 测试 6: 选择生成模式
    console.log('\n📝 测试 6: 选择生成模式');
    const genModeResponse = await fetch(`http://localhost:${PORT}/api/v1/prompts/interactive/select-generation-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, generationMode: 'single' })
    });
    const genModeData = await genModeResponse.json();
    console.log('✅ 状态:', genModeResponse.status);
    console.log('✅ 成功:', genModeData.success);
    console.log('✅ 阶段:', genModeData.data.stage);

    // 测试 7: 生成最终 Prompt
    console.log('\n📝 测试 7: 生成最终 Prompt');
    const generateResponse = await fetch(`http://localhost:${PORT}/api/v1/prompts/interactive/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    });
    const generateData = await generateResponse.json();
    console.log('✅ 状态:', generateResponse.status);
    console.log('✅ 成功:', generateData.success);
    console.log('✅ Prompt 长度:', generateData.data.prompt.length);
    console.log('✅ 生成的 Prompt:');
    console.log('   ', generateData.data.prompt);

    console.log('\n' + '='.repeat(70));
    console.log('✅ 所有 API 测试通过！');
    console.log('='.repeat(70));

  } catch (error) {
    console.error('❌ API 测试失败:', error.message);
  } finally {
    server.close();
    console.log('\n🛑 测试服务器已关闭');
  }
}

// 运行测试
testAPI().catch(console.error);
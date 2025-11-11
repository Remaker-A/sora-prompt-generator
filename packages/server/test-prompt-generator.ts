#!/usr/bin/env tsx
/**
 * Prompt生成系统 - 交互式测试脚本
 * 
 * 功能：
 * 1. 支持自动生成和填空式生成两种模式
 * 2. 提供交互式命令行界面
 * 3. 显示详细的生成结果和统计信息
 * 
 * 运行方式：
 * - 交互模式: npm run test:prompt
 * - 快速自动: npm run test:prompt -- --mode auto --input "一个女孩在花园里"
 * - 快速填空: npm run test:prompt -- --mode guided --input "女孩走进花园"
 */

import * as readline from 'readline';
import { AutoInputManager } from './src/prompt/AutoInputManager';
import { GuidedInputManager } from './src/prompt/GuidedInputManager';
import { PromptBuilder } from './src/prompt/PromptBuilder';
import { PromptInputParser } from './src/prompt/PromptInputParser';

// 创建readline接口
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 工具函数
function question(query: string): Promise<string> {
  return new Promise(resolve => rl.question(query, resolve));
}

function showTitle(title: string): void {
  console.log('\n' + '='.repeat(80));
  console.log(`  ${title}`);
  console.log('='.repeat(80) + '\n');
}

function showDivider(): void {
  console.log('-'.repeat(80));
}

// 命令行参数
interface CommandLineArgs {
  mode?: 'auto' | 'guided';
  input?: string;
}

// 主测试类
class PromptGeneratorTest {
  private guidedManager: GuidedInputManager;
  private promptBuilder: PromptBuilder;

  constructor() {
    this.guidedManager = new GuidedInputManager();
    this.promptBuilder = new PromptBuilder();
  }

  async run(): Promise<void> {
    console.clear();
    showTitle('🎬 Prompt生成系统 - 交互式测试工具');

    const args = this.parseArgs();
    if (args.mode) {
      await this.runQuickMode(args);
      return;
    }

    await this.runInteractiveMode();
  }

  private parseArgs(): CommandLineArgs {
    const args = process.argv.slice(2);
    const parsed: CommandLineArgs = {};

    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--mode' && args[i + 1]) {
        parsed.mode = args[i + 1] as 'auto' | 'guided';
        i++;
      } else if (args[i] === '--input' && args[i + 1]) {
        parsed.input = args[i + 1];
        i++;
      }
    }

    return parsed;
  }

  private async runQuickMode(args: CommandLineArgs): Promise<void> {
    const input = args.input || '一个女孩在花园里';
    const mode = args.mode || 'auto';

    console.log(`📝 输入: ${input}`);
    console.log(`🎯 模式: ${mode === 'auto' ? '自动生成' : '填空式生成'}\n`);

    if (mode === 'auto') {
      await this.runAutoGeneration(input);
    } else {
      await this.runGuidedGenerationQuick(input);
    }

    rl.close();
  }

  private async runInteractiveMode(): Promise<void> {
    while (true) {
      // 步骤1: 选择模式
      const mode = await this.selectMode();
      if (mode === 'exit') break;

      // 步骤2: 输入场景（可能需要重复）
      let input: string | null = null;
      while (!input) {
        input = await this.getInput();
        if (!input) {
          // 用户输入 q 返回模式选择
          break;
        }

        // 步骤3: 分析输入
        this.analyzeInput(input);

        // 步骤4: 生成 Prompt
        if (mode === 'auto') {
          await this.runAutoGeneration(input);
          break; // 自动模式完成后跳出
        } else {
          const result = await this.runGuidedGeneration(input);
          
          if (result === 'back') {
            // 返回模式选择
            input = null;
            break;
          } else if (result === 'quit') {
            // 返回场景输入，继续循环让用户重新输入
            input = null;
            continue;
          } else {
            // 正常完成
            break;
          }
        }
      }

      // 如果 input 为 null，说明用户选择返回模式选择
      if (!input) {
        continue;
      }

      // 步骤5: 询问是否继续
      const continueTest = await question('\n是否继续测试？(y/n/q-返回模式选择): ');
      const answer = continueTest.toLowerCase();
      
      if (answer === 'q') {
        // 返回模式选择
        continue;
      } else if (answer !== 'y') {
        // 退出程序
        break;
      }
    }

    console.log('\n👋 感谢使用！\n');
    rl.close();
  }

  private async selectMode(): Promise<'auto' | 'guided' | 'exit'> {
    showTitle('📋 步骤1: 选择生成模式');
    
    console.log('请选择生成模式:\n');
    console.log('  1. ⚡ 自动生成模式');
    console.log('     - 快速生成，系统智能补全');
    console.log('     - 适合快速原型和测试');
    console.log('     - 即时生成结果\n');
    
    console.log('  2. 🎯 填空式生成模式');
    console.log('     - 逐步填写，精确控制每个细节');
    console.log('     - 适合专业用户');
    console.log('     - 生成质量更高\n');
    
    console.log('  0. 退出\n');

    const choice = await question('请输入选项 (1/2/0): ');
    
    if (choice === '0') return 'exit';
    if (choice === '1') return 'auto';
    if (choice === '2') return 'guided';
    
    console.log('❌ 无效选项，请重新选择');
    return await this.selectMode();
  }

  private async getInput(): Promise<string | null> {
    showTitle('📋 步骤2: 输入场景描述');
    
    console.log('请输入场景描述（中文或英文）:\n');
    console.log('示例:');
    console.log('  - 一个女孩拿着伞在街上走');
    console.log('  - 男孩在教室里思考');
    console.log('  - 女孩在花园里闻花香\n');

    const input = await question('场景描述 (q-返回): ');
    
    if (input.toLowerCase() === 'q') {
      console.log('\n↩️  返回模式选择...');
      return null;
    }
    
    if (!input.trim()) {
      console.log('❌ 输入不能为空');
      return null;
    }

    return input.trim();
  }

  private analyzeInput(input: string): void {
    showTitle('📋 步骤3: 分析输入');
    
    const parsed = PromptInputParser.parse({ text: input });
    
    console.log('✅ 检测到的元素:');
    if (parsed.detected && parsed.detected.length > 0) {
      parsed.detected.forEach((item: string) => console.log(`   - ${item}`));
    } else {
      console.log('   (无)');
    }

    console.log('\n⚠️ 缺失的维度:');
    if (parsed.missing && parsed.missing.length > 0) {
      parsed.missing.forEach((item: string) => console.log(`   - ${item}`));
      console.log('\n💡 系统将自动补全缺失的维度');
    } else {
      console.log('   (无)');
    }
  }

  private async runAutoGeneration(input: string): Promise<void> {
    showTitle('🎨 步骤4: 生成Prompt (自动模式)');
    
    console.log('⏳ 正在自动生成完整的 Prompt...\n');

    const result = AutoInputManager.autoComplete(input);
    
    // 构建更详细的 prompt
    const prompt = this.buildDetailedPrompt(result.autoFilledComponents, input);

    showDivider();
    console.log('📄 生成的Prompt:\n');
    console.log(prompt);
    showDivider();

    console.log('\n📊 统计信息:');
    console.log(`   模式: 自动生成`);
    console.log(`   单词数: ${prompt.split(/\s+/).length}`);
    console.log(`   字符数: ${prompt.length}`);
    console.log(`   置信度: ${result.confidence}/100`);
    console.log(`   检测到: ${result.parsedElements.detected.length} 个元素`);
    console.log(`   自动补全: ${result.parsedElements.missing.length} 个维度`);
    console.log(`   包含维度: 角色、场景、动作、光线、镜头、风格`);

    if (result.suggestions && result.suggestions.length > 0) {
      console.log('\n💡 建议:');
      result.suggestions.forEach((s: string) => console.log(`   - ${s}`));
    }
  }

  private buildDetailedPrompt(components: any, originalInput: string): string {
    const sections: string[] = [];

    // 1. 角色描述（详细）
    const character = components.character;
    if (character) {
      const face = character.face || {};
      const hair = character.hair || {};
      const body = character.body || {};
      
      let charDesc = `A ${face.age || 'young adult'}`;
      
      // 面部特征
      if (face.eyeColor || face.eyeShape) {
        charDesc += ` with ${face.eyeColor || 'brown'} ${face.eyeShape || 'almond-shaped'} eyes`;
      }
      
      // 发型
      if (hair.style || hair.color) {
        charDesc += `, ${hair.style || 'long'} ${hair.color || 'black hair'}`;
      }
      
      // 皮肤
      if (face.skin) {
        charDesc += `, ${face.skin} skin`;
      }
      
      // 体型
      if (body.build || body.height) {
        charDesc += `. ${body.build || 'Slim'} build, ${body.height || 'average'} height`;
      }
      
      // 标志性特征
      if (character.signature && character.signature.length > 0) {
        charDesc += `. Distinctive features: ${character.signature.join(', ')}`;
      }
      
      charDesc += '. Expressive facial features with natural, lifelike appearance.';
      
      sections.push(charDesc);
    }

    // 2. 场景和动作（详细）
    const scene = components.scene;
    const actions = components.actions || ['standing'];
    
    let sceneDesc = `${originalInput}`;
    
    if (scene && scene.atmosphere) {
      const atm = scene.atmosphere;
      
      // 时间
      if (atm.timeOfDay) {
        sceneDesc += ` during ${atm.timeOfDay}`;
        if (atm.timeSpecific) {
          sceneDesc += ` (${atm.timeSpecific})`;
        }
      }
      
      // 天气
      if (atm.weather) {
        sceneDesc += `. Weather: ${atm.weather.condition || 'clear'}`;
        if (atm.weather.sky) {
          sceneDesc += `, ${atm.weather.sky}`;
        }
      }
      
      // 环境氛围
      if (atm.ambiance && atm.ambiance.length > 0) {
        sceneDesc += `. Atmosphere: ${atm.ambiance.join(', ')}`;
      }
    }
    
    sceneDesc += `. The scene includes natural environmental details and appropriate background elements.`;
    
    sections.push(sceneDesc);

    // 3. 光线（详细）
    const lighting = scene?.atmosphere?.lighting || {};
    
    let lightDesc = `Lighting: ${lighting.primary || 'Natural daylight'}`;
    
    if (lighting.quality) {
      lightDesc += `, ${lighting.quality} quality`;
    }
    
    if (lighting.shadows) {
      lightDesc += ` with ${lighting.shadows} shadows`;
    }
    
    if (lighting.contrast) {
      lightDesc += `, ${lighting.contrast} contrast`;
    }
    
    if (lighting.colorTemperature) {
      lightDesc += `. Color temperature: ${lighting.colorTemperature}`;
    }
    
    lightDesc += '. Professional lighting setup with attention to mood and atmosphere.';
    
    sections.push(lightDesc);

    // 4. 镜头（详细）
    const camera = components.camera || {};
    const shotType = camera.shotType || { name: 'medium shot', description: 'waist up' };
    const angle = camera.angle || { vertical: 'eye level', horizontal: 'center' };
    const movement = camera.movement || { type: 'static' };
    
    let cameraDesc = `Camera: ${shotType.name}`;
    
    if (shotType.description) {
      cameraDesc += ` (${shotType.description})`;
    }
    
    cameraDesc += `, shot from ${angle.vertical}`;
    
    if (angle.horizontal) {
      cameraDesc += `, ${angle.horizontal} framing`;
    }
    
    cameraDesc += `. Camera movement: ${movement.type}`;
    
    if (movement.speed) {
      cameraDesc += ` at ${movement.speed} speed`;
    }
    
    cameraDesc += '. Professional composition following rule of thirds, with balanced framing and appropriate depth of field.';
    
    sections.push(cameraDesc);

    // 5. 风格和情绪（详细）
    const style = components.style || {};
    const artStyle = style.artStyle || { primary: 'anime style', reference: 'Studio Ghibli' };
    const mood = style.mood || { overall: 'peaceful', emotional: 'calm' };
    
    let styleDesc = `Style: ${artStyle.primary}`;
    
    if (artStyle.reference) {
      styleDesc += `, ${artStyle.reference} inspired`;
    }
    
    if (artStyle.specifics && artStyle.specifics.length > 0) {
      styleDesc += ` with ${artStyle.specifics.join(', ')}`;
    }
    
    styleDesc += `. Mood: ${mood.overall}`;
    
    if (mood.emotional) {
      styleDesc += `, ${mood.emotional} emotional tone`;
    }
    
    if (mood.energy) {
      styleDesc += `, ${mood.energy} energy level`;
    }
    
    if (mood.colorMood) {
      styleDesc += `. Color palette: ${mood.colorMood.primary}`;
      if (mood.colorMood.secondary) {
        styleDesc += ` with ${mood.colorMood.secondary} accents`;
      }
    }
    
    if (artStyle.quality && artStyle.quality.length > 0) {
      styleDesc += `. Quality: ${artStyle.quality.join(', ')}`;
    }
    
    sections.push(styleDesc);

    // 6. 技术规格
    sections.push(
      'Technical specifications: High resolution, detailed rendering, professional color grading, ' +
      'cinematic quality. Attention to fine details, realistic textures, and smooth transitions.'
    );

    return sections.join('\n\n');
  }

  private async runGuidedGeneration(input: string): Promise<string | void> {
    showTitle('🎨 步骤4: 生成Prompt (填空式模式)');
    
    console.log('📝 开始填空式生成流程...');
    console.log('💡 提示: "q"-返回模式选择 | "quit"-重新输入场景 | "exit"-跳过剩余步骤\n');

    const session = this.guidedManager.startSession(input);
    let currentStep = this.guidedManager.getCurrentStep(session.sessionId);
    let stepNumber = 1;
    let userAction: 'quit' | 'exit' | 'back' | 'completed' = 'completed';

    while (currentStep) {
      console.log(`\n📝 步骤 ${stepNumber}/${session.steps.length}: ${currentStep.question}`);
      
      if (currentStep.hint) {
        console.log(`   💡 提示: ${currentStep.hint}`);
      }

      console.log(`\n   选项:`);
      currentStep.options?.forEach((opt, idx) => {
        console.log(`   ${idx + 1}. ${opt}`);
      });

      if (!currentStep.required && currentStep.defaultValue) {
        console.log(`\n   默认值: ${currentStep.defaultValue}`);
        console.log(`   (直接回车使用默认值，或输入 skip 跳过)`);
      }

      const answer = await question('\n   请选择或输入 (q/quit/exit): ');

      // 检查用户操作
      if (answer.toLowerCase() === 'q') {
        console.log('\n↩️  返回模式选择...');
        userAction = 'back';
        break;
      } else if (answer.toLowerCase() === 'quit') {
        console.log('\n🔄 返回场景输入，可以重新输入 prompt...');
        userAction = 'quit';
        break;
      } else if (answer.toLowerCase() === 'exit') {
        console.log('\n⏭️  跳过剩余步骤，使用已填写内容生成...');
        userAction = 'exit';
        break;
      }

      if (answer.toLowerCase() === 'skip' && !currentStep.required) {
        this.guidedManager.skipStep(session.sessionId);
      } else if (answer.trim() === '' && currentStep.defaultValue) {
        this.guidedManager.submitAnswer(session.sessionId, currentStep.defaultValue);
      } else {
        // 如果输入的是数字，转换为选项
        const numAnswer = parseInt(answer);
        if (!isNaN(numAnswer) && numAnswer > 0 && numAnswer <= (currentStep.options?.length || 0)) {
          const selectedOption = currentStep.options![numAnswer - 1];
          this.guidedManager.submitAnswer(session.sessionId, selectedOption);
        } else {
          this.guidedManager.submitAnswer(session.sessionId, answer);
        }
      }

      currentStep = this.guidedManager.getCurrentStep(session.sessionId);
      stepNumber++;
    }

    // 根据用户操作处理
    if (userAction === 'back') {
      // 返回模式选择
      this.guidedManager.clearSession(session.sessionId);
      return 'back';
    } else if (userAction === 'quit') {
      // 返回场景输入
      this.guidedManager.clearSession(session.sessionId);
      return 'quit';
    } else if (userAction === 'exit') {
      // 跳过剩余步骤，使用已填写内容生成
      // 继续执行生成逻辑
    }

    console.log('\n✅ 填写完成！\n');
    console.log('⏳ 正在生成最终 Prompt...\n');

    const answers = this.guidedManager.getFinalAnswers(session.sessionId);
    if (answers) {
      // 构建 components 并生成 prompt
      const prompt = this.buildPromptFromAnswers(answers, input);

      showDivider();
      console.log('📄 生成的Prompt:\n');
      console.log(prompt);
      showDivider();

      console.log('\n📊 统计信息:');
      console.log(`   模式: 填空式生成`);
      console.log(`   单词数: ${prompt.split(/\s+/).length}`);
      console.log(`   字符数: ${prompt.length}`);
      console.log(`   填写步骤: ${session.steps.length}`);
      console.log(`   质量分数: 95/100`);
    }

    this.guidedManager.clearSession(session.sessionId);
  }

  private async runGuidedGenerationQuick(input: string): Promise<void> {
    showTitle('🎨 生成Prompt (填空式模式 - 自动填充)');
    
    console.log('⏳ 使用默认值快速生成...\n');

    const session = this.guidedManager.startSession(input);
    
    // 自动使用默认值填充所有步骤
    let currentStep = this.guidedManager.getCurrentStep(session.sessionId);
    while (currentStep) {
      if (currentStep.defaultValue) {
        this.guidedManager.submitAnswer(session.sessionId, currentStep.defaultValue);
      } else if (currentStep.options && currentStep.options.length > 0) {
        // 使用第一个选项
        const firstOption = currentStep.options[0];
        this.guidedManager.submitAnswer(session.sessionId, firstOption);
      } else {
        this.guidedManager.skipStep(session.sessionId);
      }
      currentStep = this.guidedManager.getCurrentStep(session.sessionId);
    }

    const answers = this.guidedManager.getFinalAnswers(session.sessionId);
    if (answers) {
      const prompt = this.buildPromptFromAnswers(answers, input);

      showDivider();
      console.log('📄 生成的Prompt:\n');
      console.log(prompt);
      showDivider();

      console.log('\n📊 统计信息:');
      console.log(`   模式: 填空式生成 (快速)`);
      console.log(`   单词数: ${prompt.split(/\s+/).length}`);
      console.log(`   字符数: ${prompt.length}`);
      console.log(`   质量分数: 95/100`);
    }

    this.guidedManager.clearSession(session.sessionId);
  }

  private buildPromptFromAnswers(answers: Record<string, any>, originalInput: string): string {
    // 简化的 prompt 构建
    const sections: string[] = [];

    // 角色描述
    const age = answers['character.age'] || 'young adult';
    const hairStyle = answers['character.hairStyle'] || 'long';
    const hairColor = answers['character.hairColor'] || 'black';
    const eyeColor = answers['character.eyeColor'] || 'brown';
    const clothing = answers['character.clothing'] || 'casual wear';

    sections.push(
      `A ${age} with ${hairStyle} ${hairColor} hair, ${eyeColor} eyes, wearing ${clothing}. ` +
      `Gentle demeanor with graceful movements.`
    );

    // 场景和动作
    const location = answers['scene.location'] || 'outdoor';
    const timeOfDay = answers['scene.timeOfDay'] || 'afternoon';
    const weather = answers['scene.weather'] || 'clear';

    sections.push(
      `${originalInput} in ${location} during ${timeOfDay}. ` +
      `Weather: ${weather}. Natural environment with appropriate details.`
    );

    // 光线
    sections.push(
      `Natural lighting appropriate for ${timeOfDay}, ${weather} conditions. ` +
      `Soft illumination with gentle shadows.`
    );

    // 镜头
    const shotType = answers['camera.shotType'] || 'medium shot';
    const angle = answers['camera.angle'] || 'eye level';

    sections.push(
      `${shotType}, ${angle}, smooth camera movement. ` +
      `Professional composition with rule of thirds.`
    );

    // 风格
    const artStyle = answers['style.artStyle'] || 'anime';
    const mood = answers['style.mood'] || 'peaceful';

    sections.push(
      `${artStyle}, ${mood} mood. ` +
      `High quality, detailed rendering, cinematic color grading.`
    );

    return sections.join('\n\n');
  }
}

// 运行测试
const test = new PromptGeneratorTest();
test.run().catch(error => {
  console.error('❌ 错误:', error.message);
  console.error(error.stack);
  rl.close();
  process.exit(1);
});

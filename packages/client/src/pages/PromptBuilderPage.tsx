/**
 * Prompt 构建器主页面
 * 管理整个 Prompt 构建流程
 */

import React, { useEffect } from 'react';
import { ModeSelector } from '../components/prompt/ModeSelector';
import { LayeredBuilder } from '../components/prompt/LayeredBuilder';
import { Input, Button, message } from 'antd';
import { usePromptStore } from '../stores/promptStore';
import { motion } from 'framer-motion';

const { TextArea } = Input;

export const PromptBuilderPage: React.FC = () => {
  const { 
    stage, 
    mode, 
    loading,
    error,
    startSession, 
    selectMode,
    reset 
  } = usePromptStore();

  const [userInput, setUserInput] = React.useState('');

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleStart = async () => {
    if (!userInput.trim()) {
      message.warning('请输入您的描述');
      return;
    }
    await startSession(userInput);
  };

  const handleModeSelect = async (selectedMode: 'layered_guided' | 'guided' | 'auto') => {
    await selectMode(selectedMode);
  };

  const handleReset = () => {
    reset();
    setUserInput('');
  };

  // 输入阶段
  if (stage === 'input') {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '24px'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: '800px',
            width: '100%',
            background: 'white',
            borderRadius: '16px',
            padding: '48px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
          }}
        >
          <h1 style={{
            fontSize: '32px',
            fontWeight: 700,
            color: '#333',
            marginBottom: '16px',
            textAlign: 'center'
          }}>
            Sora Prompt 构建器
          </h1>
          <p style={{
            fontSize: '16px',
            color: '#666',
            marginBottom: '32px',
            textAlign: 'center'
          }}>
            描述您想要创建的视频场景，我们将帮助您构建完整的 Prompt
          </p>

          <TextArea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="例如：一个女孩在学校天台看夕阳，画面温馨唯美..."
            rows={6}
            style={{
              fontSize: '16px',
              marginBottom: '24px'
            }}
            maxLength={500}
            showCount
          />

          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center'
          }}>
            <Button
              type="primary"
              size="large"
              onClick={handleStart}
              loading={loading}
              style={{
                minWidth: '120px',
                height: '48px',
                fontSize: '16px',
                fontWeight: 600
              }}
            >
              开始构建
            </Button>
          </div>

          {/* 示例提示 */}
          <div style={{
            marginTop: '32px',
            padding: '16px',
            background: '#f9f9f9',
            borderRadius: '8px'
          }}>
            <h4 style={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#666',
              marginBottom: '8px'
            }}>
              💡 提示
            </h4>
            <ul style={{
              margin: 0,
              paddingLeft: '20px',
              fontSize: '14px',
              color: '#666',
              lineHeight: 1.8
            }}>
              <li>描述越详细，生成的 Prompt 越精确</li>
              <li>可以包含场景、角色、动作、氛围等元素</li>
              <li>支持中文和英文输入</li>
            </ul>
          </div>
        </motion.div>
      </div>
    );
  }

  // 模式选择阶段
  if (stage === 'mode_selection') {
    return <ModeSelector onSelect={handleModeSelect} loading={loading} />;
  }

  // 填写阶段
  if (stage === 'filling') {
    if (mode === 'layered_guided') {
      return <LayeredBuilder />;
    }
    // TODO: 实现其他模式的构建器
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{
          background: 'white',
          padding: '48px',
          borderRadius: '16px',
          textAlign: 'center'
        }}>
          <h2>该模式正在开发中</h2>
          <Button onClick={handleReset} style={{ marginTop: '24px' }}>
            返回首页
          </Button>
        </div>
      </div>
    );
  }

  // 预览阶段
  if (stage === 'preview') {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '24px'
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: '900px',
            width: '100%',
            background: 'white',
            borderRadius: '16px',
            padding: '48px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
          }}
        >
          <h2 style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#333',
            marginBottom: '24px',
            textAlign: 'center'
          }}>
            🎉 填写完成！
          </h2>
          <p style={{
            fontSize: '16px',
            color: '#666',
            marginBottom: '32px',
            textAlign: 'center'
          }}>
            您已完成所有必填项，现在可以生成 Prompt 了
          </p>

          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center'
          }}>
            <Button
              size="large"
              onClick={handleReset}
              style={{ minWidth: '120px' }}
            >
              重新开始
            </Button>
            <Button
              type="primary"
              size="large"
              loading={loading}
              style={{ minWidth: '120px' }}
            >
              生成 Prompt
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // 默认返回输入阶段
  return null;
};

export default PromptBuilderPage;

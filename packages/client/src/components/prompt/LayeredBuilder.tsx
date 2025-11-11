/**
 * 分层构建器组件
 * 管理分层填空式的整个流程
 */

import React from 'react';
import { ProgressIndicator } from './ProgressIndicator';
import { StepContent } from './StepContent';
import { NavigationControls } from './NavigationControls';
import { PreviewPanel } from './PreviewPanel';
import { usePromptStore } from '../../stores/promptStore';
import { Spin, Alert } from 'antd';

export const LayeredBuilder: React.FC = () => {
  const {
    currentStep,
    progress,
    loading,
    error,
    submitAnswer,
    goBack,
    skipStep
  } = usePromptStore();

  const handleAnswer = async (answer: string | string[]) => {
    await submitAnswer(answer);
  };

  const handleNext = async () => {
    // 在 StepContent 中已经调用了 submitAnswer
    // 这里可以添加额外的验证逻辑
  };

  const handleBack = async () => {
    await goBack();
  };

  const handleSkip = async () => {
    await skipStep();
  };

  if (!currentStep) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      padding: '24px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      {/* 错误提示 */}
      {error && (
        <Alert
          message="错误"
          description={error}
          type="error"
          closable
          style={{ marginBottom: '24px' }}
        />
      )}

      {/* 进度指示器 */}
      <ProgressIndicator
        mode="layered_guided"
        currentLayer={currentStep.layer || 1}
        totalLayers={3}
        percentage={progress.percentage}
        currentStep={progress.currentStep}
        totalSteps={progress.totalSteps}
      />

      {/* 面包屑导航 */}
      {currentStep.dimension && (
        <div style={{
          padding: '16px 20px',
          background: 'white',
          borderRadius: '12px',
          marginBottom: '16px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            fontSize: '14px',
            color: '#666'
          }}>
            <span>当前位置：</span>
            <span style={{ color: '#667eea', fontWeight: 500 }}>
              {currentStep.dimension}
            </span>
            {currentStep.subDimension && (
              <>
                <span>/</span>
                <span style={{ color: '#667eea', fontWeight: 500 }}>
                  {currentStep.subDimension}
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* 主内容区域 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 350px',
        gap: '24px',
        flex: 1,
        minHeight: 0
      }}>
        {/* 步骤内容 */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <StepContent
            step={currentStep}
            onAnswer={handleAnswer}
          />
          
          {/* 导航控制 */}
          <NavigationControls
            onBack={handleBack}
            onSkip={handleSkip}
            onNext={handleNext}
            canGoBack={progress.currentStep > 1}
            canSkip={!currentStep.required}
            loading={loading}
          />
        </div>

        {/* 预览面板 */}
        <PreviewPanel />
      </div>
    </div>
  );
};

export default LayeredBuilder;

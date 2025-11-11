/**
 * 导航控制组件
 * 提供上一步、跳过、下一步按钮
 */

import React from 'react';
import { Button } from 'antd';
import { ArrowLeftOutlined, ArrowRightOutlined, StepForwardOutlined } from '@ant-design/icons';

interface NavigationControlsProps {
  onBack?: () => void;
  onSkip?: () => void;
  onNext?: () => void;
  canGoBack?: boolean;
  canSkip?: boolean;
  loading?: boolean;
  nextButtonText?: string;
  backButtonText?: string;
  skipButtonText?: string;
}

export const NavigationControls: React.FC<NavigationControlsProps> = ({
  onBack,
  onSkip,
  onNext,
  canGoBack = false,
  canSkip = false,
  loading = false,
  nextButtonText = '下一步',
  backButtonText = '上一步',
  skipButtonText = '跳过'
}) => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      marginTop: '24px'
    }}>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
        {canGoBack && onBack && (
          <Button
            onClick={onBack}
            disabled={loading}
            icon={<ArrowLeftOutlined />}
            size="large"
          >
            {backButtonText}
          </Button>
        )}
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        {canSkip && onSkip && (
          <Button
            onClick={onSkip}
            disabled={loading}
            type="text"
            icon={<StepForwardOutlined />}
            size="large"
          >
            {skipButtonText}
          </Button>
        )}
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
        {onNext && (
          <Button
            onClick={onNext}
            loading={loading}
            type="primary"
            icon={<ArrowRightOutlined />}
            size="large"
          >
            {nextButtonText}
          </Button>
        )}
      </div>
    </div>
  );
};

export default NavigationControls;

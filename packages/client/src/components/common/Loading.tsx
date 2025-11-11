/**
 * Loading Component
 * Displays loading indicators with optional messages
 */

import React from 'react';
import { Spin, Skeleton } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

interface LoadingProps {
  type?: 'spin' | 'skeleton';
  size?: 'small' | 'default' | 'large';
  tip?: string;
  fullscreen?: boolean;
  rows?: number;
}

export const Loading: React.FC<LoadingProps> = ({
  type = 'spin',
  size = 'default',
  tip,
  fullscreen = false,
  rows = 3
}) => {
  if (type === 'skeleton') {
    return (
      <Skeleton
        active
        paragraph={{ rows }}
        style={{ padding: '24px' }}
      />
    );
  }

  const spinner = (
    <Spin
      size={size}
      tip={tip}
      indicator={<LoadingOutlined style={{ fontSize: size === 'large' ? 48 : 24 }} spin />}
    />
  );

  if (fullscreen) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255, 255, 255, 0.9)',
        zIndex: 9999
      }}>
        {spinner}
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 24px'
    }}>
      {spinner}
    </div>
  );
};

export default Loading;

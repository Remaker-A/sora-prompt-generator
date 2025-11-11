/**
 * 模式选择器组件
 * 让用户选择输入模式：分层填空式、平铺填空式、自动生成
 */

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleFilled } from '@ant-design/icons';

interface Mode {
  value: 'layered_guided' | 'auto';
  icon: string;
  title: string;
  description: string;
  recommended?: boolean;
  features: string[];
}

interface ModeSelectorProps {
  onSelect: (mode: 'layered_guided' | 'auto') => void;
  loading?: boolean;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ 
  onSelect,
  loading = false 
}) => {
  const modes: Mode[] = [
    {
      value: 'layered_guided',
      icon: '🎯',
      title: '分层填空式',
      description: '三层渐进式选择，清晰有序',
      recommended: true,
      features: [
        '第一层：选择主要维度',
        '第二层：选择子类别',
        '第三层：填写具体元素',
        '适合需要精细控制的场景'
      ]
    },
    {
      value: 'auto',
      icon: '⚡',
      title: '自动生成',
      description: '快速生成，省时省力',
      features: [
        '基于初始描述自动生成',
        '无需手动填写',
        '快速获得结果',
        '适合快速原型'
      ]
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      padding: '48px 24px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '48px' }}
      >
        <h1 style={{ 
          fontSize: '36px', 
          fontWeight: 700, 
          color: 'white',
          marginBottom: '16px'
        }}>
          选择输入模式
        </h1>
        <p style={{ 
          fontSize: '18px', 
          color: 'rgba(255, 255, 255, 0.9)',
          margin: 0
        }}>
          选择最适合您的方式来构建 Prompt
        </p>
      </motion.div>

      {/* 模式卡片 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '24px',
        maxWidth: '1200px',
        width: '100%'
      }}>
        {modes.map((mode, index) => (
          <motion.div
            key={mode.value}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !loading && onSelect(mode.value)}
            style={{
              position: 'relative',
              padding: '32px',
              background: 'white',
              borderRadius: '16px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: loading ? 0.7 : 1
            }}
          >
            {/* 推荐标签 */}
            {mode.recommended && (
              <div style={{
                position: 'absolute',
                top: '-12px',
                right: '24px',
                padding: '6px 16px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 600,
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
              }}>
                推荐
              </div>
            )}

            {/* 图标 */}
            <div style={{
              fontSize: '48px',
              textAlign: 'center',
              marginBottom: '16px'
            }}>
              {mode.icon}
            </div>

            {/* 标题和描述 */}
            <h3 style={{
              fontSize: '24px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '8px',
              textAlign: 'center'
            }}>
              {mode.title}
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#666',
              textAlign: 'center',
              marginBottom: '24px'
            }}>
              {mode.description}
            </p>

            {/* 特性列表 */}
            <div style={{ marginTop: '24px' }}>
              {mode.features.map((feature, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    marginBottom: '12px'
                  }}
                >
                  <CheckCircleFilled style={{ 
                    color: '#52c41a', 
                    fontSize: '16px',
                    marginTop: '2px'
                  }} />
                  <span style={{ 
                    fontSize: '14px', 
                    color: '#666',
                    lineHeight: 1.5
                  }}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* 选择按钮 */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: '100%',
                marginTop: '24px',
                padding: '12px',
                background: mode.recommended 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : '#f0f0f0',
                color: mode.recommended ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {loading ? '加载中...' : '选择此模式'}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ModeSelector;

/**
 * 选项卡片组件
 * 用于显示单个选项，支持多选和单选模式
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Checkbox, Radio } from 'antd';
import type { UnifiedOption } from '../../types/prompt';

interface OptionCardProps {
  option: UnifiedOption;
  selected: boolean;
  onSelect: () => void;
  multiSelect?: boolean;
  disabled?: boolean;
  className?: string;
}

export const OptionCard: React.FC<OptionCardProps> = ({
  option,
  selected,
  onSelect,
  multiSelect = false,
  disabled = false,
  className = ''
}) => {
  return (
    <motion.div
      className={`option-card ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''} ${className}`}
      onClick={disabled ? undefined : onSelect}
      whileHover={disabled ? {} : { scale: 1.02, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'relative',
        padding: '20px',
        border: `2px solid ${selected ? '#667eea' : '#e0e0e0'}`,
        borderRadius: '12px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        background: selected 
          ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)'
          : 'white',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        minHeight: '120px',
        opacity: disabled ? 0.6 : 1
      }}
    >
      {/* 图标 */}
      {option.icon && (
        <div style={{ fontSize: '32px', textAlign: 'center', marginBottom: '8px' }}>
          {option.icon}
        </div>
      )}

      {/* 内容 */}
      <div style={{ flex: 1 }}>
        <h4 style={{ 
          fontSize: '16px', 
          fontWeight: 600, 
          color: '#333', 
          margin: '0 0 8px 0',
          lineHeight: 1.4
        }}>
          {option.label}
        </h4>
        {option.description && (
          <p style={{ 
            fontSize: '14px', 
            color: '#666', 
            lineHeight: 1.5, 
            margin: 0 
          }}>
            {option.description}
          </p>
        )}
      </div>

      {/* 选择器 */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        {multiSelect ? (
          <Checkbox 
            checked={selected} 
            disabled={disabled}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <Radio 
            checked={selected} 
            disabled={disabled}
            onClick={(e) => e.stopPropagation()}
          />
        )}
      </div>

      {/* 预览图（如果有） */}
      {option.preview && (
        <div style={{ marginTop: '12px', textAlign: 'center' }}>
          <img 
            src={option.preview} 
            alt={option.label}
            style={{
              maxWidth: '100%',
              maxHeight: '80px',
              borderRadius: '8px',
              objectFit: 'cover'
            }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default OptionCard;

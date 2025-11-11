/**
 * 步骤内容组件
 * 显示当前步骤的问题和选项
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OptionCard } from './OptionCard';
import type { UnifiedStep } from '../../types/prompt';

interface StepContentProps {
  step: UnifiedStep;
  onAnswer: (answer: string | string[]) => void;
  initialValue?: string | string[];
}

export const StepContent: React.FC<StepContentProps> = ({ 
  step, 
  onAnswer,
  initialValue 
}) => {
  // 判断是否多选（第1、2层为多选，第3层为单选）
  const isMultiSelect = step.layer ? step.layer < 3 : false;
  
  const [selected, setSelected] = useState<string | string[]>(() => {
    if (initialValue) return initialValue;
    return isMultiSelect ? [] : '';
  });

  // 当步骤改变时重置选择
  useEffect(() => {
    if (initialValue) {
      setSelected(initialValue);
    } else {
      setSelected(isMultiSelect ? [] : '');
    }
  }, [step.stepId, initialValue, isMultiSelect]);

  const handleSelect = (value: string) => {
    if (isMultiSelect) {
      const currentSelected = selected as string[];
      const newSelected = currentSelected.includes(value)
        ? currentSelected.filter(v => v !== value)
        : [...currentSelected, value];
      setSelected(newSelected);
      onAnswer(newSelected);
    } else {
      setSelected(value);
      onAnswer(value);
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step.stepId}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3 }}
        style={{
          flex: 1,
          padding: '32px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          overflowY: 'auto'
        }}
      >
        {/* 步骤头部 */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{
            fontSize: '24px',
            fontWeight: 600,
            color: '#333',
            marginBottom: '8px'
          }}>
            {step.question}
          </h3>
          {step.hint && (
            <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>
              {step.hint}
            </p>
          )}
          {isMultiSelect && (
            <p style={{ 
              color: '#667eea', 
              fontSize: '14px', 
              marginTop: '8px',
              fontWeight: 500 
            }}>
              💡 可以选择多个选项
            </p>
          )}
        </div>

        {/* 选项网格 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px'
        }}>
          {step.options.map((option) => (
            <OptionCard
              key={option.value}
              option={option}
              selected={
                isMultiSelect
                  ? (selected as string[]).includes(option.value)
                  : selected === option.value
              }
              onSelect={() => handleSelect(option.value)}
              multiSelect={isMultiSelect}
            />
          ))}
        </div>

        {/* 已选择提示 */}
        {isMultiSelect && (selected as string[]).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginTop: '24px',
              padding: '16px',
              background: '#f0f5ff',
              borderRadius: '8px',
              border: '1px solid #d6e4ff'
            }}
          >
            <p style={{ margin: 0, color: '#1890ff', fontSize: '14px' }}>
              已选择 {(selected as string[]).length} 项
            </p>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default StepContent;

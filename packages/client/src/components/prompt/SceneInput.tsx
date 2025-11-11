/**
 * Scene Input Component
 * Enhanced input with validation, examples, and character counter
 */

import React, { useState, useEffect } from 'react';
import { Input, Button, Space, Tag, Alert } from 'antd';
import {
  ClearOutlined,
  ThunderboltOutlined,
  BulbOutlined
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { validationService } from '../../services/validationService';
import type { ValidationResult } from '../../types/prompt';

const { TextArea } = Input;

interface SceneInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  disabled?: boolean;
  showExamples?: boolean;
  autoFocus?: boolean;
}

export const SceneInput: React.FC<SceneInputProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder = '例如：一个女孩在雨中撑着透明雨伞漫步，背景是霓虹灯闪烁的东京街头，画面温馨唯美...',
  disabled = false,
  showExamples = true,
  autoFocus = false
}) => {
  const [validation, setValidation] = useState<ValidationResult>({
    valid: true,
    errors: [],
    warnings: []
  });
  const [showExampleList, setShowExampleList] = useState(false);
  const examples = validationService.getExamples();

  // Validate input on change
  useEffect(() => {
    if (value) {
      const result = validationService.validateInput(value);
      setValidation(result);
    } else {
      setValidation({ valid: true, errors: [], warnings: [] });
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    onChange('');
  };

  const handleExampleClick = (example: string) => {
    onChange(example);
    setShowExampleList(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && onSubmit) {
      e.preventDefault();
      if (validation.valid) {
        onSubmit();
      }
    }
  };

  const charInfo = validationService.getCharacterCountInfo(value);
  const isNearLimit = charInfo.percentage > 80;
  const isOverLimit = charInfo.current > charInfo.max;

  return (
    <div style={{ width: '100%' }}>
      {/* Text Area */}
      <div style={{ position: 'relative' }}>
        <TextArea
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          rows={6}
          maxLength={charInfo.max}
          style={{
            fontSize: '16px',
            resize: 'none',
            borderColor: validation.errors.length > 0 ? '#ff4d4f' : undefined
          }}
          status={validation.errors.length > 0 ? 'error' : undefined}
        />

        {/* Clear Button */}
        {value && !disabled && (
          <Button
            type="text"
            icon={<ClearOutlined />}
            onClick={handleClear}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              zIndex: 1
            }}
          />
        )}
      </div>

      {/* Character Counter */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '8px',
        fontSize: '14px'
      }}>
        <div style={{
          color: isOverLimit ? '#ff4d4f' : isNearLimit ? '#faad14' : '#999'
        }}>
          {charInfo.current} / {charInfo.max} 字符
          {charInfo.remaining > 0 && (
            <span style={{ marginLeft: '8px', color: '#999' }}>
              (剩余 {charInfo.remaining})
            </span>
          )}
        </div>

        {onSubmit && validation.valid && value && (
          <div style={{ fontSize: '12px', color: '#999' }}>
            按 Ctrl+Enter 提交
          </div>
        )}
      </div>

      {/* Validation Messages */}
      <AnimatePresence>
        {validation.errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ marginTop: '12px' }}
          >
            <Alert
              message={validationService.getErrorMessage(validation.errors)}
              type="error"
              showIcon
              closable
            />
          </motion.div>
        )}

        {validation.warnings.length > 0 && validation.errors.length === 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ marginTop: '12px' }}
          >
            <Alert
              message={validationService.getWarningMessage(validation.warnings)}
              type="warning"
              showIcon
              closable
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Examples Section */}
      {showExamples && (
        <div style={{ marginTop: '16px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px'
          }}>
            <div style={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#666',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <BulbOutlined />
              试试这些示例：
            </div>
            <Button
              type="link"
              size="small"
              onClick={() => setShowExampleList(!showExampleList)}
            >
              {showExampleList ? '收起' : '展开全部'}
            </Button>
          </div>

          <AnimatePresence>
            {showExampleList ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                {examples.map((example, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Button
                      type="dashed"
                      block
                      onClick={() => handleExampleClick(example)}
                      disabled={disabled}
                      style={{
                        height: 'auto',
                        padding: '12px 16px',
                        textAlign: 'left',
                        whiteSpace: 'normal',
                        lineHeight: 1.6
                      }}
                    >
                      <ThunderboltOutlined style={{ marginRight: '8px', color: '#667eea' }} />
                      {example}
                    </Button>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <Space wrap>
                {examples.slice(0, 3).map((example, index) => (
                  <Tag
                    key={index}
                    color="blue"
                    style={{
                      cursor: 'pointer',
                      padding: '4px 12px',
                      fontSize: '13px'
                    }}
                    onClick={() => handleExampleClick(example)}
                  >
                    {example.slice(0, 20)}...
                  </Tag>
                ))}
              </Space>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default SceneInput;

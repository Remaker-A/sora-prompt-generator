/**
 * Auto Mode Panel Component
 * Displays auto generation interface and results
 */

import React from 'react';
import { Button, Card, Tag, Spin, Alert } from 'antd';
import { 
  ThunderboltOutlined, 
  CheckCircleOutlined,
  TrophyOutlined 
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import type { AutoGenerationResult } from '../../types/prompt';

interface AutoModePanelProps {
  userInput: string;
  onGenerate: () => Promise<void>;
  loading: boolean;
  result: AutoGenerationResult | null;
  error: string | null;
}

export const AutoModePanel: React.FC<AutoModePanelProps> = ({
  userInput,
  onGenerate,
  loading,
  result,
  error
}) => {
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
          maxWidth: '900px',
          width: '100%',
          background: 'white',
          borderRadius: '16px',
          padding: '48px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <ThunderboltOutlined style={{ fontSize: '48px', color: '#667eea' }} />
          <h2 style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#333',
            marginTop: '16px',
            marginBottom: '8px'
          }}>
            自动生成模式
          </h2>
          <p style={{ fontSize: '16px', color: '#666' }}>
            AI 将自动分析您的输入并生成完整的 Prompt
          </p>
        </div>

        {/* User Input Display */}
        <Card 
          style={{ marginBottom: '24px', background: '#f9f9f9' }}
          bodyStyle={{ padding: '16px' }}
        >
          <div style={{ fontSize: '14px', color: '#999', marginBottom: '8px' }}>
            您的输入：
          </div>
          <div style={{ fontSize: '16px', color: '#333', lineHeight: 1.6 }}>
            {userInput}
          </div>
        </Card>

        {/* Generate Button */}
        {!result && !loading && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <Button
              type="primary"
              size="large"
              icon={<ThunderboltOutlined />}
              onClick={onGenerate}
              style={{
                height: '48px',
                fontSize: '16px',
                fontWeight: 600,
                minWidth: '200px'
              }}
            >
              开始生成
            </Button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <Spin size="large" />
            <p style={{ marginTop: '16px', fontSize: '16px', color: '#666' }}>
              正在分析并生成 Prompt...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <Alert
            message="生成失败"
            description={error}
            type="error"
            showIcon
            style={{ marginBottom: '24px' }}
            action={
              <Button size="small" onClick={onGenerate}>
                重试
              </Button>
            }
          />
        )}

        {/* Results */}
        {result && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Analysis Results */}
            <Card 
              title={
                <span>
                  <CheckCircleOutlined style={{ color: '#52c41a', marginRight: '8px' }} />
                  分析结果
                </span>
              }
              style={{ marginBottom: '24px' }}
            >
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
                  检测到的元素：
                </div>
                <div>
                  {result.analysis.detectedElements.map((element, index) => (
                    <Tag key={index} color="blue" style={{ marginBottom: '8px' }}>
                      {element}
                    </Tag>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
                  自动补全的维度：
                </div>
                <div>
                  {result.analysis.autoFilledDimensions.map((dimension, index) => (
                    <Tag key={index} color="green" style={{ marginBottom: '8px' }}>
                      {dimension}
                    </Tag>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
                  置信度：
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    flex: 1,
                    height: '8px',
                    background: '#f0f0f0',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${result.analysis.confidence * 100}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #52c41a 0%, #73d13d 100%)',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                  <span style={{ fontSize: '16px', fontWeight: 600, color: '#52c41a' }}>
                    {Math.round(result.analysis.confidence * 100)}%
                  </span>
                </div>
              </div>
            </Card>

            {/* Generated Prompt */}
            <Card 
              title={
                <span>
                  <TrophyOutlined style={{ color: '#faad14', marginRight: '8px' }} />
                  生成的 Prompt
                </span>
              }
              style={{ marginBottom: '24px' }}
            >
              <div style={{
                padding: '16px',
                background: '#f9f9f9',
                borderRadius: '8px',
                fontSize: '15px',
                lineHeight: 1.8,
                color: '#333',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>
                {result.prompt}
              </div>

              {/* Metadata */}
              <div style={{
                marginTop: '16px',
                display: 'flex',
                gap: '24px',
                fontSize: '14px',
                color: '#666'
              }}>
                <span>字数：{result.metadata.wordCount}</span>
                <span>字符数：{result.metadata.characterCount}</span>
                <span>
                  质量评分：
                  <span style={{ 
                    color: result.metadata.quality >= 0.8 ? '#52c41a' : '#faad14',
                    fontWeight: 600,
                    marginLeft: '4px'
                  }}>
                    {Math.round(result.metadata.quality * 100)}%
                  </span>
                </span>
              </div>
            </Card>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'center'
            }}>
              <Button
                size="large"
                onClick={onGenerate}
                style={{ minWidth: '120px' }}
              >
                重新生成
              </Button>
              <Button
                type="primary"
                size="large"
                style={{ minWidth: '120px' }}
              >
                使用此 Prompt
              </Button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AutoModePanel;

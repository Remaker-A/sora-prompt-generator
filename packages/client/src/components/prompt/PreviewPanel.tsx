/**
 * 预览面板组件
 * 显示已选择的内容和当前进度
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Tag, Collapse, Empty, Button } from 'antd';
import { CheckCircleFilled, SaveOutlined } from '@ant-design/icons';
import { usePromptStore } from '../../stores/promptStore';
import { ExportActions } from './ExportActions';
import { useHistoryStore } from '../../stores/historyStore';

const { Panel } = Collapse;

export const PreviewPanel: React.FC = () => {
  const { answers, progress, mode, sessionId } = usePromptStore();
  const { addItem } = useHistoryStore();

  const selectedDimensions = progress.selectedDimensions || [];
  const answerEntries = Object.entries(answers);
  
  // Get generated prompt from answers or progress
  const generatedPrompt = answers['generated_prompt'] as string || '';
  
  const handleSaveToHistory = () => {
    if (generatedPrompt && progress.percentage >= 100) {
      // Convert 'guided' mode to 'layered_guided' for history
      const historyMode = mode === 'auto' ? 'auto' : 'layered_guided';
      
      addItem({
        mode: historyMode,
        userInput: generatedPrompt.substring(0, 100),
        answers,
        preview: generatedPrompt
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}
    >
      {/* 头部 */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid #f0f0f0',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
      }}>
        <h4 style={{
          margin: 0,
          fontSize: '18px',
          fontWeight: 600,
          color: '#333'
        }}>
          已选择的内容
        </h4>
        <p style={{
          margin: '8px 0 0 0',
          fontSize: '14px',
          color: '#666'
        }}>
          {answerEntries.length} 项已填写
        </p>
      </div>

      {/* 内容区域 */}
      <div style={{
        flex: 1,
        padding: '20px',
        overflowY: 'auto'
      }}>
        {/* 已选择的维度 */}
        {selectedDimensions.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h5 style={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#666',
              marginBottom: '12px'
            }}>
              选择的维度
            </h5>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedDimensions.map(dim => (
                <Tag
                  key={dim}
                  color="blue"
                  icon={<CheckCircleFilled />}
                  style={{ margin: 0 }}
                >
                  {dim}
                </Tag>
              ))}
            </div>
          </div>
        )}

        {/* 答案列表 */}
        {answerEntries.length > 0 ? (
          <Collapse
            defaultActiveKey={[answerEntries[answerEntries.length - 1]?.[0]]}
            ghost
            style={{ background: 'transparent' }}
          >
            {answerEntries.map(([key, value]) => (
              <Panel
                header={
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <CheckCircleFilled style={{ color: '#52c41a' }} />
                    <span style={{ fontWeight: 500 }}>{formatKey(key)}</span>
                  </div>
                }
                key={key}
              >
                <div style={{
                  padding: '12px',
                  background: '#f9f9f9',
                  borderRadius: '8px',
                  fontSize: '14px',
                  color: '#666'
                }}>
                  {formatValue(value)}
                </div>
              </Panel>
            ))}
          </Collapse>
        ) : (
          <Empty
            description="还没有选择任何内容"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        )}
      </div>

      {/* 底部统计 */}
      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid #f0f0f0',
        background: '#fafafa'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '14px'
        }}>
          <span style={{ color: '#666' }}>完成度</span>
          <span style={{
            fontWeight: 600,
            color: progress.percentage >= 100 ? '#52c41a' : '#667eea'
          }}>
            {progress.percentage}%
          </span>
        </div>
        <div style={{
          marginTop: '8px',
          height: '6px',
          background: '#e0e0e0',
          borderRadius: '3px',
          overflow: 'hidden'
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress.percentage}%` }}
            transition={{ duration: 0.5 }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
            }}
          />
        </div>
        
        {/* 保存到历史按钮 */}
        {generatedPrompt && progress.percentage >= 100 && (
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={handleSaveToHistory}
            style={{ width: '100%', marginTop: '12px' }}
          >
            保存到历史记录
          </Button>
        )}
      </div>
      
      {/* 导出操作 - 仅在完成时显示 */}
      {generatedPrompt && progress.percentage >= 100 && (
        <div style={{
          padding: '20px',
          borderTop: '1px solid #f0f0f0',
          background: 'white'
        }}>
          <h5 style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#666',
            marginBottom: '12px'
          }}>
            导出选项
          </h5>
          <ExportActions
            prompt={generatedPrompt}
            metadata={{
              mode: (mode || 'layered_guided') as string,
              timestamp: Date.now(),
              userInput: sessionId || '',
              wordCount: generatedPrompt.split(/\s+/).length,
              characterCount: generatedPrompt.length
            }}
            answers={answers}
          />
        </div>
      )}
    </motion.div>
  );
};

// 辅助函数：格式化键名
function formatKey(key: string): string {
  const parts = key.split('.');
  return parts[parts.length - 1] || key;
}

// 辅助函数：格式化值
function formatValue(value: any): string {
  if (Array.isArray(value)) {
    return value.join(', ');
  }
  if (typeof value === 'object') {
    return JSON.stringify(value, null, 2);
  }
  return String(value);
}

export default PreviewPanel;

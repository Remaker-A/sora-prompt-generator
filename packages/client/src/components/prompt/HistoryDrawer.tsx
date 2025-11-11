/**
 * History Drawer Component
 * Displays and manages saved prompt generation sessions
 */

import React, { useEffect } from 'react';
import { Drawer, Button, Card, Empty, Modal, Tag, message } from 'antd';
import {
  ClockCircleOutlined,
  DeleteOutlined,
  LoadingOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useHistoryStore } from '../../stores/historyStore';
import type { HistoryItem } from '../../types/prompt';

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: HistoryItem) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  open,
  onClose,
  onSelectItem
}) => {
  const { items, loading, loadFromStorage, removeItem, clearAll } = useHistoryStore();

  // Load history when drawer opens
  useEffect(() => {
    if (open) {
      loadFromStorage();
    }
  }, [open, loadFromStorage]);

  const handleDelete = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    
    Modal.confirm({
      title: '确认删除',
      icon: <ExclamationCircleOutlined />,
      content: '确定要删除这条历史记录吗？',
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        removeItem(id);
        message.success('已删除');
      }
    });
  };

  const handleClearAll = () => {
    Modal.confirm({
      title: '确认清空',
      icon: <ExclamationCircleOutlined />,
      content: '确定要清空所有历史记录吗？此操作不可恢复。',
      okText: '清空',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        clearAll();
        message.success('已清空所有历史记录');
      }
    });
  };

  const handleLoadItem = (item: HistoryItem) => {
    onSelectItem(item);
    onClose();
    message.success('已加载历史记录');
  };

  const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '刚刚';
    if (diffMins < 60) return `${diffMins} 分钟前`;
    if (diffHours < 24) return `${diffHours} 小时前`;
    if (diffDays < 7) return `${diffDays} 天前`;
    
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getModeLabel = (mode: string): { text: string; color: string } => {
    const modeMap: Record<string, { text: string; color: string }> = {
      'layered_guided': { text: '分层引导', color: 'blue' },
      'guided': { text: '引导模式', color: 'green' },
      'auto': { text: '自动生成', color: 'purple' }
    };
    return modeMap[mode] || { text: mode, color: 'default' };
  };

  return (
    <Drawer
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>历史记录</span>
          {items.length > 0 && (
            <Button
              type="text"
              danger
              size="small"
              onClick={handleClearAll}
            >
              清空全部
            </Button>
          )}
        </div>
      }
      placement="right"
      width={400}
      onClose={onClose}
      open={open}
      styles={{
        body: { padding: '16px' }
      }}
    >
      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <LoadingOutlined style={{ fontSize: '32px', color: '#667eea' }} />
          <p style={{ marginTop: '16px', color: '#666' }}>加载中...</p>
        </div>
      ) : items.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="暂无历史记录"
          style={{ marginTop: '48px' }}
        />
      ) : (
        <AnimatePresence>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {items.map((item, index) => {
              const modeInfo = getModeLabel(item.mode);
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card
                    hoverable
                    onClick={() => handleLoadItem(item)}
                    style={{
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    bodyStyle={{ padding: '16px' }}
                  >
                    {/* Header */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '12px'
                    }}>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginBottom: '4px'
                        }}>
                          <ClockCircleOutlined style={{ color: '#999', fontSize: '12px' }} />
                          <span style={{ fontSize: '12px', color: '#999' }}>
                            {formatDate(item.timestamp)}
                          </span>
                        </div>
                        <Tag color={modeInfo.color} style={{ margin: 0 }}>
                          {modeInfo.text}
                        </Tag>
                      </div>
                      <Button
                        type="text"
                        danger
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={(e) => handleDelete(item.id, e)}
                        style={{ marginTop: '-4px' }}
                      />
                    </div>

                    {/* Preview */}
                    <div style={{
                      fontSize: '14px',
                      color: '#333',
                      lineHeight: 1.6,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical'
                    }}>
                      {item.preview}
                    </div>

                    {/* Footer */}
                    {item.generatedPrompt && (
                      <div style={{
                        marginTop: '12px',
                        paddingTop: '12px',
                        borderTop: '1px solid #f0f0f0',
                        fontSize: '12px',
                        color: '#52c41a'
                      }}>
                        ✓ 已生成 Prompt
                      </div>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      )}

      {/* Footer Info */}
      {items.length > 0 && (
        <div style={{
          marginTop: '24px',
          padding: '12px',
          background: '#f9f9f9',
          borderRadius: '8px',
          fontSize: '12px',
          color: '#666',
          textAlign: 'center'
        }}>
          共 {items.length} 条记录 · 最多保存 50 条
        </div>
      )}
    </Drawer>
  );
};

export default HistoryDrawer;

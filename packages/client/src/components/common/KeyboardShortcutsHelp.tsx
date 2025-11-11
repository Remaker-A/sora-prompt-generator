/**
 * Keyboard Shortcuts Help Component
 * Displays available keyboard shortcuts
 */

import React from 'react';
import { Modal, Table, Tag } from 'antd';
import { KeyOutlined } from '@ant-design/icons';
import type { KeyboardShortcut } from '../../hooks/useKeyboardShortcuts';
import { getShortcutText } from '../../hooks/useKeyboardShortcuts';

interface KeyboardShortcutsHelpProps {
  visible: boolean;
  onClose: () => void;
  shortcuts: KeyboardShortcut[];
}

export const KeyboardShortcutsHelp: React.FC<KeyboardShortcutsHelpProps> = ({
  visible,
  onClose,
  shortcuts
}) => {
  const columns = [
    {
      title: '快捷键',
      dataIndex: 'shortcut',
      key: 'shortcut',
      width: 150,
      render: (_: any, record: KeyboardShortcut) => (
        <Tag color="blue" style={{ fontFamily: 'monospace', fontSize: '13px' }}>
          {getShortcutText(record)}
        </Tag>
      )
    },
    {
      title: '说明',
      dataIndex: 'description',
      key: 'description'
    }
  ];

  return (
    <Modal
      title={
        <span>
          <KeyOutlined style={{ marginRight: '8px' }} />
          键盘快捷键
        </span>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <Table
        dataSource={shortcuts}
        columns={columns}
        pagination={false}
        size="small"
        rowKey={(record) => `${record.key}-${record.description}`}
      />

      <div style={{
        marginTop: '16px',
        padding: '12px',
        background: '#f9f9f9',
        borderRadius: '8px',
        fontSize: '12px',
        color: '#666'
      }}>
        <strong>提示：</strong> 在输入框中按 Ctrl+Enter 可以快速提交
      </div>
    </Modal>
  );
};

export default KeyboardShortcutsHelp;

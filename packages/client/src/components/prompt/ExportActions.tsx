/**
 * Export Actions Component
 * Provides export and sharing options for generated prompts
 */

import React, { useState } from 'react';
import { Button, Dropdown, message, Space } from 'antd';
import type { MenuProps } from 'antd';
import {
  CopyOutlined,
  DownloadOutlined,
  SaveOutlined,
  ExportOutlined
} from '@ant-design/icons';
import { exportService } from '../../services/exportService';
import { useHistoryStore } from '../../stores/historyStore';
import type { ExportMetadata } from '../../types/prompt';

interface ExportActionsProps {
  prompt: string;
  metadata: ExportMetadata;
  answers?: Record<string, any>;
  compact?: boolean;
}

export const ExportActions: React.FC<ExportActionsProps> = ({
  prompt,
  metadata,
  answers = {},
  compact = false
}) => {
  const [copying, setCopying] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const { addItem } = useHistoryStore();

  /**
   * Copy prompt to clipboard
   */
  const handleCopy = async () => {
    setCopying(true);
    try {
      const success = await exportService.copyToClipboard(prompt);
      if (success) {
        message.success('已复制到剪贴板');
      } else {
        message.error('复制失败，请重试');
      }
    } catch (error) {
      message.error('复制失败');
    } finally {
      setCopying(false);
    }
  };

  /**
   * Download as text file
   */
  const handleDownloadText = () => {
    setDownloading(true);
    try {
      const formattedContent = exportService.formatPromptForExport(prompt, metadata);
      const filename = exportService.generateFilename('prompt', 'txt');
      exportService.downloadAsText(formattedContent, filename);
      message.success('文件已下载');
    } catch (error) {
      message.error('下载失败');
    } finally {
      setDownloading(false);
    }
  };

  /**
   * Download as JSON file
   */
  const handleDownloadJSON = () => {
    setDownloading(true);
    try {
      const exportData = exportService.createExportData(prompt, metadata);
      const filename = exportService.generateFilename('prompt', 'json');
      exportService.downloadAsJSON(exportData, filename);
      message.success('文件已下载');
    } catch (error) {
      message.error('下载失败');
    } finally {
      setDownloading(false);
    }
  };

  /**
   * Save to history
   */
  const handleSaveToHistory = () => {
    try {
      addItem({
        mode: metadata.mode as 'layered_guided' | 'auto',
        userInput: metadata.userInput,
        answers,
        generatedPrompt: prompt,
        preview: metadata.userInput.slice(0, 100)
      });
      message.success('已保存到历史记录');
    } catch (error) {
      message.error('保存失败');
    }
  };

  // Dropdown menu items
  const menuItems: MenuProps['items'] = [
    {
      key: 'copy',
      label: '复制到剪贴板',
      icon: <CopyOutlined />,
      onClick: handleCopy
    },
    {
      type: 'divider'
    },
    {
      key: 'download-txt',
      label: '下载为 TXT',
      icon: <DownloadOutlined />,
      onClick: handleDownloadText
    },
    {
      key: 'download-json',
      label: '下载为 JSON',
      icon: <DownloadOutlined />,
      onClick: handleDownloadJSON
    },
    {
      type: 'divider'
    },
    {
      key: 'save-history',
      label: '保存到历史',
      icon: <SaveOutlined />,
      onClick: handleSaveToHistory
    }
  ];

  if (compact) {
    // Compact mode: single dropdown button
    return (
      <Dropdown menu={{ items: menuItems }} placement="bottomRight">
        <Button
          icon={<ExportOutlined />}
          loading={copying || downloading}
        >
          导出
        </Button>
      </Dropdown>
    );
  }

  // Full mode: individual buttons
  return (
    <Space wrap>
      <Button
        icon={<CopyOutlined />}
        onClick={handleCopy}
        loading={copying}
      >
        复制
      </Button>
      
      <Dropdown
        menu={{
          items: [
            {
              key: 'txt',
              label: '下载为 TXT',
              onClick: handleDownloadText
            },
            {
              key: 'json',
              label: '下载为 JSON',
              onClick: handleDownloadJSON
            }
          ]
        }}
        placement="bottomRight"
      >
        <Button
          icon={<DownloadOutlined />}
          loading={downloading}
        >
          下载
        </Button>
      </Dropdown>

      <Button
        icon={<SaveOutlined />}
        onClick={handleSaveToHistory}
      >
        保存到历史
      </Button>
    </Space>
  );
};

export default ExportActions;

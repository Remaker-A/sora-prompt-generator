/**
 * Enhanced Prompt Builder Page
 * Integrates all new features from Phase 1-7
 */

import React, { useEffect, useState } from 'react';
import { Button, FloatButton } from 'antd';
import {
  HistoryOutlined,
  QuestionCircleOutlined,
  ArrowUpOutlined
} from '@ant-design/icons';
import { usePromptStore } from '../stores/promptStore';
import { useUIStore } from '../stores/uiStore';
import { SceneInput } from '../components/prompt/SceneInput';
import { AutoModePanel } from '../components/prompt/AutoModePanel';
import { HistoryDrawer } from '../components/prompt/HistoryDrawer';
import { ExportActions } from '../components/prompt/ExportActions';
import { ModeSelector } from '../components/prompt/ModeSelector';
import { LayeredBuilder } from '../components/prompt/LayeredBuilder';
import { PreviewPanel } from '../components/prompt/PreviewPanel';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { KeyboardShortcutsHelp } from '../components/common/KeyboardShortcutsHelp';
import { useKeyboardShortcuts, commonShortcuts } from '../hooks/useKeyboardShortcuts';
import { useProgressPersistence } from '../hooks/useProgressPersistence';
import { useResponsive } from '../hooks/useResponsive';
import { handleError } from '../utils/errorHandler';
import type { HistoryItem } from '../types/prompt';
import '../styles/responsive.css';

export const EnhancedPromptBuilderPage: React.FC = () => {
  const {
    stage,
    mode,
    loading,
    error,
    autoResult,
    startSession,
    selectMode,
    generateAuto,
    reset
  } = usePromptStore();

  const { historyDrawerOpen, toggleHistoryDrawer, helpTooltipVisible, toggleHelpTooltip } = useUIStore();
  const [userInput, setUserInput] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const responsive = useResponsive();

  // Enable progress persistence
  useProgressPersistence({
    enabled: true,
    debounceMs: 500,
    showRestorePrompt: true
  });

  const handleGenerate = async () => {
    if (!userInput.trim()) {
      handleError('请输入场景描述', { showMessage: true });
      return;
    }

    try {
      if (stage === 'input') {
        await startSession(userInput);
      }
    } catch (err) {
      handleError(err);
    }
  };

  const handleReset = () => {
    reset();
    setUserInput('');
  };

  // Setup keyboard shortcuts
  const shortcuts = [
    commonShortcuts.submit(handleGenerate),
    commonShortcuts.cancel(handleReset),
    {
      key: 'h',
      ctrl: true,
      description: '打开历史记录',
      action: toggleHistoryDrawer
    },
    {
      key: '?',
      shift: true,
      description: '显示快捷键帮助',
      action: toggleHelpTooltip
    }
  ];

  useKeyboardShortcuts({ shortcuts });

  // Handle scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle errors
  useEffect(() => {
    if (error) {
      handleError(error, {
        showMessage: true,
        onRetry: handleGenerate
      });
    }
  }, [error]);

  const handleModeSelect = async (selectedMode: 'layered_guided' | 'guided' | 'auto') => {
    try {
      if (selectedMode === 'auto') {
        await generateAuto(userInput);
      } else {
        await selectMode(selectedMode);
      }
    } catch (err) {
      handleError(err);
    }
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setUserInput(item.userInput);
    // TODO: Restore full session state
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render input stage
  if (stage === 'input') {
    return (
      <ErrorBoundary>
        <div className="responsive-container" style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: responsive.isMobile ? '16px' : '24px'
        }}>
          <div style={{
            maxWidth: '800px',
            width: '100%',
            background: 'white',
            borderRadius: '16px',
            padding: responsive.isMobile ? '24px' : '48px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
          }}>
            <h1 style={{
              fontSize: responsive.isMobile ? '24px' : '32px',
              fontWeight: 700,
              color: '#333',
              marginBottom: '16px',
              textAlign: 'center'
            }}>
              Sora Prompt 构建器
            </h1>
            <p style={{
              fontSize: '16px',
              color: '#666',
              marginBottom: '32px',
              textAlign: 'center'
            }}>
              描述您想要创建的视频场景，我们将帮助您构建完整的 Prompt
            </p>

            <SceneInput
              value={userInput}
              onChange={setUserInput}
              onSubmit={handleGenerate}
              showExamples={true}
              autoFocus={!responsive.isMobile}
            />

            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'center',
              marginTop: '24px'
            }}>
              <Button
                type="primary"
                size="large"
                onClick={handleGenerate}
                loading={loading}
                className="touch-target"
                style={{
                  minWidth: responsive.isMobile ? '100px' : '120px',
                  height: responsive.isMobile ? '44px' : '48px',
                  fontSize: '16px',
                  fontWeight: 600
                }}
              >
                开始构建
              </Button>
            </div>
          </div>

          {/* Floating Buttons */}
          <FloatButton.Group shape="circle">
            <FloatButton
              icon={<HistoryOutlined />}
              tooltip="历史记录"
              onClick={toggleHistoryDrawer}
            />
            <FloatButton
              icon={<QuestionCircleOutlined />}
              tooltip="快捷键帮助"
              onClick={toggleHelpTooltip}
            />
          </FloatButton.Group>

          {/* History Drawer */}
          <HistoryDrawer
            open={historyDrawerOpen}
            onClose={toggleHistoryDrawer}
            onSelectItem={handleHistorySelect}
          />

          {/* Keyboard Shortcuts Help */}
          <KeyboardShortcutsHelp
            visible={helpTooltipVisible}
            onClose={toggleHelpTooltip}
            shortcuts={shortcuts}
          />
        </div>
      </ErrorBoundary>
    );
  }

  // Render mode selection stage
  if (stage === 'mode_selection') {
    return (
      <ErrorBoundary>
        <ModeSelector onSelect={handleModeSelect} loading={loading} />
      </ErrorBoundary>
    );
  }

  // Render auto mode
  if (mode === 'auto' && stage === 'preview') {
    return (
      <ErrorBoundary>
        <AutoModePanel
          userInput={userInput}
          onGenerate={() => generateAuto(userInput)}
          loading={loading}
          result={autoResult}
          error={error}
        />
        
        {autoResult && (
          <div style={{ position: 'fixed', bottom: '24px', right: '24px' }}>
            <ExportActions
              prompt={autoResult.prompt}
              metadata={{
                mode: 'auto',
                timestamp: Date.now(),
                userInput,
                wordCount: autoResult.metadata.wordCount,
                characterCount: autoResult.metadata.characterCount
              }}
              compact={responsive.isMobile}
            />
          </div>
        )}
      </ErrorBoundary>
    );
  }

  // Render layered guided mode
  if (mode === 'layered_guided' && stage === 'filling') {
    return (
      <ErrorBoundary>
        <div className="responsive-grid" style={{ minHeight: '100vh' }}>
          {!responsive.isMobile && (
            <div className="responsive-sidebar">
              <PreviewPanel />
            </div>
          )}
          
          <div className="responsive-main">
            <LayeredBuilder />
          </div>

          {responsive.isDesktop && (
            <div className="responsive-preview">
              <PreviewPanel />
            </div>
          )}
        </div>

        {/* Scroll to top button */}
        {showScrollTop && (
          <FloatButton
            icon={<ArrowUpOutlined />}
            onClick={handleScrollToTop}
            type="primary"
          />
        )}
      </ErrorBoundary>
    );
  }

  // Default fallback
  return (
    <ErrorBoundary>
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Button onClick={handleReset}>返回首页</Button>
      </div>
    </ErrorBoundary>
  );
};

export default EnhancedPromptBuilderPage;

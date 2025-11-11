/**
 * Progress Persistence Hook
 * Automatically saves and restores progress
 */

import { useEffect, useCallback, useRef } from 'react';
import { usePromptStore } from '../stores/promptStore';
import { Modal } from 'antd';

interface UseProgressPersistenceOptions {
  enabled?: boolean;
  debounceMs?: number;
  showRestorePrompt?: boolean;
}

export const useProgressPersistence = ({
  enabled = true,
  debounceMs = 500,
  showRestorePrompt = true
}: UseProgressPersistenceOptions = {}) => {
  const {
    sessionId,
    mode,
    stage,
    answers,
    saveProgress,
    restoreProgress,
    clearProgress
  } = usePromptStore();

  const saveTimeoutRef = useRef<NodeJS.Timeout>();
  const hasRestoredRef = useRef(false);

  /**
   * Debounced save function
   */
  const debouncedSave = useCallback(() => {
    if (!enabled) return;

    // Clear existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    // Set new timeout
    saveTimeoutRef.current = setTimeout(() => {
      saveProgress();
      console.log('[ProgressPersistence] Progress saved');
    }, debounceMs);
  }, [enabled, debounceMs, saveProgress]);

  /**
   * Restore progress on mount
   */
  useEffect(() => {
    if (!enabled || hasRestoredRef.current) return;

    hasRestoredRef.current = true;

    // Try to restore progress
    restoreProgress();

    // Check if there's saved progress
    const { savedProgress } = usePromptStore.getState();

    if (savedProgress && showRestorePrompt) {
      // Show confirmation modal
      Modal.confirm({
        title: '恢复进度',
        content: '检测到未完成的会话，是否恢复？',
        okText: '恢复',
        cancelText: '重新开始',
        onOk: () => {
          console.log('[ProgressPersistence] Progress restored');
        },
        onCancel: () => {
          clearProgress();
          console.log('[ProgressPersistence] Progress cleared');
        }
      });
    }
  }, [enabled, showRestorePrompt, restoreProgress, clearProgress]);

  /**
   * Auto-save when state changes
   */
  useEffect(() => {
    if (!enabled) return;

    // Only save if there's an active session
    if (sessionId && stage !== 'input') {
      debouncedSave();
    }

    // Cleanup on unmount
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [enabled, sessionId, mode, stage, answers, debouncedSave]);

  /**
   * Save before page unload
   */
  useEffect(() => {
    if (!enabled) return;

    const handleBeforeUnload = () => {
      if (sessionId && stage !== 'input' && stage !== 'completed') {
        saveProgress();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [enabled, sessionId, stage, saveProgress]);

  return {
    saveProgress: debouncedSave,
    clearProgress,
    enabled
  };
};

export default useProgressPersistence;

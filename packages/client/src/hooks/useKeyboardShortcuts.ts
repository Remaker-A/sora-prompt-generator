/**
 * Keyboard Shortcuts Hook
 * Manages keyboard shortcuts for the application
 */

import { useEffect, useCallback } from 'react';
import { useUIStore } from '../stores/uiStore';

export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  meta?: boolean;
  shift?: boolean;
  alt?: boolean;
  description: string;
  action: () => void;
}

interface UseKeyboardShortcutsOptions {
  shortcuts: KeyboardShortcut[];
  enabled?: boolean;
}

export const useKeyboardShortcuts = ({
  shortcuts,
  enabled = true
}: UseKeyboardShortcutsOptions) => {
  const { keyboardShortcutsEnabled } = useUIStore();

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    // Check if shortcuts are enabled
    if (!enabled || !keyboardShortcutsEnabled) {
      return;
    }

    // Don't trigger shortcuts when typing in input fields
    const target = event.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable
    ) {
      // Allow Ctrl+Enter in text fields
      if (!(event.key === 'Enter' && (event.ctrlKey || event.metaKey))) {
        return;
      }
    }

    // Find matching shortcut
    const matchingShortcut = shortcuts.find(shortcut => {
      const keyMatches = shortcut.key.toLowerCase() === event.key.toLowerCase();
      const ctrlMatches = shortcut.ctrl ? event.ctrlKey : !event.ctrlKey;
      const metaMatches = shortcut.meta ? event.metaKey : !event.metaKey;
      const shiftMatches = shortcut.shift ? event.shiftKey : !event.shiftKey;
      const altMatches = shortcut.alt ? event.altKey : !event.altKey;

      // For Ctrl/Cmd shortcuts, check either ctrl or meta
      if (shortcut.ctrl || shortcut.meta) {
        return keyMatches && (event.ctrlKey || event.metaKey) && shiftMatches && altMatches;
      }

      return keyMatches && ctrlMatches && metaMatches && shiftMatches && altMatches;
    });

    if (matchingShortcut) {
      event.preventDefault();
      matchingShortcut.action();
    }
  }, [shortcuts, enabled, keyboardShortcutsEnabled]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  return {
    shortcuts,
    enabled: enabled && keyboardShortcutsEnabled
  };
};

/**
 * Get keyboard shortcut display text
 */
export const getShortcutText = (shortcut: KeyboardShortcut): string => {
  const parts: string[] = [];
  
  const isMac = navigator.platform.includes('Mac');
  
  if (shortcut.ctrl || shortcut.meta) {
    parts.push(isMac ? '⌘' : 'Ctrl');
  }
  if (shortcut.shift) {
    parts.push('Shift');
  }
  if (shortcut.alt) {
    parts.push(isMac ? '⌥' : 'Alt');
  }
  
  parts.push(shortcut.key.toUpperCase());
  
  return parts.join(' + ');
};

/**
 * Common keyboard shortcuts
 */
export const commonShortcuts = {
  save: (action: () => void): KeyboardShortcut => ({
    key: 's',
    ctrl: true,
    description: '保存',
    action
  }),
  
  copy: (action: () => void): KeyboardShortcut => ({
    key: 'c',
    ctrl: true,
    description: '复制',
    action
  }),
  
  submit: (action: () => void): KeyboardShortcut => ({
    key: 'Enter',
    ctrl: true,
    description: '提交',
    action
  }),
  
  cancel: (action: () => void): KeyboardShortcut => ({
    key: 'Escape',
    description: '取消',
    action
  }),
  
  help: (action: () => void): KeyboardShortcut => ({
    key: '?',
    shift: true,
    description: '帮助',
    action
  }),
  
  previous: (action: () => void): KeyboardShortcut => ({
    key: 'ArrowLeft',
    description: '上一步',
    action
  }),
  
  next: (action: () => void): KeyboardShortcut => ({
    key: 'ArrowRight',
    description: '下一步',
    action
  })
};

export default useKeyboardShortcuts;

/**
 * UI Store Tests
 */

import { renderHook, act } from '@testing-library/react';
import { useUIStore } from '../uiStore';

describe('UIStore', () => {
  beforeEach(() => {
    // Reset store state
    const { result } = renderHook(() => useUIStore());
    act(() => {
      result.current.closeAll();
      result.current.setKeyboardShortcuts(true);
    });
  });

  test('should initialize with default values', () => {
    const { result } = renderHook(() => useUIStore());
    
    expect(result.current.historyDrawerOpen).toBe(false);
    expect(result.current.exportMenuOpen).toBe(false);
    expect(result.current.helpTooltipVisible).toBe(false);
    expect(result.current.keyboardShortcutsEnabled).toBe(true);
  });

  describe('History Drawer', () => {
    test('should toggle history drawer', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.toggleHistoryDrawer();
      });
      
      expect(result.current.historyDrawerOpen).toBe(true);
      
      act(() => {
        result.current.toggleHistoryDrawer();
      });
      
      expect(result.current.historyDrawerOpen).toBe(false);
    });

    test('should set history drawer open state', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.setHistoryDrawerOpen(true);
      });
      
      expect(result.current.historyDrawerOpen).toBe(true);
      
      act(() => {
        result.current.setHistoryDrawerOpen(false);
      });
      
      expect(result.current.historyDrawerOpen).toBe(false);
    });

    test('should close other UI elements when opening history drawer', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.setExportMenuOpen(true);
        result.current.setHelpTooltipVisible(true);
      });
      
      act(() => {
        result.current.toggleHistoryDrawer();
      });
      
      expect(result.current.historyDrawerOpen).toBe(true);
      expect(result.current.exportMenuOpen).toBe(false);
      expect(result.current.helpTooltipVisible).toBe(false);
    });
  });

  describe('Export Menu', () => {
    test('should toggle export menu', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.toggleExportMenu();
      });
      
      expect(result.current.exportMenuOpen).toBe(true);
      
      act(() => {
        result.current.toggleExportMenu();
      });
      
      expect(result.current.exportMenuOpen).toBe(false);
    });

    test('should set export menu open state', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.setExportMenuOpen(true);
      });
      
      expect(result.current.exportMenuOpen).toBe(true);
    });

    test('should close other UI elements when opening export menu', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.setHistoryDrawerOpen(true);
      });
      
      act(() => {
        result.current.toggleExportMenu();
      });
      
      expect(result.current.exportMenuOpen).toBe(true);
      expect(result.current.historyDrawerOpen).toBe(false);
    });
  });

  describe('Help Tooltip', () => {
    test('should toggle help tooltip', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.toggleHelpTooltip();
      });
      
      expect(result.current.helpTooltipVisible).toBe(true);
      
      act(() => {
        result.current.toggleHelpTooltip();
      });
      
      expect(result.current.helpTooltipVisible).toBe(false);
    });

    test('should set help tooltip visible state', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.setHelpTooltipVisible(true);
      });
      
      expect(result.current.helpTooltipVisible).toBe(true);
    });
  });

  describe('Keyboard Shortcuts', () => {
    test('should enable/disable keyboard shortcuts', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.setKeyboardShortcuts(false);
      });
      
      expect(result.current.keyboardShortcutsEnabled).toBe(false);
      
      act(() => {
        result.current.setKeyboardShortcuts(true);
      });
      
      expect(result.current.keyboardShortcutsEnabled).toBe(true);
    });
  });

  describe('Close All', () => {
    test('should close all UI elements', () => {
      const { result } = renderHook(() => useUIStore());
      
      act(() => {
        result.current.setHistoryDrawerOpen(true);
        result.current.setExportMenuOpen(true);
        result.current.setHelpTooltipVisible(true);
      });
      
      act(() => {
        result.current.closeAll();
      });
      
      expect(result.current.historyDrawerOpen).toBe(false);
      expect(result.current.exportMenuOpen).toBe(false);
      expect(result.current.helpTooltipVisible).toBe(false);
    });
  });
});

/**
 * UI Store
 * Manages UI state (drawers, modals, tooltips) using Zustand
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface UIState {
  historyDrawerOpen: boolean;
  exportMenuOpen: boolean;
  helpTooltipVisible: boolean;
  keyboardShortcutsEnabled: boolean;
  
  // Actions
  toggleHistoryDrawer: () => void;
  setHistoryDrawerOpen: (open: boolean) => void;
  toggleExportMenu: () => void;
  setExportMenuOpen: (open: boolean) => void;
  toggleHelpTooltip: () => void;
  setHelpTooltipVisible: (visible: boolean) => void;
  setKeyboardShortcuts: (enabled: boolean) => void;
  closeAll: () => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      historyDrawerOpen: false,
      exportMenuOpen: false,
      helpTooltipVisible: false,
      keyboardShortcutsEnabled: true,

      /**
       * Toggle history drawer
       */
      toggleHistoryDrawer: () => {
        set((state) => ({
          historyDrawerOpen: !state.historyDrawerOpen,
          // Close other UI elements
          exportMenuOpen: false,
          helpTooltipVisible: false
        }));
      },

      /**
       * Set history drawer open state
       */
      setHistoryDrawerOpen: (open) => {
        set({ 
          historyDrawerOpen: open,
          // Close other UI elements if opening
          exportMenuOpen: open ? false : undefined,
          helpTooltipVisible: open ? false : undefined
        });
      },

      /**
       * Toggle export menu
       */
      toggleExportMenu: () => {
        set((state) => ({
          exportMenuOpen: !state.exportMenuOpen,
          // Close other UI elements
          historyDrawerOpen: false,
          helpTooltipVisible: false
        }));
      },

      /**
       * Set export menu open state
       */
      setExportMenuOpen: (open) => {
        set({ 
          exportMenuOpen: open,
          // Close other UI elements if opening
          historyDrawerOpen: open ? false : undefined,
          helpTooltipVisible: open ? false : undefined
        });
      },

      /**
       * Toggle help tooltip
       */
      toggleHelpTooltip: () => {
        set((state) => ({
          helpTooltipVisible: !state.helpTooltipVisible,
          // Close other UI elements
          historyDrawerOpen: false,
          exportMenuOpen: false
        }));
      },

      /**
       * Set help tooltip visible state
       */
      setHelpTooltipVisible: (visible) => {
        set({ 
          helpTooltipVisible: visible,
          // Close other UI elements if showing
          historyDrawerOpen: visible ? false : undefined,
          exportMenuOpen: visible ? false : undefined
        });
      },

      /**
       * Enable/disable keyboard shortcuts
       */
      setKeyboardShortcuts: (enabled) => {
        set({ keyboardShortcutsEnabled: enabled });
      },

      /**
       * Close all UI elements
       */
      closeAll: () => {
        set({
          historyDrawerOpen: false,
          exportMenuOpen: false,
          helpTooltipVisible: false
        });
      }
    }),
    { name: 'ui-store' }
  )
);

export default useUIStore;

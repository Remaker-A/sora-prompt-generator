/**
 * History Store
 * Manages prompt generation history using Zustand
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { storageService } from '../services/storageService';
import type { HistoryItem } from '../types/prompt';

interface HistoryState {
  items: HistoryItem[];
  maxItems: number;
  loading: boolean;
  
  // Actions
  addItem: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  loadItem: (id: string) => HistoryItem | null;
  loadFromStorage: () => void;
  saveToStorage: () => void;
}

const MAX_HISTORY_ITEMS = 50;

export const useHistoryStore = create<HistoryState>()(
  devtools(
    (set, get) => ({
      items: [],
      maxItems: MAX_HISTORY_ITEMS,
      loading: false,

      /**
       * Add a new history item
       */
      addItem: (item) => {
        const newItem: HistoryItem = {
          ...item,
          id: generateId(),
          timestamp: Date.now(),
          preview: item.userInput.slice(0, 100) // First 100 chars
        };

        set((state) => {
          // Add to beginning of array
          const newItems = [newItem, ...state.items];
          
          // Limit to max items
          const limitedItems = newItems.slice(0, state.maxItems);
          
          // Save to storage
          storageService.saveHistory(limitedItems);
          
          return { items: limitedItems };
        });
      },

      /**
       * Remove a history item by ID
       */
      removeItem: (id) => {
        set((state) => {
          const newItems = state.items.filter(item => item.id !== id);
          
          // Save to storage
          storageService.saveHistory(newItems);
          
          return { items: newItems };
        });
      },

      /**
       * Clear all history items
       */
      clearAll: () => {
        set({ items: [] });
        storageService.saveHistory([]);
      },

      /**
       * Load a specific history item by ID
       */
      loadItem: (id) => {
        const { items } = get();
        return items.find(item => item.id === id) || null;
      },

      /**
       * Load history from storage
       */
      loadFromStorage: () => {
        set({ loading: true });
        
        try {
          const items = storageService.loadHistory();
          set({ items, loading: false });
        } catch (error) {
          console.error('[HistoryStore] Failed to load from storage:', error);
          set({ items: [], loading: false });
        }
      },

      /**
       * Save current history to storage
       */
      saveToStorage: () => {
        const { items } = get();
        storageService.saveHistory(items);
      }
    }),
    { name: 'history-store' }
  )
);

/**
 * Generate a unique ID for history items
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export default useHistoryStore;

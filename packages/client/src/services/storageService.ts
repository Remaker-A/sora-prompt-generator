/**
 * Storage Service
 * Handles localStorage and sessionStorage operations for history and progress persistence
 */

export interface HistoryItem {
  id: string;
  timestamp: number;
  mode: 'layered_guided' | 'auto';
  userInput: string;
  answers: Record<string, any>;
  generatedPrompt?: string;
  preview: string;
}

const HISTORY_STORAGE_KEY = 'prompt_generator_history';
const PROGRESS_STORAGE_KEY = 'prompt_generator_progress';
const MAX_HISTORY_ITEMS = 50;

class StorageService {
  /**
   * Save history items to localStorage
   */
  saveHistory(items: HistoryItem[]): void {
    try {
      // Limit to max items
      const limitedItems = items.slice(0, MAX_HISTORY_ITEMS);
      const serialized = JSON.stringify(limitedItems);
      localStorage.setItem(HISTORY_STORAGE_KEY, serialized);
    } catch (error) {
      console.error('[StorageService] Failed to save history:', error);
      // Handle quota exceeded error
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        // Try to clear old items and retry
        this.clearOldItems(30); // Clear items older than 30 days
        try {
          const limitedItems = items.slice(0, MAX_HISTORY_ITEMS);
          const serialized = JSON.stringify(limitedItems);
          localStorage.setItem(HISTORY_STORAGE_KEY, serialized);
        } catch (retryError) {
          console.error('[StorageService] Failed to save history after cleanup:', retryError);
        }
      }
    }
  }

  /**
   * Load history items from localStorage
   */
  loadHistory(): HistoryItem[] {
    try {
      const serialized = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!serialized) {
        return [];
      }

      const items = JSON.parse(serialized);
      
      // Validate structure
      if (!Array.isArray(items)) {
        console.warn('[StorageService] Invalid history data structure');
        return [];
      }

      // Validate each item
      const validItems = items.filter(this.isValidHistoryItem);
      
      // If some items were invalid, save the cleaned list
      if (validItems.length !== items.length) {
        this.saveHistory(validItems);
      }

      return validItems;
    } catch (error) {
      console.error('[StorageService] Failed to load history:', error);
      return [];
    }
  }

  /**
   * Save progress to sessionStorage
   */
  saveProgress(data: any): void {
    try {
      const serialized = JSON.stringify(data);
      sessionStorage.setItem(PROGRESS_STORAGE_KEY, serialized);
    } catch (error) {
      console.error('[StorageService] Failed to save progress:', error);
    }
  }

  /**
   * Load progress from sessionStorage
   */
  loadProgress(): any | null {
    try {
      const serialized = sessionStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!serialized) {
        return null;
      }

      const data = JSON.parse(serialized);
      
      // Basic validation
      if (typeof data !== 'object' || data === null) {
        console.warn('[StorageService] Invalid progress data');
        return null;
      }

      return data;
    } catch (error) {
      console.error('[StorageService] Failed to load progress:', error);
      return null;
    }
  }

  /**
   * Clear progress from sessionStorage
   */
  clearProgress(): void {
    try {
      sessionStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch (error) {
      console.error('[StorageService] Failed to clear progress:', error);
    }
  }

  /**
   * Get approximate storage size in bytes
   */
  getStorageSize(): number {
    try {
      let total = 0;
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          const value = localStorage.getItem(key);
          if (value) {
            total += key.length + value.length;
          }
        }
      }
      return total * 2; // Approximate bytes (UTF-16)
    } catch (error) {
      console.error('[StorageService] Failed to calculate storage size:', error);
      return 0;
    }
  }

  /**
   * Clear items older than specified days
   */
  clearOldItems(maxAgeDays: number): void {
    try {
      const items = this.loadHistory();
      const cutoffTime = Date.now() - (maxAgeDays * 24 * 60 * 60 * 1000);
      
      const recentItems = items.filter(item => item.timestamp > cutoffTime);
      
      if (recentItems.length < items.length) {
        this.saveHistory(recentItems);
        console.log(`[StorageService] Cleared ${items.length - recentItems.length} old items`);
      }
    } catch (error) {
      console.error('[StorageService] Failed to clear old items:', error);
    }
  }

  /**
   * Validate history item structure
   */
  private isValidHistoryItem(item: any): item is HistoryItem {
    return (
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.timestamp === 'number' &&
      (item.mode === 'layered_guided' || item.mode === 'auto') &&
      typeof item.userInput === 'string' &&
      typeof item.answers === 'object' &&
      typeof item.preview === 'string'
    );
  }

  /**
   * Clear all storage (for testing/debugging)
   */
  clearAll(): void {
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
      sessionStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch (error) {
      console.error('[StorageService] Failed to clear all storage:', error);
    }
  }
}

// Export singleton instance
export const storageService = new StorageService();
export default storageService;

/**
 * Storage Service Tests
 */

import { storageService } from '../storageService';
import type { HistoryItem } from '../../types/prompt';

describe('StorageService', () => {
  beforeEach(() => {
    // Clear storage before each test
    localStorage.clear();
    sessionStorage.clear();
  });

  describe('History Management', () => {
    const mockHistoryItem: HistoryItem = {
      id: 'test-1',
      timestamp: Date.now(),
      mode: 'layered_guided',
      userInput: 'Test input',
      answers: { test: 'value' },
      preview: 'Test input'
    };

    test('should save history to localStorage', () => {
      const items = [mockHistoryItem];
      storageService.saveHistory(items);
      
      const saved = localStorage.getItem('prompt_generator_history');
      expect(saved).toBeTruthy();
      expect(JSON.parse(saved!)).toEqual(items);
    });

    test('should load history from localStorage', () => {
      const items = [mockHistoryItem];
      localStorage.setItem('prompt_generator_history', JSON.stringify(items));
      
      const loaded = storageService.loadHistory();
      expect(loaded).toEqual(items);
    });

    test('should return empty array when no history exists', () => {
      const loaded = storageService.loadHistory();
      expect(loaded).toEqual([]);
    });

    test('should limit history to max items', () => {
      const items = Array.from({ length: 60 }, (_, i) => ({
        ...mockHistoryItem,
        id: `test-${i}`
      }));
      
      storageService.saveHistory(items);
      const loaded = storageService.loadHistory();
      
      expect(loaded.length).toBe(50);
    });

    test('should filter invalid history items', () => {
      const items = [
        mockHistoryItem,
        { invalid: 'item' } as any,
        mockHistoryItem
      ];
      
      localStorage.setItem('prompt_generator_history', JSON.stringify(items));
      const loaded = storageService.loadHistory();
      
      expect(loaded.length).toBe(2);
    });
  });

  describe('Progress Management', () => {
    const mockProgress = {
      sessionId: 'test-session',
      mode: 'layered_guided',
      answers: { test: 'value' }
    };

    test('should save progress to sessionStorage', () => {
      storageService.saveProgress(mockProgress);
      
      const saved = sessionStorage.getItem('prompt_generator_progress');
      expect(saved).toBeTruthy();
      expect(JSON.parse(saved!)).toEqual(mockProgress);
    });

    test('should load progress from sessionStorage', () => {
      sessionStorage.setItem('prompt_generator_progress', JSON.stringify(mockProgress));
      
      const loaded = storageService.loadProgress();
      expect(loaded).toEqual(mockProgress);
    });

    test('should return null when no progress exists', () => {
      const loaded = storageService.loadProgress();
      expect(loaded).toBeNull();
    });

    test('should clear progress', () => {
      storageService.saveProgress(mockProgress);
      storageService.clearProgress();
      
      const loaded = storageService.loadProgress();
      expect(loaded).toBeNull();
    });
  });

  describe('Utility Methods', () => {
    test('should calculate storage size', () => {
      localStorage.setItem('test', 'value');
      const size = storageService.getStorageSize();
      expect(size).toBeGreaterThan(0);
    });

    test('should clear old items', () => {
      const oldItem: HistoryItem = {
        id: 'old',
        timestamp: Date.now() - (40 * 24 * 60 * 60 * 1000), // 40 days ago
        mode: 'layered_guided',
        userInput: 'Old input',
        answers: {},
        preview: 'Old input'
      };
      
      const newItem: HistoryItem = {
        id: 'new',
        timestamp: Date.now(),
        mode: 'layered_guided',
        userInput: 'New input',
        answers: {},
        preview: 'New input'
      };
      
      storageService.saveHistory([oldItem, newItem]);
      storageService.clearOldItems(30);
      
      const loaded = storageService.loadHistory();
      expect(loaded.length).toBe(1);
      expect(loaded[0].id).toBe('new');
    });
  });
});

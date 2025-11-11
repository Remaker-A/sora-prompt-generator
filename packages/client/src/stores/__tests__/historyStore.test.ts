/**
 * History Store Tests
 */

import { renderHook, act } from '@testing-library/react';
import { useHistoryStore } from '../historyStore';
import { storageService } from '../../services/storageService';

// Mock storageService
jest.mock('../../services/storageService', () => ({
  storageService: {
    saveHistory: jest.fn(),
    loadHistory: jest.fn(() => []),
    clearProgress: jest.fn()
  }
}));

describe('HistoryStore', () => {
  beforeEach(() => {
    // Reset store state
    const { result } = renderHook(() => useHistoryStore());
    act(() => {
      result.current.clearAll();
    });
    
    // Clear mocks
    jest.clearAllMocks();
  });

  test('should initialize with empty items', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    expect(result.current.items).toEqual([]);
    expect(result.current.maxItems).toBe(50);
  });

  test('should add item to history', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    act(() => {
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'Test input',
        answers: {},
        preview: 'Test input'
      });
    });
    
    expect(result.current.items.length).toBe(1);
    expect(result.current.items[0].userInput).toBe('Test input');
    expect(result.current.items[0].id).toBeTruthy();
    expect(result.current.items[0].timestamp).toBeTruthy();
  });

  test('should add items to beginning of array', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    act(() => {
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'First',
        answers: {},
        preview: 'First'
      });
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'Second',
        answers: {},
        preview: 'Second'
      });
    });
    
    expect(result.current.items[0].userInput).toBe('Second');
    expect(result.current.items[1].userInput).toBe('First');
  });

  test('should limit items to maxItems', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    act(() => {
      // Add 51 items
      for (let i = 0; i < 51; i++) {
        result.current.addItem({
          mode: 'layered_guided',
          userInput: `Test ${i}`,
          answers: {},
          preview: `Test ${i}`
        });
      }
    });
    
    expect(result.current.items.length).toBe(50);
  });

  test('should remove item by id', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    let itemId = '';
    
    act(() => {
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'Test',
        answers: {},
        preview: 'Test'
      });
      itemId = result.current.items[0].id;
    });
    
    act(() => {
      result.current.removeItem(itemId);
    });
    
    expect(result.current.items.length).toBe(0);
  });

  test('should clear all items', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    act(() => {
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'Test 1',
        answers: {},
        preview: 'Test 1'
      });
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'Test 2',
        answers: {},
        preview: 'Test 2'
      });
    });
    
    act(() => {
      result.current.clearAll();
    });
    
    expect(result.current.items.length).toBe(0);
  });

  test('should load item by id', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    let itemId = '';
    
    act(() => {
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'Test',
        answers: {},
        preview: 'Test'
      });
      itemId = result.current.items[0].id;
    });
    
    const loaded = result.current.loadItem(itemId);
    
    expect(loaded).toBeTruthy();
    expect(loaded?.userInput).toBe('Test');
  });

  test('should return null for non-existent item', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    const loaded = result.current.loadItem('non-existent');
    
    expect(loaded).toBeNull();
  });

  test('should load from storage', () => {
    const mockItems = [
      {
        id: 'test-1',
        timestamp: Date.now(),
        mode: 'layered_guided' as const,
        userInput: 'Test',
        answers: {},
        preview: 'Test'
      }
    ];
    
    (storageService.loadHistory as jest.Mock).mockReturnValue(mockItems);
    
    const { result } = renderHook(() => useHistoryStore());
    
    act(() => {
      result.current.loadFromStorage();
    });
    
    expect(result.current.items).toEqual(mockItems);
    expect(storageService.loadHistory).toHaveBeenCalled();
  });

  test('should save to storage when adding item', () => {
    const { result } = renderHook(() => useHistoryStore());
    
    act(() => {
      result.current.addItem({
        mode: 'layered_guided',
        userInput: 'Test',
        answers: {},
        preview: 'Test'
      });
    });
    
    expect(storageService.saveHistory).toHaveBeenCalled();
  });
});

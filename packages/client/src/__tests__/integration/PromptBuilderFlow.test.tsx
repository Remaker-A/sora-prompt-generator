/**
 * Prompt Builder Integration Tests
 * Tests the complete user flow from input to export
 */

import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderHook } from '@testing-library/react';
import '@testing-library/jest-dom';
import { EnhancedPromptBuilderPage } from '../../pages/EnhancedPromptBuilderPage';
import { usePromptStore } from '../../stores/promptStore';
import { promptAPI } from '../../services/promptAPI';

// Mock the API
jest.mock('../../services/promptAPI');

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(() => Promise.resolve())
  }
});

// Mock storage
const storageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

Object.defineProperty(window, 'localStorage', { value: storageMock });
Object.defineProperty(window, 'sessionStorage', { value: storageMock });

describe('Prompt Builder Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    storageMock.getItem.mockReturnValue(null);
  });

  describe('Input Stage', () => {
    test('should render input stage initially', () => {
      render(<EnhancedPromptBuilderPage />);
      
      expect(screen.getByText('Sora Prompt 构建器')).toBeInTheDocument();
    });

    test('should start session with valid input', async () => {
      const user = userEvent.setup();
      (promptAPI.startSession as jest.Mock).mockResolvedValue({ success: true });
      
      render(<EnhancedPromptBuilderPage />);
      
      const input = screen.getByPlaceholderText(/例如：一个女孩/);
      await user.type(input, 'A girl walking');
      
      const button = screen.getByText('开始构建');
      await user.click(button);
      
      await waitFor(() => {
        expect(promptAPI.startSession).toHaveBeenCalled();
      });
    });
  });

  describe('Export Flow', () => {
    test('should show export actions when completed', async () => {
      render(<EnhancedPromptBuilderPage />);
      
      const { result } = renderHook(() => usePromptStore());
      act(() => {
        result.current.setGeneratedPrompt('Test prompt');
        result.current.setProgress({ percentage: 100 });
      });
      
      await waitFor(() => {
        expect(screen.queryByText('导出选项')).toBeInTheDocument();
      });
    });
  });

  describe('Persistence', () => {
    test('should save progress to storage', async () => {
      render(<EnhancedPromptBuilderPage />);
      
      const { result } = renderHook(() => usePromptStore());
      act(() => {
        result.current.setAnswer('test.key', 'test value');
      });
      
      await waitFor(() => {
        expect(storageMock.setItem).toHaveBeenCalled();
      });
    });
  });
});

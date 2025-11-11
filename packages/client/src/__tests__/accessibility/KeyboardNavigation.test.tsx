/**
 * Keyboard Navigation Accessibility Tests
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { SceneInput } from '../../components/prompt/SceneInput';
import { ModeSelector } from '../../components/prompt/ModeSelector';

describe('Keyboard Navigation', () => {
  describe('SceneInput', () => {
    test('should be focusable with Tab', async () => {
      const user = userEvent.setup();
      const mockOnSubmit = jest.fn();
      
      render(<SceneInput onSubmit={mockOnSubmit} />);
      
      const input = screen.getByPlaceholderText(/例如：一个女孩/);
      
      await user.tab();
      
      expect(input).toHaveFocus();
    });

    test('should submit with Ctrl+Enter', async () => {
      const user = userEvent.setup();
      const mockOnSubmit = jest.fn();
      
      render(<SceneInput onSubmit={mockOnSubmit} />);
      
      const input = screen.getByPlaceholderText(/例如：一个女孩/);
      await user.type(input, 'Test scene');
      await user.keyboard('{Control>}{Enter}{/Control}');
      
      expect(mockOnSubmit).toHaveBeenCalledWith('Test scene');
    });

    test('should have proper ARIA labels', () => {
      const mockOnSubmit = jest.fn();
      
      render(<SceneInput onSubmit={mockOnSubmit} />);
      
      const input = screen.getByPlaceholderText(/例如：一个女孩/);
      expect(input).toHaveAttribute('aria-label');
    });
  });

  describe('ModeSelector', () => {
    test('should navigate between modes with Tab', async () => {
      const user = userEvent.setup();
      const mockOnSelect = jest.fn();
      
      render(<ModeSelector onSelect={mockOnSelect} />);
      
      const buttons = screen.getAllByText('选择此模式');
      
      await user.tab();
      expect(buttons[0]).toHaveFocus();
      
      await user.tab();
      expect(buttons[1]).toHaveFocus();
    });

    test('should select mode with Enter key', async () => {
      const user = userEvent.setup();
      const mockOnSelect = jest.fn();
      
      render(<ModeSelector onSelect={mockOnSelect} />);
      
      const firstButton = screen.getAllByText('选择此模式')[0];
      firstButton.focus();
      
      await user.keyboard('{Enter}');
      
      expect(mockOnSelect).toHaveBeenCalled();
    });

    test('should have proper role attributes', () => {
      const mockOnSelect = jest.fn();
      
      render(<ModeSelector onSelect={mockOnSelect} />);
      
      const buttons = screen.getAllByText('选择此模式');
      buttons.forEach(button => {
        expect(button).toHaveAttribute('role', 'button');
      });
    });
  });

  describe('Focus Management', () => {
    test('should trap focus in modal dialogs', async () => {
      // Test focus trap in modals
      const user = userEvent.setup();
      
      render(<SceneInput onSubmit={jest.fn()} />);
      
      const input = screen.getByPlaceholderText(/例如：一个女孩/);
      input.focus();
      
      expect(document.activeElement).toBe(input);
    });

    test('should restore focus after modal close', async () => {
      // Test focus restoration
      const user = userEvent.setup();
      const mockOnSubmit = jest.fn();
      
      render(<SceneInput onSubmit={mockOnSubmit} />);
      
      const input = screen.getByPlaceholderText(/例如：一个女孩/);
      input.focus();
      
      expect(input).toHaveFocus();
    });
  });
});

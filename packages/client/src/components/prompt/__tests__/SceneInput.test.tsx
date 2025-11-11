/**
 * SceneInput Component Tests
 */

import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { SceneInput } from '../SceneInput';

describe('SceneInput', () => {
  const mockOnChange = jest.fn();
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should render with placeholder', () => {
    render(
      <SceneInput
        value=""
        onChange={mockOnChange}
      />
    );
    
    const textarea = screen.getByPlaceholderText(/例如：一个女孩/);
    expect(textarea).toBeInTheDocument();
  });

  test('should display current value', () => {
    const value = 'Test input';
    
    render(
      <SceneInput
        value={value}
        onChange={mockOnChange}
      />
    );
    
    const textarea = screen.getByDisplayValue(value);
    expect(textarea).toBeInTheDocument();
  });

  test('should call onChange when text changes', () => {
    render(
      <SceneInput
        value=""
        onChange={mockOnChange}
      />
    );
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'New text' } });
    
    expect(mockOnChange).toHaveBeenCalledWith('New text');
  });

  test('should show character counter', () => {
    render(
      <SceneInput
        value="Hello"
        onChange={mockOnChange}
      />
    );
    
    expect(screen.getByText(/5 \/ 1000 字符/)).toBeInTheDocument();
  });

  test('should show remaining characters', () => {
    render(
      <SceneInput
        value="Hello"
        onChange={mockOnChange}
      />
    );
    
    expect(screen.getByText(/剩余 995/)).toBeInTheDocument();
  });

  test('should show clear button when has value', () => {
    render(
      <SceneInput
        value="Test"
        onChange={mockOnChange}
      />
    );
    
    const clearButton = screen.getByRole('button');
    expect(clearButton).toBeInTheDocument();
  });

  test('should clear value when clear button clicked', () => {
    render(
      <SceneInput
        value="Test"
        onChange={mockOnChange}
      />
    );
    
    const clearButton = screen.getByRole('button');
    fireEvent.click(clearButton);
    
    expect(mockOnChange).toHaveBeenCalledWith('');
  });

  test('should show validation error for empty input', () => {
    const { rerender } = render(
      <SceneInput
        value=""
        onChange={mockOnChange}
      />
    );
    
    // Type and then clear
    rerender(
      <SceneInput
        value="a"
        onChange={mockOnChange}
      />
    );
    
    rerender(
      <SceneInput
        value=""
        onChange={mockOnChange}
      />
    );
    
    // Error should not show for empty (only when user tries to submit)
    expect(screen.queryByText(/输入不能为空/)).not.toBeInTheDocument();
  });

  test('should show examples section', () => {
    render(
      <SceneInput
        value=""
        onChange={mockOnChange}
        showExamples={true}
      />
    );
    
    expect(screen.getByText(/试试这些示例/)).toBeInTheDocument();
  });

  test('should hide examples when showExamples is false', () => {
    render(
      <SceneInput
        value=""
        onChange={mockOnChange}
        showExamples={false}
      />
    );
    
    expect(screen.queryByText(/试试这些示例/)).not.toBeInTheDocument();
  });

  test('should call onSubmit when Ctrl+Enter pressed', () => {
    render(
      <SceneInput
        value="Valid input text"
        onChange={mockOnChange}
        onSubmit={mockOnSubmit}
      />
    );
    
    const textarea = screen.getByRole('textbox');
    fireEvent.keyDown(textarea, { key: 'Enter', ctrlKey: true });
    
    expect(mockOnSubmit).toHaveBeenCalled();
  });

  test('should be disabled when disabled prop is true', () => {
    render(
      <SceneInput
        value=""
        onChange={mockOnChange}
        disabled={true}
      />
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeDisabled();
  });
});

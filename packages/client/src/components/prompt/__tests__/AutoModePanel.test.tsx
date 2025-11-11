/**
 * AutoModePanel Component Tests
 */

import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AutoModePanel } from '../AutoModePanel';
import type { AutoGenerationResult } from '../../../types/prompt';

describe('AutoModePanel', () => {
  const mockOnGenerate = jest.fn();
  const mockUserInput = 'Test scene description';

  const mockResult: AutoGenerationResult = {
    analysis: {
      detectedElements: ['角色', '场景'],
      autoFilledDimensions: ['光照', '镜头'],
      confidence: 0.85
    },
    prompt: 'Generated prompt text',
    metadata: {
      wordCount: 50,
      characterCount: 200,
      quality: 0.9
    }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should render with user input', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={null}
        error={null}
      />
    );
    
    expect(screen.getByText('自动生成模式')).toBeInTheDocument();
    expect(screen.getByText(mockUserInput)).toBeInTheDocument();
  });

  test('should show generate button when no result', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={null}
        error={null}
      />
    );
    
    const button = screen.getByText('开始生成');
    expect(button).toBeInTheDocument();
  });

  test('should call onGenerate when button clicked', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={null}
        error={null}
      />
    );
    
    const button = screen.getByText('开始生成');
    fireEvent.click(button);
    
    expect(mockOnGenerate).toHaveBeenCalledTimes(1);
  });

  test('should show loading state', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={true}
        result={null}
        error={null}
      />
    );
    
    expect(screen.getByText(/正在分析并生成/)).toBeInTheDocument();
  });

  test('should show error message', () => {
    const errorMessage = 'Generation failed';
    
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={null}
        error={errorMessage}
      />
    );
    
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.getByText('重试')).toBeInTheDocument();
  });

  test('should display analysis results', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={mockResult}
        error={null}
      />
    );
    
    expect(screen.getByText('分析结果')).toBeInTheDocument();
    expect(screen.getByText('角色')).toBeInTheDocument();
    expect(screen.getByText('场景')).toBeInTheDocument();
    expect(screen.getByText('光照')).toBeInTheDocument();
    expect(screen.getByText('85%')).toBeInTheDocument();
  });

  test('should display generated prompt', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={mockResult}
        error={null}
      />
    );
    
    expect(screen.getByText('生成的 Prompt')).toBeInTheDocument();
    expect(screen.getByText(mockResult.prompt)).toBeInTheDocument();
  });

  test('should display metadata', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={mockResult}
        error={null}
      />
    );
    
    expect(screen.getByText(/字数：50/)).toBeInTheDocument();
    expect(screen.getByText(/字符数：200/)).toBeInTheDocument();
    expect(screen.getByText(/90%/)).toBeInTheDocument();
  });

  test('should show action buttons with result', () => {
    render(
      <AutoModePanel
        userInput={mockUserInput}
        onGenerate={mockOnGenerate}
        loading={false}
        result={mockResult}
        error={null}
      />
    );
    
    expect(screen.getByText('重新生成')).toBeInTheDocument();
    expect(screen.getByText('使用此 Prompt')).toBeInTheDocument();
  });
});

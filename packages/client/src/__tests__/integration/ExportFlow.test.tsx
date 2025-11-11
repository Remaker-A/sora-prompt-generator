/**
 * Export Flow Integration Tests
 */

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { ExportActions } from '../../components/prompt/ExportActions';
import type { ExportMetadata } from '../../types/prompt';

// Mock clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(() => Promise.resolve())
  }
});

// Mock file download
global.URL.createObjectURL = jest.fn(() => 'blob:mock-url');
global.URL.revokeObjectURL = jest.fn();

describe('Export Flow Integration', () => {
  const mockPrompt = 'A beautiful sunset over the ocean';
  const mockMetadata: ExportMetadata = {
    mode: 'layered_guided',
    timestamp: Date.now(),
    userInput: 'sunset scene',
    wordCount: 7,
    characterCount: 38
  };
  const mockAnswers = {
    'scene.type': 'outdoor',
    'lighting.time': 'sunset'
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should render all export options', () => {
    render(
      <ExportActions
        prompt={mockPrompt}
        metadata={mockMetadata}
        answers={mockAnswers}
      />
    );

    expect(screen.getByText('复制')).toBeInTheDocument();
    expect(screen.getByText('下载 TXT')).toBeInTheDocument();
    expect(screen.getByText('下载 JSON')).toBeInTheDocument();
  });

  test('should copy prompt to clipboard', async () => {
    const user = userEvent.setup();
    
    render(
      <ExportActions
        prompt={mockPrompt}
        metadata={mockMetadata}
        answers={mockAnswers}
      />
    );

    const copyButton = screen.getByText('复制');
    await user.click(copyButton);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(mockPrompt);
    });
  });

  test('should download as TXT file', async () => {
    const user = userEvent.setup();
    const createElementSpy = jest.spyOn(document, 'createElement');
    
    render(
      <ExportActions
        prompt={mockPrompt}
        metadata={mockMetadata}
        answers={mockAnswers}
      />
    );

    const txtButton = screen.getByText('下载 TXT');
    await user.click(txtButton);

    await waitFor(() => {
      expect(createElementSpy).toHaveBeenCalledWith('a');
    });
  });

  test('should download as JSON file', async () => {
    const user = userEvent.setup();
    const createElementSpy = jest.spyOn(document, 'createElement');
    
    render(
      <ExportActions
        prompt={mockPrompt}
        metadata={mockMetadata}
        answers={mockAnswers}
      />
    );

    const jsonButton = screen.getByText('下载 JSON');
    await user.click(jsonButton);

    await waitFor(() => {
      expect(createElementSpy).toHaveBeenCalledWith('a');
    });
  });

  test('should show success message after copy', async () => {
    const user = userEvent.setup();
    
    render(
      <ExportActions
        prompt={mockPrompt}
        metadata={mockMetadata}
        answers={mockAnswers}
      />
    );

    const copyButton = screen.getByText('复制');
    await user.click(copyButton);

    await waitFor(() => {
      expect(screen.getByText(/复制成功/)).toBeInTheDocument();
    });
  });
});

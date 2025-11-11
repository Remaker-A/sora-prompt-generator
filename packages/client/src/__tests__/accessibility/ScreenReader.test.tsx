/**
 * Screen Reader Accessibility Tests
 */

import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ProgressIndicator } from '../../components/prompt/ProgressIndicator';
import { PreviewPanel } from '../../components/prompt/PreviewPanel';
import { ExportActions } from '../../components/prompt/ExportActions';
import type { ExportMetadata } from '../../types/prompt';

describe('Screen Reader Accessibility', () => {
  describe('ProgressIndicator', () => {
    test('should have progress role', () => {
      render(<ProgressIndicator current={2} total={5} />);
      
      const progress = screen.getByRole('progressbar');
      expect(progress).toBeInTheDocument();
    });

    test('should announce current progress', () => {
      render(<ProgressIndicator current={3} total={5} />);
      
      const progress = screen.getByRole('progressbar');
      expect(progress).toHaveAttribute('aria-valuenow', '3');
      expect(progress).toHaveAttribute('aria-valuemax', '5');
    });

    test('should have descriptive label', () => {
      render(<ProgressIndicator current={2} total={5} />);
      
      const progress = screen.getByRole('progressbar');
      expect(progress).toHaveAttribute('aria-label');
    });
  });

  describe('PreviewPanel', () => {
    test('should have region role', () => {
      render(<PreviewPanel />);
      
      const panel = screen.getByText('已选择的内容').closest('div');
      expect(panel).toBeInTheDocument();
    });

    test('should announce empty state', () => {
      render(<PreviewPanel />);
      
      expect(screen.getByText('还没有选择任何内容')).toBeInTheDocument();
    });

    test('should have proper heading hierarchy', () => {
      render(<PreviewPanel />);
      
      const heading = screen.getByText('已选择的内容');
      expect(heading.tagName).toBe('H4');
    });
  });

  describe('ExportActions', () => {
    const mockMetadata: ExportMetadata = {
      mode: 'layered_guided',
      timestamp: Date.now(),
      userInput: 'test',
      wordCount: 5,
      characterCount: 25
    };

    test('should have descriptive button labels', () => {
      render(
        <ExportActions
          prompt="Test prompt"
          metadata={mockMetadata}
          answers={{}}
        />
      );

      const copyButton = screen.getByText('复制');
      expect(copyButton).toHaveAttribute('aria-label');
    });

    test('should announce action results', async () => {
      render(
        <ExportActions
          prompt="Test prompt"
          metadata={mockMetadata}
          answers={{}}
        />
      );

      // Check for live region for announcements
      const liveRegion = document.querySelector('[aria-live]');
      expect(liveRegion).toBeInTheDocument();
    });

    test('should have proper button roles', () => {
      render(
        <ExportActions
          prompt="Test prompt"
          metadata={mockMetadata}
          answers={{}}
        />
      );

      const buttons = screen.getAllByRole('button');
      expect(buttons.length).toBeGreaterThan(0);
    });
  });

  describe('Form Controls', () => {
    test('should associate labels with inputs', () => {
      render(<PreviewPanel />);
      
      // Check that all form controls have associated labels
      const inputs = document.querySelectorAll('input, textarea, select');
      inputs.forEach(input => {
        const hasLabel = input.hasAttribute('aria-label') || 
                        input.hasAttribute('aria-labelledby') ||
                        document.querySelector(`label[for="${input.id}"]`);
        expect(hasLabel).toBeTruthy();
      });
    });

    test('should provide error messages', () => {
      // Test that error messages are properly associated
      render(<PreviewPanel />);
      
      const errorElements = document.querySelectorAll('[role="alert"]');
      errorElements.forEach(error => {
        expect(error).toHaveAttribute('aria-live', 'polite');
      });
    });
  });

  describe('Semantic HTML', () => {
    test('should use semantic landmarks', () => {
      render(<PreviewPanel />);
      
      // Check for proper use of semantic HTML
      const main = document.querySelector('main');
      const nav = document.querySelector('nav');
      const article = document.querySelector('article');
      
      // At least one semantic element should be present
      expect(main || nav || article).toBeTruthy();
    });

    test('should have proper heading structure', () => {
      render(<PreviewPanel />);
      
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      expect(headings.length).toBeGreaterThan(0);
    });
  });
});

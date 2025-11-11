/**
 * Export Service Tests
 */

import { exportService } from '../exportService';
import type { ExportMetadata } from '../../types/prompt';

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn(() => Promise.resolve())
  }
});

// Mock document methods
document.createElement = jest.fn((tag) => {
  const element = {
    tagName: tag.toUpperCase(),
    style: {},
    click: jest.fn(),
    remove: jest.fn()
  } as any;
  return element;
});

document.body.appendChild = jest.fn();
document.body.removeChild = jest.fn();

describe('ExportService', () => {
  const mockMetadata: ExportMetadata = {
    mode: 'layered_guided',
    timestamp: Date.now(),
    userInput: 'Test input',
    wordCount: 50,
    characterCount: 200
  };

  describe('Clipboard Operations', () => {
    test('should copy text to clipboard', async () => {
      const text = 'Test prompt';
      const result = await exportService.copyToClipboard(text);
      
      expect(result).toBe(true);
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(text);
    });

    test('should handle clipboard errors', async () => {
      (navigator.clipboard.writeText as jest.Mock).mockRejectedValueOnce(new Error('Failed'));
      
      const result = await exportService.copyToClipboard('test');
      expect(result).toBe(false);
    });
  });

  describe('File Download', () => {
    test('should download as text file', () => {
      const content = 'Test content';
      const filename = 'test.txt';
      
      exportService.downloadAsText(content, filename);
      
      expect(document.createElement).toHaveBeenCalledWith('a');
    });

    test('should download as JSON file', () => {
      const data = { test: 'value' };
      const filename = 'test.json';
      
      exportService.downloadAsJSON(data, filename);
      
      expect(document.createElement).toHaveBeenCalledWith('a');
    });
  });

  describe('Format Helpers', () => {
    test('should format prompt for export', () => {
      const prompt = 'Test prompt';
      const formatted = exportService.formatPromptForExport(prompt, mockMetadata);
      
      expect(formatted).toContain('SORA PROMPT GENERATOR');
      expect(formatted).toContain('Test prompt');
      expect(formatted).toContain('Test input');
      expect(formatted).toContain('Word Count: 50');
    });

    test('should create export data object', () => {
      const prompt = 'Test prompt';
      const data = exportService.createExportData(prompt, mockMetadata);
      
      expect(data).toHaveProperty('version');
      expect(data).toHaveProperty('exportedAt');
      expect(data).toHaveProperty('metadata');
      expect(data).toHaveProperty('prompt');
      expect(data.prompt).toBe(prompt);
    });

    test('should generate filename with timestamp', () => {
      const filename = exportService.generateFilename('prompt', 'txt');
      
      expect(filename).toMatch(/^prompt_\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}\.txt$/);
    });

    test('should count words correctly', () => {
      const text = 'This is a test sentence';
      const count = exportService.countWords(text);
      
      expect(count).toBe(5);
    });

    test('should count characters correctly', () => {
      const text = 'Hello World';
      const count = exportService.countCharacters(text);
      
      expect(count).toBe(10); // Excluding space
    });
  });
});

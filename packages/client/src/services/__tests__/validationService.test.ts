/**
 * Validation Service Tests
 */

import { validationService } from '../validationService';

describe('ValidationService', () => {
  describe('Input Validation', () => {
    test('should validate empty input', () => {
      const result = validationService.validateInput('');
      
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('输入不能为空');
    });

    test('should validate input too short', () => {
      const result = validationService.validateInput('a');
      
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    test('should validate input too long', () => {
      const longText = 'a'.repeat(1001);
      const result = validationService.validateInput(longText);
      
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    test('should validate correct input', () => {
      const result = validationService.validateInput('This is a valid input');
      
      expect(result.valid).toBe(true);
      expect(result.errors.length).toBe(0);
    });

    test('should warn about short input', () => {
      const result = validationService.validateInput('Short');
      
      expect(result.valid).toBe(true);
      expect(result.warnings.length).toBeGreaterThan(0);
    });

    test('should warn about long input', () => {
      const longText = 'a'.repeat(850);
      const result = validationService.validateInput(longText);
      
      expect(result.valid).toBe(true);
      expect(result.warnings.length).toBeGreaterThan(0);
    });

    test('should detect suspicious content', () => {
      const result = validationService.validateInput('<script>alert("xss")</script>');
      
      expect(result.warnings.length).toBeGreaterThan(0);
    });
  });

  describe('Input Sanitization', () => {
    test('should remove HTML tags', () => {
      const input = '<div>Hello</div>';
      const sanitized = validationService.sanitizeInput(input);
      
      expect(sanitized).toBe('Hello');
    });

    test('should escape special characters', () => {
      const input = '<script>alert("test")</script>';
      const sanitized = validationService.sanitizeInput(input);
      
      expect(sanitized).not.toContain('<');
      expect(sanitized).not.toContain('>');
    });

    test('should trim whitespace', () => {
      const input = '  Hello World  ';
      const sanitized = validationService.sanitizeInput(input);
      
      expect(sanitized).toBe('Hello World');
    });

    test('should handle empty input', () => {
      const sanitized = validationService.sanitizeInput('');
      
      expect(sanitized).toBe('');
    });
  });

  describe('Examples', () => {
    test('should return examples', () => {
      const examples = validationService.getExamples();
      
      expect(Array.isArray(examples)).toBe(true);
      expect(examples.length).toBeGreaterThan(0);
    });

    test('should return at least 3 examples', () => {
      const examples = validationService.getExamples();
      
      expect(examples.length).toBeGreaterThanOrEqual(3);
    });
  });

  describe('Helper Methods', () => {
    test('should check valid length', () => {
      expect(validationService.isValidLength('Valid input')).toBe(true);
      expect(validationService.isValidLength('a')).toBe(false);
      expect(validationService.isValidLength('a'.repeat(1001))).toBe(false);
    });

    test('should get remaining characters', () => {
      const remaining = validationService.getRemainingCharacters('Hello');
      
      expect(remaining).toBe(995); // 1000 - 5
    });

    test('should get character count info', () => {
      const info = validationService.getCharacterCountInfo('Hello World');
      
      expect(info.current).toBe(11);
      expect(info.max).toBe(1000);
      expect(info.remaining).toBe(989);
      expect(info.percentage).toBeCloseTo(1.1, 1);
    });

    test('should validate and sanitize together', () => {
      const input = '<div>Hello</div>';
      const result = validationService.validateAndSanitize(input);
      
      expect(result.sanitized).toBe('Hello');
      expect(result.validation.valid).toBe(true);
    });
  });
});

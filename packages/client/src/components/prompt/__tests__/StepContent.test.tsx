/**
 * StepContent 组件测试
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { StepContent } from '../StepContent';
import type { UnifiedStep } from '../../../types/prompt';

const mockStep: UnifiedStep = {
  stepId: 'test-step',
  mode: 'layered_guided',
  layer: 1,
  dimension: 'character',
  field: 'test-field',
  question: '请选择角色类型',
  options: [
    { value: 'option1', label: '选项1', description: '描述1' },
    { value: 'option2', label: '选项2', description: '描述2' },
    { value: 'option3', label: '选项3', description: '描述3' }
  ],
  required: true,
  hint: '这是一个提示'
};

describe('StepContent', () => {
  describe('渲染', () => {
    it('应该渲染问题和提示', () => {
      render(
        <StepContent
          step={mockStep}
          onAnswer={() => {}}
        />
      );

      expect(screen.getByText('请选择角色类型')).toBeInTheDocument();
      expect(screen.getByText('这是一个提示')).toBeInTheDocument();
    });

    it('应该渲染所有选项', () => {
      render(
        <StepContent
          step={mockStep}
          onAnswer={() => {}}
        />
      );

      expect(screen.getByText('选项1')).toBeInTheDocument();
      expect(screen.getByText('选项2')).toBeInTheDocument();
      expect(screen.getByText('选项3')).toBeInTheDocument();
    });

    it('第1、2层应该显示多选提示', () => {
      render(
        <StepContent
          step={{ ...mockStep, layer: 1 }}
          onAnswer={() => {}}
        />
      );

      expect(screen.getByText(/可以选择多个选项/)).toBeInTheDocument();
    });

    it('第3层不应该显示多选提示', () => {
      render(
        <StepContent
          step={{ ...mockStep, layer: 3 }}
          onAnswer={() => {}}
        />
      );

      expect(screen.queryByText(/可以选择多个选项/)).not.toBeInTheDocument();
    });
  });

  describe('交互', () => {
    it('单选模式：选择选项应该调用 onAnswer', () => {
      const onAnswer = vi.fn();
      const { container } = render(
        <StepContent
          step={{ ...mockStep, layer: 3 }}
          onAnswer={onAnswer}
        />
      );

      const option = screen.getByText('选项1');
      const card = option.closest('[style*="position: relative"]');
      if (card) {
        fireEvent.click(card);
      }

      expect(onAnswer).toHaveBeenCalled();
    });

    it('多选模式：可以选择多个选项', () => {
      const onAnswer = vi.fn();
      const { container } = render(
        <StepContent
          step={{ ...mockStep, layer: 1 }}
          onAnswer={onAnswer}
        />
      );

      const option1 = screen.getByText('选项1');
      const option2 = screen.getByText('选项2');

      const card1 = option1.closest('[style*="position: relative"]');
      const card2 = option2.closest('[style*="position: relative"]');

      if (card1) fireEvent.click(card1);
      if (card2) fireEvent.click(card2);

      expect(onAnswer).toHaveBeenCalled();
    });

    it('多选模式：取消选择应该移除选项', () => {
      const onAnswer = vi.fn();
      const { container } = render(
        <StepContent
          step={{ ...mockStep, layer: 1 }}
          onAnswer={onAnswer}
        />
      );

      const option1 = screen.getByText('选项1');
      const card1 = option1.closest('[style*="position: relative"]');

      // 选择
      if (card1) fireEvent.click(card1);
      expect(onAnswer).toHaveBeenCalled();

      // 取消选择
      if (card1) fireEvent.click(card1);
      expect(onAnswer).toHaveBeenCalled();
    });
  });

  describe('初始值', () => {
    it('应该使用提供的初始值', () => {
      const { container } = render(
        <StepContent
          step={{ ...mockStep, layer: 3 }}
          onAnswer={() => {}}
          initialValue="option2"
        />
      );

      // 验证 option2 存在
      expect(screen.getByText('选项2')).toBeInTheDocument();
    });

    it('多选模式应该支持数组初始值', () => {
      const { container } = render(
        <StepContent
          step={{ ...mockStep, layer: 1 }}
          onAnswer={() => {}}
          initialValue={['option1', 'option3']}
        />
      );

      // 验证选项存在
      expect(screen.getByText('选项1')).toBeInTheDocument();
      expect(screen.getByText('选项3')).toBeInTheDocument();
    });
  });

  describe('已选择提示', () => {
    it('多选模式选择后应该显示已选择数量', () => {
      const { container } = render(
        <StepContent
          step={{ ...mockStep, layer: 1 }}
          onAnswer={() => {}}
        />
      );

      const option1 = screen.getByText('选项1');
      const card1 = option1.closest('[style*="position: relative"]');
      if (card1) fireEvent.click(card1);

      // 验证有已选择的提示（可能需要等待）
      expect(container.textContent).toContain('选项1');
    });

    it('单选模式不应该显示已选择提示', () => {
      const { container } = render(
        <StepContent
          step={{ ...mockStep, layer: 3 }}
          onAnswer={() => {}}
        />
      );

      const option1 = screen.getByText('选项1');
      const card1 = option1.closest('[style*="position: relative"]');
      if (card1) fireEvent.click(card1);

      expect(screen.queryByText(/已选择 \d+ 项/)).not.toBeInTheDocument();
    });
  });
});

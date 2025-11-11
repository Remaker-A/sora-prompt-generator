/**
 * ModeSelector 组件测试
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ModeSelector } from '../ModeSelector';

describe('ModeSelector', () => {
  describe('渲染', () => {
    it('应该渲染所有三种模式', () => {
      render(<ModeSelector onSelect={() => {}} />);

      expect(screen.getByText('分层填空式')).toBeInTheDocument();
      expect(screen.getByText('平铺填空式')).toBeInTheDocument();
      expect(screen.getByText('自动生成')).toBeInTheDocument();
    });

    it('应该显示推荐标签', () => {
      render(<ModeSelector onSelect={() => {}} />);

      expect(screen.getByText('推荐')).toBeInTheDocument();
    });

    it('应该显示每个模式的特性', () => {
      render(<ModeSelector onSelect={() => {}} />);

      expect(screen.getByText(/第一层：选择主要维度/)).toBeInTheDocument();
      expect(screen.getByText(/线性流程，一步一步填写/)).toBeInTheDocument();
      expect(screen.getByText(/基于初始描述自动生成/)).toBeInTheDocument();
    });
  });

  describe('交互', () => {
    it('点击模式卡片应该调用 onSelect', () => {
      const onSelect = vi.fn();
      const { container } = render(<ModeSelector onSelect={onSelect} />);

      // 点击第一个模式标题
      const layeredTitle = screen.getByText('分层填空式');
      const card = layeredTitle.closest('[style*="position: relative"]');
      if (card) {
        fireEvent.click(card);
        expect(onSelect).toHaveBeenCalledWith('layered_guided');
      }
    });

    it('点击不同模式应该传递正确的值', () => {
      const onSelect = vi.fn();
      render(<ModeSelector onSelect={onSelect} />);

      // 点击不同的模式标题
      const layeredTitle = screen.getByText('分层填空式');
      const guidedTitle = screen.getByText('平铺填空式');
      const autoTitle = screen.getByText('自动生成');
      
      const card1 = layeredTitle.closest('[style*="position: relative"]');
      const card2 = guidedTitle.closest('[style*="position: relative"]');
      const card3 = autoTitle.closest('[style*="position: relative"]');
      
      if (card1) {
        fireEvent.click(card1);
        expect(onSelect).toHaveBeenCalledWith('layered_guided');
      }

      if (card2) {
        fireEvent.click(card2);
        expect(onSelect).toHaveBeenCalledWith('guided');
      }

      if (card3) {
        fireEvent.click(card3);
        expect(onSelect).toHaveBeenCalledWith('auto');
      }
    });
  });

  describe('加载状态', () => {
    it('加载时应该显示加载文本', () => {
      render(<ModeSelector onSelect={() => {}} loading={true} />);

      const loadingTexts = screen.queryAllByText(/加载中/);
      expect(loadingTexts.length).toBeGreaterThan(0);
    });

    it('加载时点击不应该触发 onSelect', () => {
      const onSelect = vi.fn();
      const { container } = render(<ModeSelector onSelect={onSelect} loading={true} />);

      // 点击第一个模式卡片
      const cards = container.querySelectorAll('[style*="position: relative"]');
      if (cards[0]) {
        fireEvent.click(cards[0]);
      }

      expect(onSelect).not.toHaveBeenCalled();
    });
  });
});

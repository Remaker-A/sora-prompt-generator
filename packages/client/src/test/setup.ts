/**
 * 测试环境设置
 */

import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

// 每个测试后清理
afterEach(() => {
  cleanup();
});

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: new Proxy(
    {},
    {
      get: (_, prop) => {
        return ({ children, ...props }: any) => {
          // 移除动画相关的 props
          const { 
            initial, 
            animate, 
            exit, 
            transition, 
            whileHover, 
            whileTap,
            ...rest 
          } = props;
          
          // 返回一个普通的 div
          return typeof children === 'function' 
            ? children() 
            : children;
        };
      },
    }
  ),
  AnimatePresence: ({ children }: any) => children,
}));

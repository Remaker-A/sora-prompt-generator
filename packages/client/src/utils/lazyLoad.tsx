/**
 * 懒加载工具
 * 提供组件懒加载和预加载功能
 */

import { lazy, ComponentType, LazyExoticComponent } from 'react';

/**
 * 懒加载组件
 * @param importFunc 动态导入函数
 * @returns 懒加载的组件
 */
export function lazyLoad<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>
): LazyExoticComponent<T> {
  return lazy(importFunc);
}

/**
 * 预加载组件
 * @param importFunc 动态导入函数
 */
export function preloadComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>
): void {
  importFunc();
}

/**
 * 带重试的懒加载
 * @param importFunc 动态导入函数
 * @param retries 重试次数
 * @returns 懒加载的组件
 */
export function lazyLoadWithRetry<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  retries = 3
): LazyExoticComponent<T> {
  return lazy(() => {
    return new Promise<{ default: T }>((resolve, reject) => {
      const attemptLoad = (retriesLeft: number) => {
        importFunc()
          .then(resolve)
          .catch((error) => {
            if (retriesLeft === 0) {
              reject(error);
              return;
            }
            
            // 延迟后重试
            setTimeout(() => {
              console.log(`Retrying... (${retriesLeft} attempts left)`);
              attemptLoad(retriesLeft - 1);
            }, 1000);
          });
      };
      
      attemptLoad(retries);
    });
  });
}

/**
 * 懒加载配置
 */
export const lazyComponents = {
  // 页面组件
  EnhancedPromptBuilderPage: lazyLoadWithRetry(
    () => import('../pages/EnhancedPromptBuilderPage')
  ),
  
  // 大型组件
  LayeredBuilder: lazyLoadWithRetry(
    () => import('../components/prompt/LayeredBuilder')
  ),
  
  HistoryDrawer: lazyLoadWithRetry(
    () => import('../components/prompt/HistoryDrawer')
  ),
  
  AutoModePanel: lazyLoadWithRetry(
    () => import('../components/prompt/AutoModePanel')
  ),
};

/**
 * 预加载关键组件
 */
export function preloadCriticalComponents(): void {
  // 预加载可能很快需要的组件
  preloadComponent(() => import('../components/prompt/LayeredBuilder'));
  preloadComponent(() => import('../components/prompt/HistoryDrawer'));
}

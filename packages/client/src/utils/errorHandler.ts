/**
 * Error Handler Utilities
 * Centralized error handling and user-friendly messages
 */

import { message } from 'antd';
import { ErrorType, AppError } from '../types/prompt';

/**
 * Create an AppError from any error
 */
export const createAppError = (
  error: any,
  type: ErrorType = ErrorType.UNKNOWN
): AppError => {
  if (error instanceof Error) {
    return {
      type,
      message: error.message,
      details: error,
      recoverable: type !== ErrorType.UNKNOWN
    };
  }

  return {
    type,
    message: String(error),
    details: error,
    recoverable: false
  };
};

/**
 * Get user-friendly error message
 */
export const getUserMessage = (error: AppError): string => {
  switch (error.type) {
    case ErrorType.VALIDATION:
      return error.message;
      
    case ErrorType.NETWORK:
      return '网络连接失败，请检查您的网络连接后重试';
      
    case ErrorType.API:
      if (error.details?.response?.status === 429) {
        return '请求过于频繁，请稍后再试';
      }
      if (error.details?.response?.status >= 500) {
        return '服务器错误，请稍后再试';
      }
      return error.message || 'API 请求失败，请重试';
      
    case ErrorType.STORAGE:
      return '存储操作失败，您的数据可能未保存';
      
    default:
      return '发生了未知错误，请刷新页面重试';
  }
};

/**
 * Handle error with user feedback
 */
export const handleError = (
  error: any,
  options: {
    showMessage?: boolean;
    logToConsole?: boolean;
    onRetry?: () => void;
  } = {}
): AppError => {
  const {
    showMessage: shouldShowMessage = true,
    logToConsole = true,
    onRetry
  } = options;

  // Determine error type
  let errorType = ErrorType.UNKNOWN;
  
  if (error?.code === 'ECONNABORTED' || error?.message?.includes('timeout')) {
    errorType = ErrorType.NETWORK;
  } else if (error?.response) {
    errorType = ErrorType.API;
  } else if (error?.message?.includes('storage')) {
    errorType = ErrorType.STORAGE;
  }

  const appError = createAppError(error, errorType);

  // Log to console
  if (logToConsole) {
    console.error('[ErrorHandler]', {
      type: appError.type,
      message: appError.message,
      details: appError.details
    });
  }

  // Show user message
  if (shouldShowMessage) {
    const userMessage = getUserMessage(appError);
    
    if (appError.recoverable && onRetry) {
      message.error({
        content: userMessage,
        duration: 5,
        onClick: onRetry
      });
    } else {
      message.error(userMessage);
    }
  }

  return appError;
};

/**
 * Handle validation error
 */
export const handleValidationError = (
  errors: string[],
  showMessage = true
): AppError => {
  const appError: AppError = {
    type: ErrorType.VALIDATION,
    message: errors.join('；'),
    recoverable: true
  };

  if (showMessage && errors.length > 0) {
    message.warning(appError.message);
  }

  return appError;
};

/**
 * Handle network error
 */
export const handleNetworkError = (
  error: any,
  onRetry?: () => void
): AppError => {
  return handleError(error, {
    showMessage: true,
    logToConsole: true,
    onRetry
  });
};

/**
 * Handle API error
 */
export const handleAPIError = (
  error: any,
  customMessage?: string
): AppError => {
  const appError = createAppError(error, ErrorType.API);
  
  if (customMessage) {
    appError.message = customMessage;
  }

  const userMessage = getUserMessage(appError);
  message.error(userMessage);

  console.error('[API Error]', {
    status: error?.response?.status,
    data: error?.response?.data,
    message: error?.message
  });

  return appError;
};

/**
 * Retry wrapper with exponential backoff
 */
export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  options: {
    maxRetries?: number;
    initialDelay?: number;
    maxDelay?: number;
    onRetry?: (attempt: number) => void;
  } = {}
): Promise<T> => {
  const {
    maxRetries = 3,
    initialDelay = 1000,
    maxDelay = 10000,
    onRetry
  } = options;

  let lastError: any;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (attempt < maxRetries) {
        const delay = Math.min(
          initialDelay * Math.pow(2, attempt),
          maxDelay
        );

        console.log(`[Retry] Attempt ${attempt + 1}/${maxRetries} failed, retrying in ${delay}ms...`);

        if (onRetry) {
          onRetry(attempt + 1);
        }

        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
};

export default {
  createAppError,
  getUserMessage,
  handleError,
  handleValidationError,
  handleNetworkError,
  handleAPIError,
  retryWithBackoff
};

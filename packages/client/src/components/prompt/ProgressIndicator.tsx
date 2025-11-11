/**
 * 进度指示器组件
 * 显示当前进度和层级信息
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { InputMode } from '../../types/prompt';

interface ProgressIndicatorProps {
  currentLayer?: number;
  percentage: number;
  totalLayers?: number;
  mode?: InputMode;
  currentStep?: number;
  totalSteps?: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentLayer = 1,
  percentage,
  totalLayers = 3,
  mode = 'layered_guided',
  currentStep = 0,
  totalSteps = 0
}) => {
  const isLayeredMode = mode === 'layered_guided';

  return (
    <div className="progress-indicator">
      {/* 分层模式：显示层级圆点 */}
      {isLayeredMode && (
        <div className="layer-dots">
          {Array.from({ length: totalLayers }).map((_, index) => {
            const layerNum = index + 1;
            const isActive = layerNum <= currentLayer;
            const isCurrent = layerNum === currentLayer;

            return (
              <motion.div
                key={layerNum}
                className={`dot ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {layerNum}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 进度条 */}
      <div className="progress-bar-container">
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* 进度文本 */}
      <div className="progress-text">
        {isLayeredMode ? (
          <span>第 {currentLayer} 层 / 共 {totalLayers} 层 - {percentage}% 完成</span>
        ) : (
          <span>步骤 {currentStep}/{totalSteps} - {percentage}% 完成</span>
        )}
      </div>

      <style>{`
        .progress-indicator {
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .layer-dots {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin-bottom: 20px;
        }

        .dot {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #e0e0e0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: #999;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .dot.current {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .progress-bar-container {
          margin-bottom: 12px;
        }

        .progress-bar {
          height: 8px;
          background: #f0f0f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        }

        .progress-text {
          text-align: center;
          color: #666;
          font-size: 14px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default ProgressIndicator;

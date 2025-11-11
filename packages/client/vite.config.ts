import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  
  build: {
    // 生产构建优化
    target: 'es2015',
    minify: 'esbuild',
    
    // 排除测试文件
    exclude: [
      '**/__tests__/**',
      '**/*.test.ts',
      '**/*.test.tsx',
      '**/test/**',
    ],
    
    // 代码分割
    rollupOptions: {
      output: {
        manualChunks: {
          // React 核心
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          
          // UI 库
          'ui-vendor': ['antd', 'framer-motion'],
          
          // 状态管理
          'store-vendor': ['zustand'],
          
          // 工具库
          'utils-vendor': ['lodash-es', 'dayjs'],
        },
        
        // 文件命名
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    
    // 包大小警告限制
    chunkSizeWarningLimit: 1000,
    
    // 启用 CSS 代码分割
    cssCodeSplit: true,
    
    // Source map（生产环境可选）
    sourcemap: false,
  },
  
  // 依赖优化
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'antd',
      'zustand',
      'framer-motion',
    ],
    exclude: ['@testing-library/react'],
  },
  
  // 服务器配置
  server: {
    port: 3000,
    open: true,
    cors: true,
    
    // 代理配置（如果需要）
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  
  // 预览服务器配置
  preview: {
    port: 4173,
    open: true,
  },
});

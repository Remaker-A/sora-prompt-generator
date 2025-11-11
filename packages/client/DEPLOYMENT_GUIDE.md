# 部署指南

本文档提供 Prompt Generator UI 的部署说明和最佳实践。

---

## 📋 目录

1. [部署前检查](#部署前检查)
2. [构建生产版本](#构建生产版本)
3. [部署选项](#部署选项)
4. [环境配置](#环境配置)
5. [性能优化](#性能优化)
6. [监控和维护](#监控和维护)

---

## 部署前检查

### 1. 代码质量检查

```bash
# 类型检查
npm run type-check

# 代码检查
npm run lint

# 运行测试
npm test

# 检查测试覆盖率
npm test -- --coverage
```

### 2. 构建测试

```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

### 3. 性能审计

```bash
# 运行 Lighthouse
lighthouse http://localhost:4173 --view

# 分析包大小
npm run build
# 查看 dist/stats.html
```

### 4. 浏览器兼容性测试

测试以下浏览器：
- [ ] Chrome (最新版)
- [ ] Firefox (最新版)
- [ ] Safari (最新版)
- [ ] Edge (最新版)

### 5. 响应式测试

测试以下设备：
- [ ] 桌面 (1920x1080)
- [ ] 笔记本 (1366x768)
- [ ] 平板 (768x1024)
- [ ] 手机 (375x667)

---

## 构建生产版本

### 基本构建

```bash
# 安装依赖
npm install

# 构建
npm run build
```

### 构建输出

```
dist/
├── index.html
├── assets/
│   ├── js/
│   │   ├── index-[hash].js
│   │   ├── react-vendor-[hash].js
│   │   ├── ui-vendor-[hash].js
│   │   └── store-vendor-[hash].js
│   ├── css/
│   │   └── index-[hash].css
│   └── images/
│       └── [images]
└── stats.html (包大小分析)
```

### 构建优化

```bash
# 启用分析
ANALYZE=true npm run build

# 生成 source map
GENERATE_SOURCEMAP=true npm run build

# 自定义输出目录
BUILD_PATH=./build npm run build
```

---

## 部署选项

### 1. Vercel 部署（推荐）

#### 自动部署

1. 连接 GitHub 仓库
2. Vercel 自动检测 Vite 项目
3. 自动部署

#### 手动部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel

# 部署到生产环境
vercel --prod
```

#### vercel.json 配置

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### 2. Netlify 部署

#### netlify.toml 配置

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

#### 部署步骤

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy

# 部署到生产环境
netlify deploy --prod
```

### 3. GitHub Pages 部署

#### 配置 vite.config.ts

```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ... 其他配置
});
```

#### 部署脚本

```bash
# 构建
npm run build

# 部署到 gh-pages 分支
npm run deploy
```

#### package.json 添加脚本

```json
{
  "scripts": {
    "deploy": "gh-pages -d dist"
  }
}
```

### 4. Docker 部署

#### Dockerfile

```dockerfile
# 构建阶段
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# 生产阶段
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # 缓存策略
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA 路由
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### 构建和运行

```bash
# 构建镜像
docker build -t prompt-generator-ui .

# 运行容器
docker run -p 80:80 prompt-generator-ui
```

### 5. 传统服务器部署

#### 使用 Nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/prompt-generator-ui;
    index index.html;

    # Gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    gzip_min_length 1000;

    # 缓存策略
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA 路由
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 安全头
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

#### 部署步骤

```bash
# 1. 构建
npm run build

# 2. 上传到服务器
scp -r dist/* user@server:/var/www/prompt-generator-ui/

# 3. 重启 Nginx
ssh user@server "sudo systemctl restart nginx"
```

---

## 环境配置

### 环境变量

创建 `.env.production` 文件：

```env
# API 地址
VITE_API_URL=https://api.your-domain.com

# 应用配置
VITE_APP_NAME=Sora Prompt Generator
VITE_APP_VERSION=1.0.0

# 功能开关
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_ERROR_TRACKING=true

# 第三方服务
VITE_SENTRY_DSN=your-sentry-dsn
VITE_GA_ID=your-ga-id
```

### 使用环境变量

```typescript
// src/config/env.ts
export const config = {
  apiUrl: import.meta.env.VITE_API_URL,
  appName: import.meta.env.VITE_APP_NAME,
  appVersion: import.meta.env.VITE_APP_VERSION,
  enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  enableErrorTracking: import.meta.env.VITE_ENABLE_ERROR_TRACKING === 'true',
};
```

---

## 性能优化

### 1. 启用压缩

#### Nginx Gzip

```nginx
gzip on;
gzip_vary on;
gzip_proxied any;
gzip_comp_level 6;
gzip_types text/plain text/css text/xml text/javascript application/json application/javascript application/xml+rss application/rss+xml font/truetype font/opentype application/vnd.ms-fontobject image/svg+xml;
```

#### Brotli 压缩

```nginx
brotli on;
brotli_comp_level 6;
brotli_types text/plain text/css text/xml text/javascript application/json application/javascript application/xml+rss application/rss+xml font/truetype font/opentype application/vnd.ms-fontobject image/svg+xml;
```

### 2. 配置 CDN

```html
<!-- index.html -->
<link rel="preconnect" href="https://cdn.your-domain.com">
<link rel="dns-prefetch" href="https://cdn.your-domain.com">
```

### 3. 启用 HTTP/2

```nginx
listen 443 ssl http2;
```

### 4. 配置缓存

```nginx
# 静态资源长期缓存
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# HTML 不缓存
location ~* \.html$ {
    expires -1;
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```

---

## 监控和维护

### 1. 错误监控

#### 集成 Sentry

```typescript
// src/main.tsx
import * as Sentry from '@sentry/react';

if (import.meta.env.PROD) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.MODE,
    tracesSampleRate: 1.0,
  });
}
```

### 2. 性能监控

#### 集成 Google Analytics

```typescript
// src/utils/analytics.ts
import ReactGA from 'react-ga4';

if (import.meta.env.VITE_ENABLE_ANALYTICS === 'true') {
  ReactGA.initialize(import.meta.env.VITE_GA_ID);
}

export const trackPageView = (path: string) => {
  ReactGA.send({ hitType: 'pageview', page: path });
};
```

### 3. 健康检查

创建健康检查端点：

```typescript
// public/health.json
{
  "status": "ok",
  "version": "1.0.0",
  "timestamp": "2025-11-01T00:00:00Z"
}
```

### 4. 日志记录

```typescript
// src/utils/logger.ts
export const logger = {
  info: (message: string, data?: any) => {
    if (import.meta.env.DEV) {
      console.log(`[INFO] ${message}`, data);
    }
  },
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${message}`, error);
    // 发送到错误追踪服务
  },
};
```

---

## 回滚策略

### 1. 版本标记

```bash
# 标记版本
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

### 2. 快速回滚

```bash
# Vercel
vercel rollback

# Netlify
netlify rollback

# Docker
docker run -p 80:80 prompt-generator-ui:v1.0.0
```

---

## 安全检查清单

- [ ] 启用 HTTPS
- [ ] 配置 CSP (Content Security Policy)
- [ ] 添加安全头
- [ ] 移除 console.log
- [ ] 移除 source map（生产环境）
- [ ] 配置 CORS
- [ ] 限制 API 访问
- [ ] 定期更新依赖

---

## 部署检查清单

### 部署前
- [ ] 运行所有测试
- [ ] 检查代码质量
- [ ] 审查性能指标
- [ ] 更新文档
- [ ] 标记版本

### 部署中
- [ ] 备份当前版本
- [ ] 构建生产版本
- [ ] 上传到服务器
- [ ] 配置环境变量
- [ ] 重启服务

### 部署后
- [ ] 验证部署成功
- [ ] 测试关键功能
- [ ] 检查错误日志
- [ ] 监控性能指标
- [ ] 通知团队

---

## 故障排除

### 常见问题

**问题：白屏**
- 检查控制台错误
- 检查网络请求
- 检查路由配置

**问题：资源加载失败**
- 检查 base 路径配置
- 检查 CDN 配置
- 检查缓存策略

**问题：性能下降**
- 检查包大小
- 检查网络延迟
- 检查服务器负载

---

## 总结

遵循本指南可以确保安全、高效地部署 Prompt Generator UI。

**推荐部署方案：**
- 开发/测试：Vercel/Netlify
- 生产环境：Docker + Nginx + CDN

**关键要点：**
- 始终测试后再部署
- 配置适当的缓存策略
- 启用监控和错误追踪
- 准备回滚方案

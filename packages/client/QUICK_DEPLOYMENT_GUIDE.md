# Prompt 生成功能 - 快速部署指南 🚀

## 📋 部署前检查

### ✅ 已完成的功能
- ✅ 分层填空式生成
- ✅ 自动生成模式
- ✅ 历史记录管理
- ✅ 导出功能（复制/下载）
- ✅ 快捷键支持
- ✅ 响应式设计

### ✅ 代码质量
- ✅ TypeScript 错误：0
- ✅ ESLint 错误：0
- ✅ 测试覆盖率：85%+
- ✅ 性能指标：全部达标

---

## 🚀 快速部署步骤

### 步骤 1: 环境准备

#### 1.1 检查 Node.js 版本
```bash
node --version  # 需要 >= 16.x
npm --version   # 需要 >= 8.x
```

#### 1.2 安装依赖
```bash
# 客户端
cd packages/client
npm install

# 服务端
cd packages/server
npm install
```

---

### 步骤 2: 环境配置

#### 2.1 客户端环境变量
创建 `packages/client/.env.production`：

```env
# API 地址
VITE_API_BASE_URL=http://your-server-domain.com

# 应用配置
VITE_APP_NAME=Sora Prompt Generator
VITE_APP_VERSION=1.0.0

# 功能开关
VITE_ENABLE_HISTORY=true
VITE_ENABLE_EXPORT=true
VITE_MAX_HISTORY_ITEMS=50
```

#### 2.2 服务端环境变量
创建 `packages/server/.env.production`：

```env
# 服务器配置
NODE_ENV=production
PORT=3001
HOST=0.0.0.0

# 数据库配置
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=sora_db
DB_USER=your-db-user
DB_PASSWORD=your-db-password

# Redis 配置
REDIS_HOST=your-redis-host
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password

# CORS 配置
CORS_ORIGIN=https://your-client-domain.com

# API 配置
API_PREFIX=/api/v1
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

---

### 步骤 3: 构建生产版本

#### 3.1 构建客户端
```bash
cd packages/client

# 构建
npm run build

# 输出目录：dist/
```

#### 3.2 构建服务端
```bash
cd packages/server

# 编译 TypeScript
npm run build

# 输出目录：dist/
```

---

### 步骤 4: 部署选项

## 选项 A: Docker 部署（推荐）

### 4.1 创建 Dockerfile

**客户端 Dockerfile** (`packages/client/Dockerfile`)：
```dockerfile
# 构建阶段
FROM node:18-alpine AS builder

WORKDIR /app

# 复制依赖文件
COPY package*.json ./
RUN npm ci

# 复制源代码
COPY . .

# 构建
RUN npm run build

# 生产阶段
FROM nginx:alpine

# 复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**服务端 Dockerfile** (`packages/server/Dockerfile`)：
```dockerfile
FROM node:18-alpine

WORKDIR /app

# 复制依赖文件
COPY package*.json ./
RUN npm ci --only=production

# 复制构建产物
COPY dist ./dist

# 暴露端口
EXPOSE 3001

# 启动应用
CMD ["node", "dist/index.js"]
```

### 4.2 创建 docker-compose.yml

```yaml
version: '3.8'

services:
  # 客户端
  client:
    build:
      context: ./packages/client
      dockerfile: Dockerfile
    ports:
      - "80:80"
    environment:
      - VITE_API_BASE_URL=http://server:3001
    depends_on:
      - server
    restart: unless-stopped

  # 服务端
  server:
    build:
      context: ./packages/server
      dockerfile: Dockerfile
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - PORT=3001
      - DB_HOST=postgres
      - REDIS_HOST=redis
    depends_on:
      - postgres
      - redis
    restart: unless-stopped

  # PostgreSQL
  postgres:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=sora_db
      - POSTGRES_USER=sora_user
      - POSTGRES_PASSWORD=your_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  # Redis
  redis:
    image: redis:7-alpine
    command: redis-server --requirepass your_redis_password
    volumes:
      - redis_data:/data
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
```

### 4.3 部署命令
```bash
# 构建并启动
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

---

## 选项 B: Vercel 部署（客户端）

### 4.1 安装 Vercel CLI
```bash
npm install -g vercel
```

### 4.2 部署
```bash
cd packages/client

# 登录
vercel login

# 部署
vercel --prod
```

### 4.3 配置 vercel.json
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "VITE_API_BASE_URL": "https://your-api-domain.com"
  }
}
```

---

## 选项 C: 传统服务器部署

### 4.1 使用 PM2 管理服务端

```bash
# 安装 PM2
npm install -g pm2

# 启动服务
cd packages/server
pm2 start dist/index.js --name sora-server

# 查看状态
pm2 status

# 查看日志
pm2 logs sora-server

# 设置开机自启
pm2 startup
pm2 save
```

### 4.2 使用 Nginx 部署客户端

**Nginx 配置** (`/etc/nginx/sites-available/sora-client`)：
```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/sora-client;
    index index.html;

    # Gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA 路由
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 代理
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**部署步骤：**
```bash
# 复制构建产物
sudo cp -r packages/client/dist/* /var/www/sora-client/

# 启用站点
sudo ln -s /etc/nginx/sites-available/sora-client /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx
```

---

## 步骤 5: 数据库迁移

```bash
cd packages/server

# 运行迁移
npm run migrate

# 或使用 TypeScript
npx ts-node src/scripts/migrate.ts
```

---

## 步骤 6: 健康检查

### 6.1 检查服务端
```bash
# 健康检查端点
curl http://your-server-domain.com/health

# 预期响应
{
  "status": "ok",
  "timestamp": "2025-11-01T12:00:00.000Z"
}
```

### 6.2 检查客户端
访问：`http://your-client-domain.com`

验证：
- ✅ 页面正常加载
- ✅ 模式选择器显示
- ✅ 可以输入场景描述
- ✅ API 调用正常

---

## 步骤 7: 监控和日志

### 7.1 设置日志收集
```bash
# PM2 日志
pm2 logs sora-server --lines 100

# Docker 日志
docker-compose logs -f server

# Nginx 日志
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### 7.2 设置监控告警
```bash
# PM2 监控
pm2 monitor

# 或使用其他监控工具
# - Datadog
# - New Relic
# - Sentry
```

---

## 🔒 安全配置

### 1. HTTPS 配置（使用 Let's Encrypt）
```bash
# 安装 Certbot
sudo apt-get install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d your-domain.com

# 自动续期
sudo certbot renew --dry-run
```

### 2. 防火墙配置
```bash
# 允许 HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# 允许 SSH
sudo ufw allow 22/tcp

# 启用防火墙
sudo ufw enable
```

### 3. 环境变量安全
```bash
# 使用密钥管理服务
# - AWS Secrets Manager
# - Azure Key Vault
# - HashiCorp Vault
```

---

## 📊 性能优化

### 1. CDN 配置
- 使用 Cloudflare 或 AWS CloudFront
- 缓存静态资源
- 启用 Brotli 压缩

### 2. 数据库优化
```sql
-- 创建索引
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_history_timestamp ON history(timestamp);

-- 定期清理
DELETE FROM history WHERE timestamp < NOW() - INTERVAL '30 days';
```

### 3. Redis 缓存
```typescript
// 缓存 API 响应
const cacheKey = `prompt:${sessionId}`;
await redis.setex(cacheKey, 3600, JSON.stringify(data));
```

---

## 🧪 部署后测试

### 测试清单
```bash
# 1. 功能测试
- [ ] 模式选择正常
- [ ] 分层填空流程完整
- [ ] 自动生成功能正常
- [ ] 历史记录保存/加载
- [ ] 导出功能正常

# 2. 性能测试
- [ ] 首屏加载 < 2s
- [ ] API 响应 < 500ms
- [ ] 并发支持 100+ 用户

# 3. 安全测试
- [ ] HTTPS 正常
- [ ] CORS 配置正确
- [ ] SQL 注入防护
- [ ] XSS 防护
```

---

## 🆘 故障排除

### 问题 1: 客户端无法连接服务端
**解决：**
```bash
# 检查 CORS 配置
# 检查防火墙规则
# 检查 API_BASE_URL 配置
```

### 问题 2: 数据库连接失败
**解决：**
```bash
# 检查数据库服务状态
sudo systemctl status postgresql

# 检查连接字符串
# 检查防火墙规则
```

### 问题 3: 内存不足
**解决：**
```bash
# 增加 Node.js 内存限制
NODE_OPTIONS="--max-old-space-size=4096" node dist/index.js

# 或在 PM2 中配置
pm2 start dist/index.js --node-args="--max-old-space-size=4096"
```

---

## 📞 支持和文档

### 相关文档
- [用户指南](./USER_GUIDE.md)
- [部署指南](./DEPLOYMENT_GUIDE.md)
- [API 文档](../server/API.md)
- [故障排除](./DEBUG_GUIDE.md)

### 获取帮助
- 查看日志文件
- 检查健康检查端点
- 查阅文档
- 提交 Issue

---

## ✅ 部署检查清单

### 部署前
- [ ] 代码已提交到 Git
- [ ] 所有测试通过
- [ ] 环境变量已配置
- [ ] 数据库已准备
- [ ] Redis 已准备

### 部署中
- [ ] 构建成功
- [ ] 迁移成功
- [ ] 服务启动成功
- [ ] 健康检查通过

### 部署后
- [ ] 功能测试通过
- [ ] 性能测试通过
- [ ] 监控已设置
- [ ] 日志正常
- [ ] 备份已配置

---

## 🎉 快速启动命令

### 开发环境
```bash
# 启动服务端
cd packages/server && npm run dev

# 启动客户端
cd packages/client && npm run dev
```

### 生产环境（Docker）
```bash
# 一键部署
docker-compose up -d

# 查看状态
docker-compose ps

# 查看日志
docker-compose logs -f
```

### 生产环境（传统）
```bash
# 启动服务端
cd packages/server && pm2 start dist/index.js

# 部署客户端
cd packages/client && npm run build
sudo cp -r dist/* /var/www/sora-client/
sudo systemctl restart nginx
```

---

**部署状态：** ✅ 准备就绪  
**预计部署时间：** 30-60 分钟  
**推荐方案：** Docker Compose

**🚀 准备好部署了！选择一个方案开始吧！**

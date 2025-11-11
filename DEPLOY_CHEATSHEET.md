# 🚀 部署速查卡

## 最简化的部署步骤

---

## 📦 推送到 GitHub（3 分钟）

```bash
# 1. 初始化
git init
git add .
git commit -m "Initial commit"

# 2. 创建 GitHub 仓库
# 访问 https://github.com/new
# 仓库名: sora-prompt-generator
# Public: 勾选
# 点击 Create

# 3. 连接并推送（替换你的用户名）
git remote add origin https://github.com/你的用户名/sora-prompt-generator.git
git branch -M main
git push -u origin main
```

---

## 🌐 部署到 Render（5 分钟）

### 方式 1: Blueprint（最简单）

1. 访问 https://render.com
2. 用 GitHub 登录
3. 点击 "New +" → "Blueprint"
4. 选择 `sora-prompt-generator`
5. 点击 "Apply"
6. 等待 5-10 分钟
7. 完成！

---

### 方式 2: 手动创建

#### 创建数据库
```
New + → PostgreSQL
Name: sora-db
Plan: Free
Create
复制 Internal Database URL
```

#### 创建 Redis
```
New + → Redis
Name: sora-redis
Plan: Free
Create
复制 Internal Redis URL
```

#### 部署后端
```
New + → Web Service
Repo: sora-prompt-generator
Root: packages/server
Build: npm install && npm run build
Start: npm start
Plan: Free

环境变量:
NODE_ENV=production
PORT=3001
DATABASE_URL=<数据库URL>
REDIS_URL=<Redis URL>
SESSION_SECRET=mySecret123
CORS_ORIGIN=*

Create
复制服务 URL
```

#### 部署前端
```
New + → Static Site
Repo: sora-prompt-generator
Root: packages/client
Build: npm install && npm run build
Publish: dist

环境变量:
VITE_API_URL=<后端URL>/api/v1

Create
```

---

## 🔄 更新代码

```bash
git add .
git commit -m "更新说明"
git push origin main
```

Render 会自动重新部署。

---

## 🆘 快速修复

### Git 推送失败
```bash
git remote set-url origin https://github.com/你的用户名/sora-prompt-generator.git
git push -u origin main
```

### 部署失败
1. 查看 Logs
2. 修复错误
3. 推送更新

### 404 错误
访问 `/prompt-builder` 页面

---

## 📱 访问地址

- **前端**: `https://sora-client.onrender.com`
- **后端**: `https://sora-server.onrender.com`
- **API**: `https://sora-server.onrender.com/api/v1`

---

## ✅ 检查清单

- [ ] 代码在 GitHub
- [ ] Render 账号已创建
- [ ] 服务全部绿色
- [ ] 可以访问应用
- [ ] 功能正常

---

**🎉 完成！**

# 🔧 修复 404 错误

## 问题原因

你的部署出现 404 错误是因为：

1. **前端在调用后端 API** (`/api/v1/projects`)
2. **后端没有部署**，所以返回 404
3. **页面不断重试**，导致多个 404 错误

## ✅ 快速修复（3 种方法）

### 方法 1: 直接访问 Prompt Builder（最快）

**不需要任何修改，直接访问：**

```
https://your-app.vercel.app/prompt-builder
```

这个页面是独立的 Prompt 生成器，不需要后端 API！

**功能包括：**
- ✅ 分层填空式生成
- ✅ 自动生成模式
- ✅ 历史记录（本地存储）
- ✅ 导出功能

---

### 方法 2: 在 Vercel 设置环境变量

1. **登录 Vercel Dashboard**
   - 访问 [vercel.com/dashboard](https://vercel.com/dashboard)

2. **选择你的项目**

3. **进入 Settings → Environment Variables**

4. **添加以下变量：**
   ```
   Name: VITE_API_URL
   Value: (留空，不填任何内容)
   
   Name: VITE_STANDALONE_MODE
   Value: true
   ```

5. **重新部署**
   - 进入 Deployments 标签
   - 点击最新部署的 "..." 菜单
   - 选择 "Redeploy"

6. **等待部署完成**（约 1-2 分钟）

7. **刷新页面**，404 错误应该消失了

---

### 方法 3: 重新构建并部署

```bash
# 1. 进入客户端目录
cd packages/client

# 2. 创建生产环境配置（已创建）
# .env.production 文件已经准备好

# 3. 重新构建
npm run build

# 4. 重新部署
vercel --prod
```

---

## 🎯 推荐方案

### 如果你只需要 Prompt Generator

**使用方法 1** - 直接访问 `/prompt-builder`

这是最简单的方式，不需要任何配置。

### 如果你需要完整功能

**部署后端** - 使用 Railway 或 Render

1. **部署后端到 Railway**
   - 访问 [railway.app](https://railway.app)
   - 部署 `packages/server`
   - 添加 PostgreSQL 和 Redis

2. **更新前端环境变量**
   ```
   VITE_API_URL=https://your-backend.railway.app/api/v1
   ```

3. **重新部署前端**

---

## 📊 功能对比

### 纯前端模式（当前）

| 功能 | 状态 |
|------|------|
| Prompt 生成器 | ✅ 可用 |
| 历史记录 | ✅ 本地存储 |
| 导出功能 | ✅ 可用 |
| 项目管理 | ❌ 需要后端 |
| 云端同步 | ❌ 需要后端 |

### 完整模式（需要后端）

| 功能 | 状态 |
|------|------|
| Prompt 生成器 | ✅ 可用 |
| 历史记录 | ✅ 云端存储 |
| 导出功能 | ✅ 可用 |
| 项目管理 | ✅ 可用 |
| 云端同步 | ✅ 可用 |

---

## 🔍 验证修复

修复后，检查以下内容：

### 1. 打开浏览器开发者工具
- 按 `F12` 或右键 → 检查

### 2. 查看 Console 标签
- 应该没有红色错误
- 没有 404 错误

### 3. 查看 Network 标签
- 刷新页面
- 不应该有 `/api/v1/projects` 请求
- 或者该请求不应该失败

### 4. 测试功能
- [ ] 页面正常加载
- [ ] 可以输入场景描述
- [ ] 可以选择生成模式
- [ ] 可以生成 Prompt
- [ ] 可以查看历史记录
- [ ] 可以导出结果

---

## 🆘 还是有问题？

### 清除缓存

**浏览器缓存：**
```
Windows: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

**Vercel 缓存：**
1. 进入 Deployments
2. 点击 "..." → "Redeploy"
3. 勾选 "Use existing Build Cache" 取消勾选

### 检查部署日志

1. 进入 Vercel Dashboard
2. 选择你的项目
3. 进入 Deployments
4. 点击最新部署
5. 查看 "Build Logs"

### 检查环境变量

确认以下变量已设置：
```
VITE_API_URL = (空)
VITE_STANDALONE_MODE = true
```

---

## 📝 临时解决方案

如果以上方法都不行，可以使用这个临时链接：

```
https://your-app.vercel.app/prompt-builder
```

这个页面完全独立，不依赖任何后端 API。

---

## 🚀 长期解决方案

### 选项 1: 保持纯前端

**优点：**
- 部署简单
- 完全免费
- 维护成本低

**缺点：**
- 功能有限
- 数据仅本地存储

### 选项 2: 部署完整版

**优点：**
- 功能完整
- 云端存储
- 多用户支持

**缺点：**
- 需要部署后端
- 有一定成本（Railway $5/月）

---

## 🎯 立即行动

**最快的解决方案：**

1. 访问 `https://your-app.vercel.app/prompt-builder`
2. 开始使用 Prompt Generator
3. 所有功能都可以正常使用！

**如果需要完整功能：**

1. 部署后端到 Railway
2. 更新前端环境变量
3. 重新部署

---

**问题解决了吗？如果还有问题，请提供：**
- 部署平台（Vercel/Netlify/其他）
- 浏览器控制台的完整错误信息
- 部署日志截图

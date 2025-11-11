# ⚡ 快速修复 404 错误

## 🎯 最快的解决方案（1 分钟）

### 直接访问 Prompt Builder 页面

**不需要任何修改，立即可用：**

```
https://your-app.vercel.app/prompt-builder
```

这个页面完全独立，不需要后端 API！

---

## 🔧 永久修复（3 分钟）

### 方法 1: 运行修复脚本

**Windows:**
```cmd
fix-deployment.bat
```

**Mac/Linux:**
```bash
chmod +x fix-deployment.sh
./fix-deployment.sh
```

### 方法 2: 手动修复

#### 在 Vercel Dashboard 中：

1. **进入项目设置**
   - 访问 https://vercel.com/dashboard
   - 选择你的项目
   - 点击 "Settings"

2. **添加环境变量**
   - 进入 "Environment Variables"
   - 添加：
     ```
     Name: VITE_API_URL
     Value: (留空，不填任何内容)
     ```
   - 添加：
     ```
     Name: VITE_STANDALONE_MODE
     Value: true
     ```
   - 点击 "Save"

3. **重新部署**
   - 进入 "Deployments" 标签
   - 找到最新的部署
   - 点击右侧的 "..." 菜单
   - 选择 "Redeploy"
   - 等待 1-2 分钟

4. **完成！**
   - 刷新你的网站
   - 404 错误应该消失了

---

## 📊 问题说明

### 为什么会出现 404 错误？

你的前端在尝试调用这些 API：
```
/api/v1/projects
/api/v1/characters
/api/v1/scripts
```

但是你只部署了前端，没有部署后端，所以返回 404。

### 解决方案

有两个选择：

**选项 A: 纯前端模式（推荐）**
- 只使用 Prompt Generator 功能
- 不需要后端
- 完全免费
- 数据存储在浏览器本地

**选项 B: 完整模式**
- 部署后端到 Railway/Render
- 包含所有功能
- 需要数据库
- 有一定成本

---

## ✅ 验证修复

修复后，打开浏览器开发者工具（F12），检查：

### Console 标签
- ✅ 没有红色错误
- ✅ 没有 "API Error" 消息

### Network 标签
- ✅ 没有 404 错误
- ✅ 没有 `/api/v1/projects` 请求失败

### 功能测试
- ✅ 页面正常加载
- ✅ 可以输入场景描述
- ✅ 可以生成 Prompt
- ✅ 历史记录可以保存
- ✅ 导出功能正常

---

## 🎯 可用功能

### 纯前端模式下可用：

| 功能 | 状态 | 说明 |
|------|------|------|
| Prompt 生成器 | ✅ | 分层填空式 + 自动生成 |
| 场景描述输入 | ✅ | 完整功能 |
| 历史记录 | ✅ | 本地存储（浏览器） |
| 导出功能 | ✅ | 复制/TXT/JSON |
| 快捷键 | ✅ | 完整支持 |
| 响应式设计 | ✅ | 手机/平板/桌面 |

### 需要后端的功能：

| 功能 | 状态 | 说明 |
|------|------|------|
| 项目管理 | ❌ | 需要部署后端 |
| 角色管理 | ❌ | 需要部署后端 |
| 剧本管理 | ❌ | 需要部署后端 |
| 云端同步 | ❌ | 需要部署后端 |

---

## 🚀 如果需要完整功能

### 部署后端到 Railway

1. **访问 Railway**
   - https://railway.app

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"

3. **添加数据库**
   - 添加 PostgreSQL
   - 添加 Redis

4. **配置环境变量**
   ```
   NODE_ENV=production
   PORT=3001
   DB_PASSWORD=<自动生成>
   REDIS_PASSWORD=<自动生成>
   SESSION_SECRET=<随机字符串>
   CORS_ORIGIN=*
   ```

5. **获取后端 URL**
   - 例如：`https://your-app.railway.app`

6. **更新前端环境变量**
   - 在 Vercel 中设置：
     ```
     VITE_API_URL=https://your-app.railway.app/api/v1
     ```

7. **重新部署前端**

---

## 📞 需要帮助？

### 常见问题

**Q: 修复后还是有 404 错误？**
A: 清除浏览器缓存（Ctrl + Shift + R）

**Q: 历史记录会丢失吗？**
A: 不会，历史记录保存在浏览器本地存储中

**Q: 可以导出数据吗？**
A: 可以，支持复制、TXT 和 JSON 格式导出

**Q: 需要登录吗？**
A: 不需要，纯前端模式无需登录

---

## 🎉 总结

**最快解决方案：**
```
直接访问: https://your-app.vercel.app/prompt-builder
```

**永久解决方案：**
1. 在 Vercel 设置环境变量
2. 重新部署
3. 完成！

**完整功能方案：**
1. 部署后端到 Railway
2. 连接前后端
3. 享受完整功能

---

**现在就试试吧！** 🚀

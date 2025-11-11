# 📖 一步一步部署教程

## 超详细图文教程，跟着做就能成功！

---

## 🎯 第一部分：推送到 GitHub

### 步骤 1: 打开终端

**Windows:**
- 在项目文件夹按住 `Shift` + 右键
- 选择 "在此处打开 PowerShell 窗口"

**或者：**
- 打开 VS Code
- 按 `Ctrl + ~` 打开终端

---

### 步骤 2: 初始化 Git

复制并运行这些命令：

```bash
git init
```

你会看到：
```
Initialized empty Git repository in ...
```

---

### 步骤 3: 添加文件

```bash
git add .
```

这会添加所有文件到 Git。

---

### 步骤 4: 提交

```bash
git commit -m "Initial commit: Sora Prompt Generator"
```

你会看到很多文件被提交。

---

### 步骤 5: 创建 GitHub 仓库

1. **打开浏览器**
2. **访问** https://github.com/new
3. **如果没登录，先登录或注册**

**填写信息：**
```
Repository name: sora-prompt-generator
Description: Sora Prompt Generator
Public: 选择这个（必须是 Public 才能免费部署）
```

**重要：不要勾选任何选项！**
- ❌ 不要勾选 "Add a README file"
- ❌ 不要勾选 ".gitignore"
- ❌ 不要勾选 "Choose a license"

4. **点击绿色按钮 "Create repository"**

---

### 步骤 6: 连接 GitHub

GitHub 会显示一些命令，复制这两行：

```bash
git remote add origin https://github.com/你的用户名/sora-prompt-generator.git
git branch -M main
```

**注意：** 把 `你的用户名` 替换成你的 GitHub 用户名！

粘贴到终端运行。

---

### 步骤 7: 推送代码

```bash
git push -u origin main
```

**第一次推送可能需要登录：**
- 会弹出登录窗口
- 输入你的 GitHub 用户名和密码
- 或使用 Personal Access Token

**等待上传完成**（可能需要几分钟）

你会看到：
```
Writing objects: 100% ...
```

---

### 步骤 8: 验证

1. 刷新 GitHub 页面
2. 你应该看到所有文件都在那里了！

**完成！** 代码已经在 GitHub 上了 🎉

---

## 🎯 第二部分：部署到 Render

### 步骤 1: 访问 Render

1. **打开浏览器**
2. **访问** https://render.com

---

### 步骤 2: 注册/登录

**推荐方式：**
1. 点击 **"Get Started"** 或 **"Sign Up"**
2. 选择 **"Continue with GitHub"**
3. 授权 Render 访问你的 GitHub
4. 完成注册

---

### 步骤 3: 创建 Blueprint

1. **点击右上角的 "New +"**
2. **选择 "Blueprint"**

---

### 步骤 4: 连接仓库

1. **在列表中找到 `sora-prompt-generator`**
2. **点击 "Connect"**

如果看不到仓库：
- 点击 "Configure account"
- 授权 Render 访问你的仓库

---

### 步骤 5: 应用 Blueprint

1. **Render 会自动读取 `render.yaml` 文件**
2. **你会看到要创建的服务列表：**
   - sora-db (PostgreSQL)
   - sora-redis (Redis)
   - sora-server (后端)
   - sora-client (前端)

3. **点击绿色按钮 "Apply"**

---

### 步骤 6: 等待部署

**Render 会自动：**
1. 创建数据库（约 1 分钟）
2. 创建 Redis（约 1 分钟）
3. 部署后端（约 3-5 分钟）
4. 部署前端（约 2-3 分钟）

**总共约 5-10 分钟**

你可以：
- ☕ 喝杯咖啡
- 📱 刷刷手机
- 👀 看看部署日志

---

### 步骤 7: 查看进度

1. **在 Dashboard 可以看到所有服务**
2. **每个服务旁边有状态指示：**
   - 🟡 黄色 = 正在部署
   - 🟢 绿色 = 部署成功
   - 🔴 红色 = 部署失败

3. **等待所有服务变成绿色**

---

### 步骤 8: 获取 URL

1. **点击 `sora-client` 服务**
2. **复制 URL**（例如：`https://sora-client.onrender.com`）
3. **在新标签页打开**

---

### 步骤 9: 测试应用

1. **你应该看到 Sora Prompt Generator 界面**
2. **测试功能：**
   - 输入场景描述
   - 选择生成模式
   - 生成 Prompt
   - 查看历史记录

**如果一切正常，恭喜！部署成功！** 🎉

---

## 🆘 如果遇到问题

### 问题 1: GitHub 推送失败

**错误：** `Permission denied`

**解决：**
```bash
# 重新设置远程仓库
git remote set-url origin https://github.com/你的用户名/sora-prompt-generator.git

# 重新推送
git push -u origin main
```

---

### 问题 2: Render 找不到仓库

**解决：**
1. 点击 "Configure account"
2. 确保授权了正确的 GitHub 账号
3. 刷新页面

---

### 问题 3: 部署失败（红色）

**解决：**
1. 点击失败的服务
2. 查看 "Logs" 标签
3. 找到错误信息
4. 根据错误修复代码
5. 推送更新：
   ```bash
   git add .
   git commit -m "Fix deployment issue"
   git push origin main
   ```

Render 会自动重新部署。

---

### 问题 4: 前端显示 404

**解决：**
1. 检查后端是否部署成功
2. 检查环境变量 `VITE_API_URL`
3. 访问 `/prompt-builder` 页面

---

## 📝 命令速查表

### Git 命令

```bash
# 初始化
git init

# 添加文件
git add .

# 提交
git commit -m "消息"

# 连接 GitHub
git remote add origin https://github.com/用户名/仓库名.git

# 推送
git push -u origin main

# 更新代码
git add .
git commit -m "更新说明"
git push origin main
```

---

## ✅ 完成检查清单

### GitHub 部分
- [ ] Git 已初始化
- [ ] 文件已添加
- [ ] 代码已提交
- [ ] GitHub 仓库已创建
- [ ] 远程仓库已连接
- [ ] 代码已推送
- [ ] 在 GitHub 上能看到代码

### Render 部分
- [ ] Render 账号已创建
- [ ] 仓库已连接
- [ ] Blueprint 已应用
- [ ] 数据库已创建（绿色）
- [ ] Redis 已创建（绿色）
- [ ] 后端已部署（绿色）
- [ ] 前端已部署（绿色）
- [ ] 可以访问应用
- [ ] 功能正常工作

---

## 🎉 成功！

**你的应用现在在线了！**

**分享你的应用：**
```
https://sora-client.onrender.com
```

**下一步：**
1. 测试所有功能
2. 分享给朋友
3. 收集反馈
4. 继续改进

---

## 📚 相关文档

- [详细教程](./GITHUB_TO_RENDER_DEPLOY.md)
- [故障排除](./TROUBLESHOOTING.md)
- [用户指南](./packages/client/USER_GUIDE.md)

---

**🚀 现在就开始，跟着步骤做，10 分钟完成部署！**

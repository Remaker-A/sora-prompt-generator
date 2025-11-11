# Prompt 生成系统测试 - 快速启动

## 🚀 启动命令

### 方式1：进入 server 目录（推荐）

```bash
cd packages/server
npm run test:prompt
```

### 方式2：从根目录运行

```bash
npm run test:prompt -w @sora/server
```

## 📖 三种测试模式

### 1. 交互式（最简单）
```bash
cd packages/server
npm run test:prompt
```

### 2. 自动生成
```bash
cd packages/server
npm run test:prompt:auto -- --input "一个女孩在花园里"
```

### 3. 填空式生成
```bash
cd packages/server
npm run test:prompt:guided -- --input "女孩在花园里"
```

## 💡 两种生成模式

- **⚡ 自动生成**：快速、智能补全、适合测试
- **🎯 填空式生成**：精确控制、逐步填写、质量更高

## 📚 详细文档

查看 `packages/server/START_HERE.md` 获取完整说明。

---

**立即开始：**
```bash
cd packages/server && npm run test:prompt
```

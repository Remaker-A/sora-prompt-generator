# 🚀 Prompt 生成系统 - 从这里开始

## ⚡ 最快启动方式

**重要：必须先进入 packages/server 目录！**

```bash
cd packages/server
npm run test:prompt
```

或者从项目根目录运行：

```bash
npm run test:prompt -w @sora/server
```

然后按提示操作即可！

## 📖 两种模式

### 1. ⚡ 自动生成
- 快速、智能补全
- 适合测试和简单场景

```bash
npm run test:prompt:auto -- --input "一个女孩在花园里"
```

### 2. 🎯 填空式生成
- 精确控制、质量更高
- 适合正式项目

```bash
npm run test:prompt:guided -- --input "女孩在花园里"
```

## 🚪 如何操作

- **返回模式选择**：输入 `q`
- **重新输入场景**：输入 `quit`
- **跳过剩余步骤**：输入 `exit`（填空模式）
- **强制退出**：按 `Ctrl+C`

## 📚 查看文档

- [如何启动测试.md](./如何启动测试.md) - 详细启动指南
- [使用技巧.md](./使用技巧.md) - 使用技巧和退出方法
- [测试工具使用说明.md](./测试工具使用说明.md) - 完整使用说明
- [QUICK_TEST.md](./QUICK_TEST.md) - 快速参考

## 💡 快速示例

```bash
# 交互式（推荐新手）
npm run test:prompt

# 自动生成
npm run test:prompt:auto -- --input "男孩在教室思考"

# 填空式生成
npm run test:prompt:guided -- --input "女孩拿着伞在街上走"
```

---

**现在就开始：** `npm run test:prompt` 🎉

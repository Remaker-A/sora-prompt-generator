#!/bin/bash

# 修复部署 404 错误的脚本

echo "=================================="
echo "  修复 Vercel 部署 404 错误"
echo "=================================="
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}问题：${NC} 前端在调用不存在的后端 API"
echo -e "${GREEN}解决：${NC} 配置为纯前端模式"
echo ""

# 步骤 1: 创建生产环境配置
echo "步骤 1: 创建生产环境配置..."
cd packages/client

cat > .env.production << EOF
# 生产环境配置 - 无后端模式
VITE_API_URL=
VITE_APP_NAME=Sora Prompt Generator
VITE_APP_VERSION=1.0.0
VITE_ENABLE_HISTORY=true
VITE_ENABLE_EXPORT=true
VITE_MAX_HISTORY_ITEMS=50
EOF

echo -e "${GREEN}✓${NC} 生产环境配置已创建"
echo ""

# 步骤 2: 重新构建
echo "步骤 2: 重新构建项目..."
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓${NC} 构建成功"
else
    echo -e "${RED}✗${NC} 构建失败"
    exit 1
fi
echo ""

# 步骤 3: 部署
echo "步骤 3: 部署到 Vercel..."
echo ""
echo -e "${YELLOW}请选择部署方式：${NC}"
echo "1) 使用 Vercel CLI 部署"
echo "2) 手动部署（我会告诉你怎么做）"
echo "3) 跳过部署"
echo ""
read -p "请输入选项 (1-3): " choice

case $choice in
    1)
        if command -v vercel &> /dev/null; then
            echo "正在部署..."
            vercel --prod
        else
            echo -e "${RED}✗${NC} Vercel CLI 未安装"
            echo ""
            echo "请运行以下命令安装："
            echo "  npm install -g vercel"
            echo ""
            echo "然后重新运行此脚本"
        fi
        ;;
    2)
        echo ""
        echo -e "${GREEN}手动部署步骤：${NC}"
        echo ""
        echo "1. 访问 Vercel Dashboard: https://vercel.com/dashboard"
        echo "2. 选择你的项目"
        echo "3. 进入 Settings → Environment Variables"
        echo "4. 添加以下变量："
        echo "   VITE_API_URL = (留空)"
        echo "   VITE_STANDALONE_MODE = true"
        echo "5. 进入 Deployments 标签"
        echo "6. 点击最新部署的 '...' 菜单"
        echo "7. 选择 'Redeploy'"
        echo ""
        ;;
    3)
        echo "跳过部署"
        ;;
    *)
        echo -e "${RED}无效选项${NC}"
        ;;
esac

echo ""
echo "=================================="
echo -e "${GREEN}修复完成！${NC}"
echo "=================================="
echo ""
echo "现在你可以："
echo "1. 访问你的部署 URL"
echo "2. 或直接访问: https://your-app.vercel.app/prompt-builder"
echo ""
echo "Prompt Generator 功能："
echo "  ✓ 分层填空式生成"
echo "  ✓ 自动生成模式"
echo "  ✓ 历史记录（本地存储）"
echo "  ✓ 导出功能"
echo ""

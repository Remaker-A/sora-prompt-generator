#!/bin/bash

# Sora Prompt Generator - 一键部署脚本
# 使用方法: ./deploy.sh [dev|prod]

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印函数
print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 检查环境
check_environment() {
    print_info "检查部署环境..."
    
    # 检查 Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js 未安装"
        exit 1
    fi
    print_success "Node.js 版本: $(node --version)"
    
    # 检查 npm
    if ! command -v npm &> /dev/null; then
        print_error "npm 未安装"
        exit 1
    fi
    print_success "npm 版本: $(npm --version)"
    
    # 检查 Docker（如果使用 Docker 部署）
    if [ "$DEPLOY_MODE" = "docker" ]; then
        if ! command -v docker &> /dev/null; then
            print_error "Docker 未安装"
            exit 1
        fi
        print_success "Docker 版本: $(docker --version)"
        
        if ! command -v docker-compose &> /dev/null; then
            print_error "Docker Compose 未安装"
            exit 1
        fi
        print_success "Docker Compose 版本: $(docker-compose --version)"
    fi
}

# 安装依赖
install_dependencies() {
    print_info "安装依赖..."
    
    # 客户端
    print_info "安装客户端依赖..."
    cd packages/client
    npm ci
    cd ../..
    print_success "客户端依赖安装完成"
    
    # 服务端
    print_info "安装服务端依赖..."
    cd packages/server
    npm ci
    cd ../..
    print_success "服务端依赖安装完成"
}

# 运行测试
run_tests() {
    print_info "运行测试..."
    
    cd packages/client
    npm test -- --run --passWithNoTests
    cd ../..
    
    print_success "测试通过"
}

# 构建项目
build_project() {
    print_info "构建项目..."
    
    # 构建客户端
    print_info "构建客户端..."
    cd packages/client
    npm run build
    cd ../..
    print_success "客户端构建完成"
    
    # 构建服务端
    print_info "构建服务端..."
    cd packages/server
    npm run build
    cd ../..
    print_success "服务端构建完成"
}

# Docker 部署
deploy_docker() {
    print_info "使用 Docker 部署..."
    
    # 检查 .env 文件
    if [ ! -f .env ]; then
        print_warning ".env 文件不存在，从 .env.example 复制..."
        cp .env.example .env
        print_warning "请编辑 .env 文件并设置正确的密码！"
        exit 1
    fi
    
    # 停止旧容器
    print_info "停止旧容器..."
    docker-compose down
    
    # 构建并启动
    print_info "构建并启动容器..."
    docker-compose up -d --build
    
    # 等待服务启动
    print_info "等待服务启动..."
    sleep 10
    
    # 检查服务状态
    print_info "检查服务状态..."
    docker-compose ps
    
    print_success "Docker 部署完成！"
    print_info "客户端地址: http://localhost"
    print_info "服务端地址: http://localhost:3001"
}

# 传统部署
deploy_traditional() {
    print_info "使用传统方式部署..."
    
    # 检查 PM2
    if ! command -v pm2 &> /dev/null; then
        print_info "安装 PM2..."
        npm install -g pm2
    fi
    
    # 启动服务端
    print_info "启动服务端..."
    cd packages/server
    pm2 delete sora-server 2>/dev/null || true
    pm2 start dist/index.js --name sora-server
    cd ../..
    
    print_success "服务端启动完成"
    print_info "使用 'pm2 logs sora-server' 查看日志"
    print_info "使用 'pm2 status' 查看状态"
    
    # 客户端需要手动部署到 Nginx
    print_warning "客户端构建产物位于: packages/client/dist/"
    print_warning "请手动部署到 Nginx 或其他 Web 服务器"
}

# 开发模式
deploy_dev() {
    print_info "启动开发环境..."
    
    # 启动服务端
    print_info "启动服务端（后台）..."
    cd packages/server
    npm run dev &
    SERVER_PID=$!
    cd ../..
    
    # 等待服务端启动
    sleep 5
    
    # 启动客户端
    print_info "启动客户端..."
    cd packages/client
    npm run dev
    
    # 清理
    kill $SERVER_PID 2>/dev/null || true
}

# 主函数
main() {
    echo ""
    echo "=========================================="
    echo "  Sora Prompt Generator - 部署脚本"
    echo "=========================================="
    echo ""
    
    # 获取部署模式
    DEPLOY_MODE=${1:-dev}
    
    case $DEPLOY_MODE in
        dev)
            print_info "部署模式: 开发环境"
            check_environment
            install_dependencies
            deploy_dev
            ;;
        prod)
            print_info "部署模式: 生产环境（传统）"
            check_environment
            install_dependencies
            run_tests
            build_project
            deploy_traditional
            ;;
        docker)
            print_info "部署模式: 生产环境（Docker）"
            DEPLOY_MODE=docker
            check_environment
            deploy_docker
            ;;
        *)
            print_error "未知的部署模式: $DEPLOY_MODE"
            echo ""
            echo "使用方法:"
            echo "  ./deploy.sh dev      # 开发环境"
            echo "  ./deploy.sh prod     # 生产环境（传统）"
            echo "  ./deploy.sh docker   # 生产环境（Docker）"
            echo ""
            exit 1
            ;;
    esac
    
    echo ""
    print_success "部署完成！"
    echo ""
}

# 运行主函数
main "$@"

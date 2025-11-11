@echo off
chcp 65001 >nul
echo ==================================
echo   修复 Vercel 部署 404 错误
echo ==================================
echo.

echo 问题：前端在调用不存在的后端 API
echo 解决：配置为纯前端模式
echo.

echo 步骤 1: 创建生产环境配置...
cd packages\client

(
echo # 生产环境配置 - 无后端模式
echo VITE_API_URL=
echo VITE_APP_NAME=Sora Prompt Generator
echo VITE_APP_VERSION=1.0.0
echo VITE_ENABLE_HISTORY=true
echo VITE_ENABLE_EXPORT=true
echo VITE_MAX_HISTORY_ITEMS=50
) > .env.production

echo ✓ 生产环境配置已创建
echo.

echo 步骤 2: 重新构建项目...
call npm run build

if %errorlevel% neq 0 (
    echo ✗ 构建失败
    pause
    exit /b 1
)

echo ✓ 构建成功
echo.

echo 步骤 3: 部署选项
echo.
echo 请选择部署方式：
echo 1^) 使用 Vercel CLI 部署
echo 2^) 手动部署说明
echo 3^) 跳过部署
echo.
set /p choice="请输入选项 (1-3): "

if "%choice%"=="1" (
    where vercel >nul 2>nul
    if %errorlevel% equ 0 (
        echo 正在部署...
        vercel --prod
    ) else (
        echo ✗ Vercel CLI 未安装
        echo.
        echo 请运行以下命令安装：
        echo   npm install -g vercel
        echo.
        echo 然后重新运行此脚本
    )
) else if "%choice%"=="2" (
    echo.
    echo 手动部署步骤：
    echo.
    echo 1. 访问 Vercel Dashboard: https://vercel.com/dashboard
    echo 2. 选择你的项目
    echo 3. 进入 Settings → Environment Variables
    echo 4. 添加以下变量：
    echo    VITE_API_URL = ^(留空^)
    echo    VITE_STANDALONE_MODE = true
    echo 5. 进入 Deployments 标签
    echo 6. 点击最新部署的 '...' 菜单
    echo 7. 选择 'Redeploy'
    echo.
) else if "%choice%"=="3" (
    echo 跳过部署
) else (
    echo 无效选项
)

echo.
echo ==================================
echo 修复完成！
echo ==================================
echo.
echo 现在你可以：
echo 1. 访问你的部署 URL
echo 2. 或直接访问: https://your-app.vercel.app/prompt-builder
echo.
echo Prompt Generator 功能：
echo   ✓ 分层填空式生成
echo   ✓ 自动生成模式
echo   ✓ 历史记录（本地存储）
echo   ✓ 导出功能
echo.
pause

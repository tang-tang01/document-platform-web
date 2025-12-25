@echo off
chcp 65001 >nul
echo ========================================
echo   上传项目到GitHub
echo ========================================
echo.

REM 检查Git是否安装
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未检测到Git，请先安装Git
    echo.
    echo 请选择：
    echo 1. 下载安装Git: https://git-scm.com/download/win
    echo 2. 或使用GitHub Desktop: https://desktop.github.com/
    echo.
    pause
    exit /b 1
)

echo [1/6] 检查Git配置...
git config --global user.name >nul 2>&1
if %errorlevel% neq 0 (
    echo 首次使用Git，需要配置用户信息
    set /p GIT_USERNAME="请输入GitHub用户名: "
    set /p GIT_EMAIL="请输入GitHub邮箱: "
    git config --global user.name "%GIT_USERNAME%"
    git config --global user.email "%GIT_EMAIL%"
    echo 配置完成！
    echo.
)

echo [2/6] 初始化Git仓库...
if not exist .git (
    git init
    echo Git仓库已初始化
) else (
    echo Git仓库已存在
)
echo.

echo [3/6] 添加文件到Git...
git add .
echo 文件已添加
echo.

echo [4/6] 创建提交...
git commit -m "Initial commit: 全能文档处理平台" >nul 2>&1
if %errorlevel% equ 0 (
    echo 提交已创建
) else (
    echo 提示: 可能没有新文件需要提交
)
echo.

echo [5/6] 配置远程仓库...
echo.
echo 请先在GitHub创建仓库，然后：
set /p GITHUB_URL="请输入GitHub仓库地址 (例如: https://github.com/用户名/仓库名.git): "

git remote remove origin >nul 2>&1
git remote add origin %GITHUB_URL%
echo 远程仓库已配置
echo.

echo [6/6] 上传到GitHub...
echo.
echo 提示：如果提示输入用户名和密码
echo      - 用户名：您的GitHub用户名
echo      - 密码：使用Personal Access Token（不是GitHub密码）
echo.
echo 创建Token方法：
echo 1. GitHub → Settings → Developer settings → Personal access tokens
echo 2. Generate new token → 勾选repo权限 → Generate
echo 3. 复制Token，在提示密码时粘贴
echo.
pause

git branch -M main
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   上传成功！
    echo ========================================
    echo.
    echo 您的GitHub仓库地址：
    echo %GITHUB_URL%
    echo.
    echo 下一步：在PythonAnywhere部署
    echo 1. 登录PythonAnywhere
    echo 2. 打开Bash，执行：
    echo    git clone %GITHUB_URL%
    echo.
) else (
    echo.
    echo ========================================
    echo   上传失败
    echo ========================================
    echo.
    echo 可能的原因：
    echo 1. 需要创建Personal Access Token
    echo 2. 仓库地址不正确
    echo 3. 网络连接问题
    echo.
    echo 请查看上面的错误信息，或参考 GITHUB_完整操作指南.md
    echo.
)

pause


@echo off
chcp 65001 >nul
echo ========================================
echo   全能文档处理平台 - 服务器启动
echo ========================================
echo.
echo 正在启动服务器...
echo.

REM 获取本机IP地址
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    set ip=%%a
    set ip=!ip: =!
    goto :found
)
:found

echo 服务器信息：
echo   本地访问: http://127.0.0.1:5000
echo   局域网访问: http://%ip%:5000
echo.
echo 其他电脑访问步骤：
echo   1. 确保在同一网络（WiFi/局域网）
echo   2. 在其他电脑浏览器输入: http://%ip%:5000
echo   3. 输入密码: 001888
echo.
echo 提示：如果其他电脑无法访问，请检查Windows防火墙设置
echo       允许端口5000的入站连接
echo.
echo ========================================
echo.

py app.py

pause


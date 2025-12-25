#!/bin/bash

echo "========================================"
echo "  全能文档处理平台 - 服务器启动"
echo "========================================"
echo ""
echo "正在启动服务器..."
echo ""

# 获取本机IP地址
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    IP=$(hostname -I | awk '{print $1}')
elif [[ "$OSTYPE" == "darwin"* ]]; then
    IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)
else
    IP="请手动查找"
fi

echo "服务器信息："
echo "  本地访问: http://127.0.0.1:5000"
if [ ! -z "$IP" ]; then
    echo "  局域网访问: http://$IP:5000"
fi
echo ""
echo "其他电脑访问步骤："
echo "  1. 确保在同一网络（WiFi/局域网）"
if [ ! -z "$IP" ]; then
    echo "  2. 在其他电脑浏览器输入: http://$IP:5000"
else
    echo "  2. 在其他电脑浏览器输入: http://您的IP:5000"
fi
echo "  3. 输入密码: 001888"
echo ""
echo "提示：如果其他电脑无法访问，请检查防火墙设置"
echo "      允许端口5000的入站连接"
echo ""
echo "========================================"
echo ""

python3 app.py


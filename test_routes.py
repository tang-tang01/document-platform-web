#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""测试路由是否正常工作"""
import requests
import time

base_url = "http://127.0.0.1:5000"
routes = [
    "/",
    "/main",
    "/pdf-to-word",
    "/word-to-pdf",
    "/image-process",
    "/pdf-merge",
    "/pdf-split"
]

print("等待服务器启动...")
time.sleep(3)

print("\n测试路由:")
print("=" * 50)
for route in routes:
    try:
        response = requests.get(base_url + route, timeout=5)
        status = "✓" if response.status_code == 200 else "✗"
        print(f"{status} {route:20s} - 状态码: {response.status_code}")
    except Exception as e:
        print(f"✗ {route:20s} - 错误: {str(e)}")

print("=" * 50)


# PythonAnywhere WSGI配置文件
# 将此文件内容复制到PythonAnywhere的Web标签页 → WSGI configuration file

import sys
import os

# 添加项目路径（请将yourusername替换为您的PythonAnywhere用户名）
# 将project-name替换为您的项目目录名
path = '/home/yourusername/project-name'
if path not in sys.path:
    sys.path.insert(0, path)

# 设置工作目录
os.chdir(path)

# 导入应用
from app import app as application

# 如果需要，可以在这里添加其他配置
if __name__ == "__main__":
    application.run()


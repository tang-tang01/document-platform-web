# 长久免费部署方案推荐

## 🏆 最佳推荐：PythonAnywhere（最稳定，专门为Python设计）

### 为什么推荐？
- ✅ **完全免费**（免费套餐永久可用）
- ✅ **专门为Python设计**，完美支持Flask
- ✅ **不会休眠**，24/7运行
- ✅ **稳定可靠**，已运营多年
- ✅ **简单易用**，Web界面操作
- ⚠️ 限制：免费版只能访问 `yourusername.pythonanywhere.com` 子域名

### 部署步骤：

#### 1. 注册账号
- 访问：https://www.pythonanywhere.com
- 点击 "Sign up for free account"
- 使用邮箱注册（或GitHub登录）

#### 2. 上传项目文件

**方法A：使用Git（推荐）**
```bash
# 在PythonAnywhere的Bash控制台执行
cd ~
git clone https://github.com/您的用户名/项目名.git
cd 项目名
```

**方法B：使用Web界面上传**
- 登录后点击 "Files" 标签
- 点击 "Upload a file" 上传项目文件

#### 3. 创建虚拟环境并安装依赖
```bash
cd ~/项目目录
python3.10 -m venv venv
source venv/bin/activate
pip install --user -r requirements.txt
```

#### 4. 配置Web应用

1. 点击顶部 "Web" 标签
2. 点击 "Add a new web app"
3. 选择 "Manual configuration"
4. 选择 Python 3.10
5. 点击 "Next" → "Next" → "Finish"

#### 5. 配置WSGI文件

在Web标签页找到 "WSGI configuration file"，点击编辑：

```python
import sys
import os

# 添加项目路径
path = '/home/yourusername/项目目录'
if path not in sys.path:
    sys.path.insert(0, path)

# 导入应用
from app import app as application

if __name__ == "__main__":
    application.run()
```

**重要：** 将 `yourusername` 替换为您的PythonAnywhere用户名

#### 6. 配置静态文件

在Web标签页的 "Static files" 部分：
- URL: `/static/`
- Directory: `/home/yourusername/项目目录/static/`

#### 7. 重新加载Web应用

点击绿色的 "Reload" 按钮

#### 8. 访问网站

您的网站地址：`https://yourusername.pythonanywhere.com`

**密码：** `001888`

---

## 🥈 备选方案一：Fly.io（免费额度充足）

### 优点：
- ✅ 免费额度：3个共享CPU，3GB内存，160GB流量/月
- ✅ 性能好，不自动休眠
- ✅ 全球CDN加速
- ⚠️ 需要信用卡验证（但不会扣费）

### 部署步骤：

#### 1. 安装Fly CLI
```bash
# Windows (PowerShell)
iwr https://fly.io/install.ps1 -useb | iex

# macOS/Linux
curl -L https://fly.io/install.sh | sh
```

#### 2. 登录Fly.io
```bash
fly auth login
```

#### 3. 初始化项目
```bash
fly launch
```
按提示配置：
- App name: 输入应用名称
- Region: 选择离您最近的区域
- Postgres/Redis: 选择 No

#### 4. 创建Dockerfile（如果还没有）

创建 `Dockerfile`：
```dockerfile
FROM python:3.10-slim

WORKDIR /app

# 安装系统依赖
RUN apt-get update && apt-get install -y \
    libreoffice \
    poppler-utils \
    && rm -rf /var/lib/apt/lists/*

# 复制依赖文件
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 复制应用文件
COPY . .

# 暴露端口
EXPOSE 8080

# 启动应用
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8080", "--timeout", "120", "app:app"]
```

#### 5. 修改fly.toml端口

编辑 `fly.toml`：
```toml
[env]
  PORT = "8080"

[[services]]
  internal_port = 8080
```

#### 6. 部署
```bash
fly deploy
```

#### 7. 访问网站
```bash
fly open
```

---

## 🥉 备选方案二：自建服务器 + 免费域名（最灵活）

### 使用免费云服务器：

#### 1. Oracle Cloud（永久免费）

**免费资源：**
- 2个AMD CPU，1GB内存
- 100GB存储
- 10TB流量/月
- **永久免费**（只要账户活跃）

**注册步骤：**
1. 访问：https://www.oracle.com/cloud/free/
2. 注册账号（需要信用卡验证，但不会扣费）
3. 创建免费实例（Always Free Eligible）

**部署步骤：**
```bash
# SSH连接到服务器
ssh opc@您的服务器IP

# 更新系统
sudo yum update -y  # CentOS
# 或
sudo apt update && sudo apt upgrade -y  # Ubuntu

# 安装Python和依赖
sudo yum install python3 python3-pip -y
sudo yum install libreoffice poppler-utils -y

# 上传项目并部署（参考DEPLOYMENT_GUIDE.md）
```

#### 2. Google Cloud Platform（免费试用）

**免费额度：**
- $300免费额度（90天）
- 之后可以申请Always Free套餐

#### 3. AWS Free Tier

**免费额度：**
- 12个月免费
- 之后需要付费

---

## 🎯 方案对比

| 方案 | 免费时长 | 稳定性 | 性能 | 难度 | 推荐度 |
|------|---------|--------|------|------|--------|
| **PythonAnywhere** | ⭐⭐⭐⭐⭐ 永久 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Fly.io** | ⭐⭐⭐⭐ 永久（有额度） | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Oracle Cloud** | ⭐⭐⭐⭐⭐ 永久 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Render** | ⭐⭐⭐ 永久（会休眠） | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| **Railway** | ⭐⭐⭐ 永久（有额度） | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |

---

## 🏅 最终推荐

### 最佳选择：PythonAnywhere

**理由：**
1. ✅ **永久免费**，无时间限制
2. ✅ **不会休眠**，24/7运行
3. ✅ **专门为Python设计**，完美支持Flask
4. ✅ **操作简单**，Web界面即可完成
5. ✅ **稳定可靠**，已运营多年
6. ✅ **自动HTTPS**，安全可靠

**唯一限制：**
- 只能使用 `yourusername.pythonanywhere.com` 子域名
- 免费版有CPU和内存限制（但足够运行您的应用）

### 如果PythonAnywhere不满足需求：

**选择Fly.io** - 如果您需要：
- 自定义域名
- 更好的性能
- 全球CDN

**选择Oracle Cloud** - 如果您需要：
- 完全控制服务器
- 自定义配置
- 学习服务器管理

---

## 📝 快速开始（PythonAnywhere）

### 1. 准备项目文件

确保项目包含：
- `app.py`
- `requirements.txt`
- `templates/` 文件夹
- `static/` 文件夹

### 2. 注册并上传

1. 访问 https://www.pythonanywhere.com
2. 注册账号
3. 上传项目文件（或使用Git）

### 3. 一键部署脚本

创建 `deploy_pythonanywhere.sh`：
```bash
#!/bin/bash
echo "部署到PythonAnywhere..."
echo "1. 请在PythonAnywhere的Bash控制台执行以下命令："
echo ""
echo "cd ~"
echo "git clone https://github.com/您的仓库地址.git"
echo "cd 项目目录"
echo "python3.10 -m venv venv"
echo "source venv/bin/activate"
echo "pip install --user -r requirements.txt"
echo ""
echo "2. 然后在Web标签页配置WSGI文件"
echo "3. 配置静态文件路径"
echo "4. 点击Reload"
```

---

## ⚠️ 注意事项

### PythonAnywhere免费版限制：
- CPU时间：每天有限制（但足够正常使用）
- 文件存储：512MB
- 只能访问子域名
- 不能运行长时间任务（但Web请求没问题）

### 如果超出限制：
- 可以升级到付费版（$5/月起）
- 或使用其他免费方案

---

## 🚀 立即开始

**推荐步骤：**

1. **立即注册PythonAnywhere**
   - https://www.pythonanywhere.com
   - 5分钟完成注册

2. **上传项目**
   - 使用Git或Web界面上传

3. **配置Web应用**
   - 按照上面的步骤配置

4. **分享URL**
   - `https://yourusername.pythonanywhere.com`
   - 任何电脑都可以访问！

---

## 💡 提示

- PythonAnywhere是最稳定的免费方案
- 如果只是内部使用，子域名完全够用
- 如果需要自定义域名，可以考虑Fly.io或Oracle Cloud
- 所有方案都支持自动HTTPS，安全可靠

需要我帮您配置PythonAnywhere的部署吗？


# 部署指南 - 让任何电脑都能访问

本指南将帮助您将文档处理平台部署到服务器，使任何电脑都能通过网络访问。

## 方案一：局域网访问（同一网络内的电脑）

### 步骤1：配置应用监听所有网络接口

应用已经配置为 `host='0.0.0.0'`，这意味着它会监听所有网络接口。

### 步骤2：查找服务器IP地址

**Windows:**
```powershell
ipconfig
```
查找 "IPv4 地址"，例如：`192.168.1.100`

**Linux/macOS:**
```bash
ifconfig
# 或
ip addr
```

### 步骤3：配置防火墙

**Windows防火墙:**
1. 打开"Windows Defender 防火墙"
2. 点击"高级设置"
3. 选择"入站规则" → "新建规则"
4. 选择"端口" → "TCP" → 输入端口 `5000`
5. 选择"允许连接"
6. 完成

**Linux (Ubuntu/Debian):**
```bash
sudo ufw allow 5000/tcp
sudo ufw reload
```

**macOS:**
```bash
# 在系统偏好设置 → 安全性与隐私 → 防火墙中允许Python
```

### 步骤4：启动应用

```bash
python app.py
```

### 步骤5：其他电脑访问

在同一网络内的其他电脑，打开浏览器访问：
```
http://服务器IP地址:5000
例如：http://192.168.1.100:5000
```

---

## 方案二：公网访问（任何地方都能访问）

### 选项A：使用内网穿透工具（推荐，简单快速）

#### 1. 使用 ngrok（最简单）

**步骤：**
1. 注册账号：https://ngrok.com/
2. 下载 ngrok：https://ngrok.com/download
3. 解压并运行：
```bash
ngrok http 5000
```
4. 会显示公网地址，例如：`https://abc123.ngrok.io`
5. 任何电脑都可以通过这个地址访问

**优点：** 简单快速，无需配置服务器
**缺点：** 免费版有连接限制，地址会变化

#### 2. 使用 frp（免费，稳定）

**服务器端（有公网IP的电脑）：**
```bash
# 下载frp：https://github.com/fatedier/frp/releases
# 编辑 frps.ini
[common]
bind_port = 7000

# 运行
./frps -c frps.ini
```

**客户端（运行应用的电脑）：**
```bash
# 编辑 frpc.ini
[common]
server_addr = 您的服务器IP
server_port = 7000

[web]
type = tcp
local_ip = 127.0.0.1
local_port = 5000
remote_port = 6000

# 运行
./frpc -c frpc.ini
```

访问：`http://服务器IP:6000`

### 选项B：部署到云服务器（推荐，专业）

#### 1. 选择云服务器

推荐平台：
- **阿里云**：https://www.aliyun.com/
- **腾讯云**：https://cloud.tencent.com/
- **华为云**：https://www.huaweicloud.com/
- **AWS**：https://aws.amazon.com/
- **Vultr/DigitalOcean**：适合海外访问

#### 2. 服务器配置要求

- **操作系统：** Ubuntu 20.04/22.04 LTS（推荐）或 CentOS 7+
- **最低配置：** 1核CPU，2GB内存，20GB硬盘
- **网络：** 公网IP地址

#### 3. 部署步骤

**步骤1：连接服务器**
```bash
ssh root@您的服务器IP
```

**步骤2：安装Python和依赖**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install python3 python3-pip python3-venv -y

# CentOS/RHEL
sudo yum install python3 python3-pip -y
```

**步骤3：上传项目文件**
```bash
# 使用scp上传
scp -r /本地项目路径/* root@服务器IP:/opt/document-platform/

# 或使用git
git clone 您的项目地址
```

**步骤4：安装依赖**
```bash
cd /opt/document-platform
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

**步骤5：安装LibreOffice（Word转PDF）**
```bash
# Ubuntu/Debian
sudo apt install libreoffice -y

# CentOS/RHEL
sudo yum install libreoffice -y
```

**步骤6：配置防火墙**
```bash
# Ubuntu/Debian
sudo ufw allow 5000/tcp
sudo ufw enable

# CentOS/RHEL
sudo firewall-cmd --permanent --add-port=5000/tcp
sudo firewall-cmd --reload
```

**步骤7：使用生产级WSGI服务器（推荐）**

安装Gunicorn：
```bash
pip install gunicorn
```

创建启动脚本 `start.sh`：
```bash
#!/bin/bash
cd /opt/document-platform
source venv/bin/activate
gunicorn -w 4 -b 0.0.0.0:5000 --timeout 120 app:app
```

**步骤8：使用systemd管理服务**

创建服务文件 `/etc/systemd/system/document-platform.service`：
```ini
[Unit]
Description=Document Processing Platform
After=network.target

[Service]
User=root
WorkingDirectory=/opt/document-platform
Environment="PATH=/opt/document-platform/venv/bin"
ExecStart=/opt/document-platform/venv/bin/gunicorn -w 4 -b 0.0.0.0:5000 --timeout 120 app:app
Restart=always

[Install]
WantedBy=multi-user.target
```

启动服务：
```bash
sudo systemctl daemon-reload
sudo systemctl enable document-platform
sudo systemctl start document-platform
sudo systemctl status document-platform
```

**步骤9：配置Nginx反向代理（可选，推荐）**

安装Nginx：
```bash
sudo apt install nginx -y
```

配置 `/etc/nginx/sites-available/document-platform`：
```nginx
server {
    listen 80;
    server_name 您的域名或IP;

    client_max_body_size 50M;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

启用配置：
```bash
sudo ln -s /etc/nginx/sites-available/document-platform /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**步骤10：配置HTTPS（可选，推荐）**

使用Let's Encrypt免费SSL证书：
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d 您的域名
```

---

## 方案三：使用Docker部署（推荐，最简单）

### 步骤1：创建Dockerfile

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
EXPOSE 5000

# 启动应用
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "--timeout", "120", "app:app"]
```

### 步骤2：创建docker-compose.yml

```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "5000:5000"
    volumes:
      - ./templates:/app/templates
      - ./static:/app/static
    environment:
      - FLASK_ENV=production
    restart: always
```

### 步骤3：构建和运行

```bash
docker-compose up -d
```

---

## 快速启动脚本

### Windows启动脚本（start_server.bat）

创建 `start_server.bat`：
```batch
@echo off
echo 正在启动文档处理平台...
echo.
echo 服务器将在以下地址启动：
echo 本地访问: http://127.0.0.1:5000
echo.
echo 请查找您的IP地址（运行 ipconfig），其他电脑访问：
echo http://您的IP:5000
echo.
pause
python app.py
```

### Linux/macOS启动脚本（start_server.sh）

创建 `start_server.sh`：
```bash
#!/bin/bash
echo "正在启动文档处理平台..."
echo ""
echo "服务器将在以下地址启动："
echo "本地访问: http://127.0.0.1:5000"
echo ""
echo "请查找您的IP地址（运行 ifconfig 或 ip addr），其他电脑访问："
echo "http://您的IP:5000"
echo ""
python3 app.py
```

赋予执行权限：
```bash
chmod +x start_server.sh
./start_server.sh
```

---

## 安全建议

1. **修改默认密码**
   - 编辑 `templates/index.html` 和 `app.py`
   - 将密码 `001888` 改为强密码

2. **使用HTTPS**
   - 配置SSL证书（Let's Encrypt免费）
   - 保护数据传输安全

3. **限制访问IP（可选）**
   - 在Nginx中配置IP白名单
   - 或使用防火墙规则

4. **定期更新**
   - 保持Python包和系统更新
   - 关注安全漏洞

---

## 常见问题

### Q: 其他电脑无法访问？
A: 检查：
1. 防火墙是否开放5000端口
2. 服务器IP地址是否正确
3. 是否在同一网络（局域网）或使用公网IP（互联网）

### Q: 转换功能不工作？
A: 确保安装了：
- pdf2docx（PDF转Word）
- LibreOffice（Word转PDF）
- 相关系统依赖

### Q: 如何查看日志？
A: 
```bash
# systemd服务日志
sudo journalctl -u document-platform -f

# Docker日志
docker-compose logs -f
```

### Q: 如何更新应用？
A:
```bash
# 停止服务
sudo systemctl stop document-platform

# 更新代码
git pull  # 或上传新文件

# 重启服务
sudo systemctl start document-platform
```

---

## 推荐配置

**小型团队（<10人）：**
- 方案一：局域网访问
- 或使用ngrok内网穿透

**中型团队（10-100人）：**
- 方案二：云服务器部署
- 使用Gunicorn + Nginx

**大型团队（>100人）：**
- 方案二：云服务器部署
- 使用Docker + Kubernetes
- 配置负载均衡

---

## 技术支持

如有问题，请检查：
1. 服务器日志
2. 防火墙配置
3. 网络连接
4. 依赖安装情况


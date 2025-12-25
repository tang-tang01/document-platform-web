# Netlify替代方案 - Python Flask应用部署

## 为什么Netlify不适合？

Netlify主要用于静态网站托管，不支持直接运行Python Flask后端服务器。Flask应用需要：
- 持续运行的Python进程
- 服务器端处理能力
- 文件上传和处理功能

## 推荐替代平台（类似Netlify，但支持Python）

### 方案一：Render（推荐，最简单，免费）

**优点：**
- 免费套餐可用
- 自动部署（连接GitHub）
- 支持Python/Flask
- 自动HTTPS
- 类似Netlify的使用体验

**部署步骤：**

1. **准备项目**
   - 确保项目已上传到GitHub/GitLab

2. **创建render.yaml配置文件**

   创建 `render.yaml`：
   ```yaml
   services:
     - type: web
       name: document-platform
       runtime: python
       buildCommand: pip install -r requirements.txt
       startCommand: gunicorn -w 4 -b 0.0.0.0:$PORT --timeout 120 app:app
       envVars:
         - key: PYTHON_VERSION
           value: 3.10.0
   ```

3. **修改app.py支持动态端口**

   修改 `app.py` 最后一行：
   ```python
   if __name__ == '__main__':
       import os
       port = int(os.environ.get('PORT', 5000))
       app.run(debug=False, host='0.0.0.0', port=port)
   ```

4. **在Render部署**
   - 访问：https://render.com
   - 注册账号（可用GitHub登录）
   - 点击"New +" → "Web Service"
   - 连接GitHub仓库
   - 选择项目
   - 配置：
     - Name: document-platform
     - Environment: Python 3
     - Build Command: `pip install -r requirements.txt`
     - Start Command: `gunicorn -w 4 -b 0.0.0.0:$PORT --timeout 120 app:app`
   - 点击"Create Web Service"
   - 等待部署完成

5. **访问网站**
   - Render会自动分配一个URL，例如：`https://document-platform.onrender.com`
   - 任何电脑都可以访问这个URL

**注意：** 免费版在15分钟无活动后会休眠，首次访问需要等待几秒唤醒。

---

### 方案二：Railway（推荐，性能好）

**优点：**
- 免费额度充足
- 性能好，不自动休眠
- 支持自动部署
- 简单易用

**部署步骤：**

1. **访问Railway**
   - https://railway.app
   - 使用GitHub登录

2. **创建新项目**
   - 点击"New Project"
   - 选择"Deploy from GitHub repo"
   - 选择您的项目仓库

3. **配置环境变量（如果需要）**
   - 在项目设置中添加环境变量

4. **Railway会自动检测Python项目并部署**

5. **访问网站**
   - Railway会分配一个URL，例如：`https://your-project.up.railway.app`

---

### 方案三：Vercel（需要适配）

**优点：**
- 免费套餐
- 全球CDN
- 自动HTTPS

**限制：**
- 需要将Flask应用适配为Serverless Functions
- 需要修改代码结构

**部署步骤：**

1. **安装Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **创建vercel.json**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "app.py",
         "use": "@vercel/python"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "app.py"
       }
     ]
   }
   ```

3. **修改app.py支持Vercel**
   ```python
   # 在app.py末尾添加
   if __name__ == '__main__':
       app.run()
   ```

4. **部署**
   ```bash
   vercel
   ```

---

### 方案四：Heroku（经典选择）

**优点：**
- 成熟稳定
- 文档完善
- 支持多种语言

**注意：** Heroku免费套餐已停止，需要付费。

**部署步骤：**

1. **安装Heroku CLI**
   - 下载：https://devcenter.heroku.com/articles/heroku-cli

2. **创建Procfile**
   ```
   web: gunicorn app:app
   ```

3. **创建runtime.txt**
   ```
   python-3.10.0
   ```

4. **登录并部署**
   ```bash
   heroku login
   heroku create your-app-name
   git push heroku main
   ```

---

### 方案五：PythonAnywhere（简单直接）

**优点：**
- 专门为Python设计
- 免费套餐可用
- 简单易用

**部署步骤：**

1. **注册账号**
   - https://www.pythonanywhere.com

2. **上传文件**
   - 使用Web界面或Git上传项目

3. **配置Web应用**
   - 在"Web"标签页创建新应用
   - 选择Flask和Python版本
   - 配置WSGI文件

4. **访问网站**
   - 会分配一个URL：`https://yourusername.pythonanywhere.com`

---

## 快速部署推荐（按优先级）

### 最简单：Render
- ✅ 免费
- ✅ 自动部署
- ✅ 类似Netlify体验
- ⚠️ 免费版会休眠

### 性能最好：Railway
- ✅ 免费额度充足
- ✅ 不自动休眠
- ✅ 性能好
- ⚠️ 需要信用卡（免费额度）

### 最专业：云服务器（阿里云/腾讯云）
- ✅ 完全控制
- ✅ 性能最好
- ✅ 无限制
- ⚠️ 需要付费（约50-200元/月）

---

## 修改代码以支持云平台部署

需要修改 `app.py` 以支持动态端口：

```python
if __name__ == '__main__':
    import os
    # 支持云平台的动态端口
    port = int(os.environ.get('PORT', 5000))
    # 生产环境关闭debug模式
    debug = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    app.run(debug=debug, host='0.0.0.0', port=port)
```

同时需要添加 `requirements.txt` 中的生产服务器：

```
gunicorn>=20.1.0
```

---

## 推荐配置

**个人/小团队使用：**
- **Render** 或 **Railway**（免费，简单）

**企业/生产环境：**
- **云服务器**（阿里云/腾讯云）+ Gunicorn + Nginx

**快速测试：**
- **PythonAnywhere**（免费，快速）

---

## 下一步

1. 选择平台（推荐Render或Railway）
2. 将代码上传到GitHub
3. 按照对应平台的部署步骤操作
4. 配置环境变量和依赖
5. 部署完成，分享URL给团队成员

需要我帮您配置具体的部署文件吗？


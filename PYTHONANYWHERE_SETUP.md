# PythonAnywhere 详细部署指南

## 📋 部署前准备清单

✅ 确保以下文件存在：
- [x] app.py
- [x] requirements.txt
- [x] templates/ 文件夹
- [x] static/ 文件夹
- [x] pythonanywhere_wsgi.py（WSGI配置模板）

---

## 🚀 详细部署步骤

### 第一步：注册PythonAnywhere账号

1. **访问网站**
   - 打开：https://www.pythonanywhere.com
   - 点击右上角 "Sign up for free account"

2. **选择注册方式**
   - 方式1：使用邮箱注册
   - 方式2：使用GitHub账号登录（推荐，更方便）

3. **完成注册**
   - 验证邮箱（如果使用邮箱注册）
   - 登录账号

---

### 第二步：准备项目文件

#### 选项A：使用Git上传（推荐）

**在本地执行：**

1. **初始化Git仓库（如果还没有）**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **上传到GitHub**
   - 在GitHub创建新仓库
   - 执行：
   ```bash
   git remote add origin https://github.com/您的用户名/项目名.git
   git branch -M main
   git push -u origin main
   ```

**在PythonAnywhere执行：**

1. 点击顶部 "Dashboard" → "Bash"（打开命令行）
2. 执行：
   ```bash
   cd ~
   git clone https://github.com/您的用户名/项目名.git
   cd 项目名
   ```

#### 选项B：手动上传文件

1. **创建项目目录**
   - 点击顶部 "Files" 标签
   - 导航到 `/home/yourusername/`
   - 点击 "New directory"
   - 输入目录名：`document-platform`
   - 点击创建

2. **上传文件**
   - 进入刚创建的目录
   - 点击 "Upload a file"
   - 逐个上传以下文件：
     - `app.py`
     - `requirements.txt`
     - `pythonanywhere_wsgi.py`
     - `templates/` 文件夹（需要压缩后上传，然后解压）
     - `static/` 文件夹（需要压缩后上传，然后解压）

---

### 第三步：安装Python依赖

1. **打开Bash控制台**
   - 点击顶部 "Dashboard" → "Bash"

2. **进入项目目录**
   ```bash
   cd ~/document-platform
   # 或者您的项目目录名
   ```

3. **创建虚拟环境**
   ```bash
   python3.10 -m venv venv
   ```

4. **激活虚拟环境**
   ```bash
   source venv/bin/activate
   ```

5. **安装依赖**
   ```bash
   pip install --user -r requirements.txt
   ```

6. **安装高质量转换库（可选但推荐）**
   ```bash
   pip install --user pdf2docx
   # docx2pdf在Linux上不支持，可以跳过
   ```

7. **安装LibreOffice（Word转PDF需要）**
   ```bash
   sudo apt-get update
   sudo apt-get install -y libreoffice poppler-utils
   ```

---

### 第四步：创建Web应用

1. **点击顶部 "Web" 标签**

2. **创建新Web应用**
   - 点击 "Add a new web app"
   - 如果是第一次，会提示创建域名，选择免费的：`yourusername.pythonanywhere.com`
   - 点击 "Next"

3. **选择配置方式**
   - 选择 "Manual configuration"
   - 点击 "Next"

4. **选择Python版本**
   - 选择 "Python 3.10"
   - 点击 "Next"

5. **完成创建**
   - 点击 "Finish"

---

### 第五步：配置WSGI文件

1. **找到WSGI配置文件**
   - 在Web标签页，找到 "WSGI configuration file"
   - 点击文件名（通常是 `/var/www/yourusername_pythonanywhere_com_wsgi.py`）

2. **编辑WSGI文件**
   - 删除所有现有内容
   - 复制以下代码：

```python
# +++++++++++ FLASK +++++++++++
# Flask应用配置

import sys
import os

# 添加项目路径（重要：修改为您的实际路径）
project_home = '/home/yourusername/document-platform'
if project_home not in sys.path:
    sys.path.insert(0, project_home)

# 设置工作目录
os.chdir(project_home)

# 导入Flask应用
from app import app as application

# 如果需要调试，取消下面的注释
# application.debug = True
```

3. **修改路径**
   - 将 `yourusername` 替换为您的PythonAnywhere用户名
   - 将 `document-platform` 替换为您的项目目录名

4. **保存文件**
   - 点击 "Save" 按钮

---

### 第六步：配置静态文件

1. **在Web标签页找到 "Static files" 部分**

2. **添加静态文件映射**
   - 在 "URL" 输入框输入：`/static/`
   - 在 "Directory" 输入框输入：`/home/yourusername/document-platform/static/`
   - **重要：** 将 `yourusername` 和 `document-platform` 替换为实际值
   - 点击绿色的加号按钮

3. **验证配置**
   - 应该能看到一行：
   ```
   /static/ → /home/yourusername/document-platform/static/
   ```

---

### 第七步：重新加载Web应用

1. **点击绿色的 "Reload" 按钮**
   - 等待几秒钟
   - 页面会显示 "Reloading..."

2. **检查状态**
   - 如果看到绿色的 "Your web app is reloaded"，说明成功
   - 如果有错误，查看 "Error log" 标签页

---

### 第八步：访问网站

1. **获取网站地址**
   - 在Web标签页顶部可以看到：
   - `https://yourusername.pythonanywhere.com`

2. **测试访问**
   - 打开浏览器
   - 访问：`https://yourusername.pythonanywhere.com`
   - 应该能看到登录页面

3. **登录测试**
   - 输入密码：`001888`
   - 应该能进入主功能页面

---

## 🔍 故障排除

### 问题1：网站显示 "Internal Server Error"

**解决方法：**
1. 点击Web标签页的 "Error log"
2. 查看错误信息
3. 常见问题：
   - WSGI文件路径错误 → 检查路径是否正确
   - 缺少依赖 → 在Bash执行 `pip install --user -r requirements.txt`
   - 导入错误 → 检查app.py是否有语法错误

### 问题2：静态文件（CSS/JS）无法加载

**解决方法：**
1. 检查静态文件路径配置是否正确
2. 确保static文件夹已上传
3. 检查文件权限：
   ```bash
   chmod -R 755 ~/document-platform/static
   ```

### 问题3：转换功能不工作

**解决方法：**
1. 检查是否安装了pdf2docx：
   ```bash
   pip install --user pdf2docx
   ```
2. 检查是否安装了LibreOffice：
   ```bash
   which libreoffice
   ```
3. 查看Error log了解具体错误

### 问题4：无法上传文件

**解决方法：**
1. 检查文件大小限制（免费版有512MB限制）
2. 检查app.py中的文件大小限制设置
3. 确保临时目录有写入权限

---

## 📝 重要提示

### 1. 路径说明
- 您的用户名：登录后右上角显示
- 项目路径：通常是 `/home/yourusername/document-platform`
- 在Files标签页可以查看完整路径

### 2. 文件权限
如果遇到权限问题，执行：
```bash
chmod -R 755 ~/document-platform
```

### 3. 更新代码
**如果使用Git：**
```bash
cd ~/document-platform
git pull
# 然后点击Web标签页的Reload按钮
```

**如果手动上传：**
- 重新上传修改的文件
- 点击Reload按钮

### 4. 查看日志
- **Web应用日志：** Web标签页 → Error log
- **Bash日志：** Dashboard → Bash

---

## ✅ 部署完成检查清单

- [ ] PythonAnywhere账号已注册
- [ ] 项目文件已上传
- [ ] 依赖已安装（requirements.txt）
- [ ] pdf2docx已安装（可选）
- [ ] LibreOffice已安装（Word转PDF需要）
- [ ] Web应用已创建
- [ ] WSGI文件已配置
- [ ] 静态文件路径已配置
- [ ] Web应用已重新加载
- [ ] 网站可以访问
- [ ] 登录功能正常
- [ ] 转换功能测试通过

---

## 🎉 完成！

部署完成后，您的网站地址是：
**`https://yourusername.pythonanywhere.com`**

任何电脑都可以通过这个地址访问您的文档处理平台！

---

## 📞 需要帮助？

如果遇到问题：
1. 查看PythonAnywhere帮助文档：https://help.pythonanywhere.com/
2. 查看Error log了解具体错误
3. 检查Bash控制台的输出信息


# PythonAnywhere 快速部署指南（10分钟完成）

## 🎯 目标
将文档处理平台部署到PythonAnywhere，让任何电脑都能通过 `https://yourusername.pythonanywhere.com` 访问

---

## 📝 第一步：注册账号（2分钟）

1. 访问：**https://www.pythonanywhere.com**
2. 点击右上角 **"Sign up for free account"**
3. 使用GitHub登录（推荐）或邮箱注册
4. 完成注册并登录

**记住您的用户名**（登录后右上角显示）

---

## 📤 第二步：上传项目（3分钟）

### 方法1：使用Git（推荐）

**在本地电脑执行：**
```bash
# 如果还没有Git仓库，先创建
git init
git add .
git commit -m "Ready for deployment"

# 上传到GitHub（如果没有账号，先注册：https://github.com）
# 在GitHub创建新仓库，然后执行：
git remote add origin https://github.com/您的用户名/项目名.git
git branch -M main
git push -u origin main
```

**在PythonAnywhere执行：**
1. 登录后，点击顶部 **"Dashboard"** → **"Bash"**
2. 执行：
```bash
cd ~
git clone https://github.com/您的用户名/项目名.git
cd 项目名
pwd  # 记住这个路径，后面要用
```

### 方法2：手动上传

1. 点击顶部 **"Files"** 标签
2. 导航到 `/home/yourusername/`
3. 点击 **"New directory"**，创建文件夹：`document-platform`
4. 进入文件夹，点击 **"Upload a file"**
5. 上传以下文件：
   - `app.py`
   - `requirements.txt`
   - `templates/` 文件夹（需要压缩为zip后上传，然后在Bash解压）
   - `static/` 文件夹（需要压缩为zip后上传，然后在Bash解压）

**记住项目路径**：`/home/yourusername/document-platform`

---

## 🔧 第三步：安装依赖（2分钟）

在 **Bash控制台** 执行：

```bash
# 进入项目目录（替换为您的实际路径）
cd ~/document-platform  # 或您的项目目录名

# 创建虚拟环境
python3.10 -m venv venv

# 激活虚拟环境
source venv/bin/activate

# 安装依赖
pip install --user -r requirements.txt

# 安装高质量转换库（重要！）
pip install --user pdf2docx

# 安装LibreOffice（Word转PDF需要）
sudo apt-get update
sudo apt-get install -y libreoffice poppler-utils
```

---

## 🌐 第四步：创建Web应用（1分钟）

1. 点击顶部 **"Web"** 标签
2. 点击 **"Add a new web app"**
3. 选择域名：`yourusername.pythonanywhere.com`（免费）
4. 点击 **"Next"**
5. 选择 **"Manual configuration"**
6. 选择 **"Python 3.10"**
7. 点击 **"Next"** → **"Finish"**

---

## ⚙️ 第五步：配置WSGI文件（2分钟）

1. 在Web标签页，找到 **"WSGI configuration file"**
2. 点击文件名打开编辑器
3. **删除所有内容**，复制粘贴以下代码：

```python
import sys
import os

# ===== 重要：修改下面的路径为您的实际路径 =====
# 将 yourusername 替换为您的PythonAnywhere用户名
# 将 document-platform 替换为您的项目目录名
project_home = '/home/yourusername/document-platform'

if project_home not in sys.path:
    sys.path.insert(0, project_home)

os.chdir(project_home)

from app import app as application
```

4. **修改路径**：
   - 将 `yourusername` 替换为您的用户名
   - 将 `document-platform` 替换为您的项目目录名
5. 点击 **"Save"** 保存

---

## 📁 第六步：配置静态文件（30秒）

1. 在Web标签页，找到 **"Static files"** 部分
2. 在 **"URL"** 输入：`/static/`
3. 在 **"Directory"** 输入：`/home/yourusername/document-platform/static/`
   - **重要**：替换 `yourusername` 和 `document-platform` 为实际值
4. 点击绿色的 **"+"** 按钮添加

---

## 🔄 第七步：重新加载（10秒）

1. 点击绿色的 **"Reload"** 按钮
2. 等待几秒钟
3. 看到 **"Your web app is reloaded"** 表示成功

---

## ✅ 第八步：测试访问

1. 在Web标签页顶部可以看到您的网站地址：
   **`https://yourusername.pythonanywhere.com`**

2. 打开浏览器访问这个地址

3. 应该能看到登录页面

4. 输入密码：`001888`

5. 测试转换功能是否正常

---

## 🐛 常见问题解决

### ❌ 网站显示 "Internal Server Error"

**解决步骤：**
1. 点击Web标签页的 **"Error log"**
2. 查看错误信息
3. 常见问题：
   - **路径错误**：检查WSGI文件中的路径是否正确
   - **缺少模块**：在Bash执行 `pip install --user 模块名`
   - **导入错误**：检查app.py是否有语法错误

### ❌ CSS/JS文件无法加载

**解决方法：**
1. 检查静态文件路径配置是否正确
2. 确保static文件夹已上传
3. 在Bash执行：
   ```bash
   chmod -R 755 ~/document-platform/static
   ```

### ❌ 转换功能报错

**解决方法：**
1. 确保安装了pdf2docx：
   ```bash
   pip install --user pdf2docx
   ```
2. 确保安装了LibreOffice：
   ```bash
   which libreoffice
   # 如果没有，执行：
   sudo apt-get install -y libreoffice
   ```

### ❌ 文件上传失败

**解决方法：**
1. 检查文件大小（免费版限制512MB）
2. 检查临时目录权限
3. 查看Error log了解具体错误

---

## 📋 部署检查清单

完成以下检查：

- [ ] ✅ PythonAnywhere账号已注册
- [ ] ✅ 项目文件已上传（app.py, requirements.txt, templates/, static/）
- [ ] ✅ 依赖已安装（pip install --user -r requirements.txt）
- [ ] ✅ pdf2docx已安装（pip install --user pdf2docx）
- [ ] ✅ LibreOffice已安装（sudo apt-get install -y libreoffice）
- [ ] ✅ Web应用已创建
- [ ] ✅ WSGI文件已配置（路径正确）
- [ ] ✅ 静态文件路径已配置
- [ ] ✅ Web应用已重新加载
- [ ] ✅ 网站可以访问（显示登录页面）
- [ ] ✅ 登录功能正常（密码：001888）
- [ ] ✅ PDF转Word功能测试通过
- [ ] ✅ Word转PDF功能测试通过

---

## 🎉 完成！

部署成功后，您的网站地址是：
**`https://yourusername.pythonanywhere.com`**

### 分享给团队成员：
1. 告诉他们网站地址
2. 告诉他们登录密码：`001888`
3. 任何电脑都可以访问！

---

## 🔄 更新代码

**如果使用Git：**
```bash
cd ~/document-platform
git pull
# 然后在Web标签页点击Reload按钮
```

**如果手动上传：**
- 重新上传修改的文件
- 在Web标签页点击Reload按钮

---

## 💡 提示

- **查看日志**：Web标签页 → Error log
- **查看Bash输出**：Dashboard → Bash
- **修改密码**：编辑 `templates/index.html` 和 `app.py` 中的密码
- **性能优化**：免费版有CPU限制，但足够正常使用

---

需要帮助？查看详细文档：`PYTHONANYWHERE_SETUP.md`


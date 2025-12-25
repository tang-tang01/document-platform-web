# 快速开始 - PythonAnywhere部署（5分钟完成）

## 🎯 最简单、最稳定的免费方案

### 步骤1：注册账号（1分钟）

1. 访问：https://www.pythonanywhere.com
2. 点击右上角 "Sign up for free account"
3. 使用邮箱注册（或GitHub登录）
4. 验证邮箱

### 步骤2：上传项目（2分钟）

**方法A：使用Git（推荐）**

1. 将项目上传到GitHub（如果还没有）
2. 在PythonAnywhere点击 "Dashboard" → "Bash"
3. 执行：
```bash
cd ~
git clone https://github.com/您的用户名/项目名.git
cd 项目名
```

**方法B：使用Web界面上传**

1. 点击顶部 "Files" 标签
2. 导航到 `/home/yourusername/`
3. 点击 "New directory" 创建项目文件夹
4. 进入文件夹，点击 "Upload a file" 上传所有项目文件

### 步骤3：安装依赖（1分钟）

在Bash控制台执行：
```bash
cd ~/项目目录名
python3.10 -m venv venv
source venv/bin/activate
pip install --user -r requirements.txt
```

### 步骤4：配置Web应用（1分钟）

1. 点击顶部 "Web" 标签
2. 点击 "Add a new web app"
3. 选择 "Manual configuration"
4. 选择 Python 3.10
5. 点击 "Next" → "Next" → "Finish"

### 步骤5：配置WSGI文件（1分钟）

1. 在Web标签页找到 "WSGI configuration file"
2. 点击编辑
3. 删除所有内容，复制以下代码：

```python
import sys
import os

# 修改这里的路径为您的项目路径
path = '/home/yourusername/项目目录名'
if path not in sys.path:
    sys.path.insert(0, path)

os.chdir(path)

from app import app as application
```

**重要：** 将 `yourusername` 和 `项目目录名` 替换为实际值

### 步骤6：配置静态文件（30秒）

在Web标签页的 "Static files" 部分：
- 点击 "Enter URL"
- URL: `/static/`
- Directory: `/home/yourusername/项目目录名/static/`
- 点击绿色加号添加

### 步骤7：重新加载（10秒）

点击绿色的 "Reload" 按钮

### 步骤8：访问网站！

您的网站地址：`https://yourusername.pythonanywhere.com`

**登录密码：** `001888`

---

## ✅ 完成！

现在任何电脑都可以通过 `https://yourusername.pythonanywhere.com` 访问您的网站了！

## 🔧 常见问题

**Q: 如何找到我的用户名？**
A: 登录后，右上角显示的就是您的用户名

**Q: 如何找到项目目录路径？**
A: 在Files标签页，导航到您的项目文件夹，路径会显示在顶部

**Q: 网站无法访问？**
A: 检查：
1. WSGI文件路径是否正确
2. 静态文件路径是否正确
3. 是否点击了Reload按钮
4. 查看Web标签页的Error log

**Q: 如何更新代码？**
A: 
- 如果使用Git：在Bash执行 `git pull`
- 如果手动上传：重新上传文件
- 然后点击Reload按钮

---

## 📞 需要帮助？

如果遇到问题，可以：
1. 查看PythonAnywhere的文档：https://help.pythonanywhere.com/
2. 查看Error log（Web标签页）
3. 检查Bash控制台的错误信息


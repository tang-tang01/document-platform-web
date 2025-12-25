# GitHub上传完整操作指南

## 📋 方案选择

**方案A：安装Git后使用命令行（推荐，更专业）**
**方案B：使用GitHub Desktop图形界面（简单，适合新手）**
**方案C：手动上传文件（最简单，但需要逐个上传）**

---

## 🎯 方案A：使用Git命令行（推荐）

### 第一步：安装Git

1. **下载Git**
   - 访问：https://git-scm.com/download/win
   - 下载Windows版本
   - 运行安装程序

2. **安装选项**
   - 一路点击"Next"使用默认设置即可
   - 安装完成后重启终端

3. **验证安装**
   打开新的PowerShell或CMD，执行：
   ```bash
   git --version
   ```
   应该显示Git版本号

### 第二步：在GitHub创建仓库

1. **登录GitHub**
   - 访问：https://github.com
   - 登录您的账号

2. **创建新仓库**
   - 点击右上角 **"+"** → **"New repository"**
   - Repository name: `document-platform`
   - Description: `全能文档处理平台`
   - 选择 **Public** 或 **Private**
   - **不要**勾选 "Initialize this repository with a README"
   - 点击 **"Create repository"**

3. **复制仓库地址**
   创建后，复制显示的HTTPS地址，例如：
   ```
   https://github.com/您的用户名/document-platform.git
   ```

### 第三步：在本地准备项目

1. **打开项目目录**
   在PowerShell中执行：
   ```bash
   cd C:\Users\Lenovo\Desktop\cursor\09
   ```

2. **初始化Git仓库**
   ```bash
   git init
   ```

3. **配置Git用户信息（首次使用）**
   ```bash
   git config --global user.name "您的GitHub用户名"
   git config --global user.email "您的GitHub邮箱"
   ```

4. **添加所有文件**
   ```bash
   git add .
   ```

5. **创建第一次提交**
   ```bash
   git commit -m "Initial commit: 全能文档处理平台"
   ```

### 第四步：连接到GitHub

1. **添加远程仓库**
   ```bash
   git remote add origin https://github.com/您的用户名/document-platform.git
   ```
   **重要：** 替换 `您的用户名` 和 `document-platform` 为实际值

2. **上传到GitHub**
   ```bash
   git branch -M main
   git push -u origin main
   ```

3. **如果提示输入用户名和密码**
   - 用户名：您的GitHub用户名
   - 密码：需要使用 **Personal Access Token**（见下方说明）

### 第五步：创建Personal Access Token

如果Git提示需要密码：

1. **创建Token**
   - 登录GitHub
   - 点击头像 → **Settings**
   - 左侧最下方 → **Developer settings**
   - **Personal access tokens** → **Tokens (classic)**
   - **Generate new token** → **Generate new token (classic)**
   - Note: `Document Platform`
   - Expiration: 选择 `No expiration` 或 `90 days`
   - 勾选 **`repo`** 权限
   - 点击 **Generate token**
   - **立即复制Token**（只显示一次！）

2. **使用Token上传**
   ```bash
   git push -u origin main
   ```
   当提示输入密码时，**粘贴Token**（不是GitHub密码）

---

## 🖥️ 方案B：使用GitHub Desktop（最简单）

### 第一步：下载GitHub Desktop

1. 访问：https://desktop.github.com/
2. 下载并安装GitHub Desktop

### 第二步：登录GitHub

1. 打开GitHub Desktop
2. 点击 **"Sign in to GitHub.com"**
3. 使用浏览器登录并授权

### 第三步：创建仓库

1. 点击 **"File"** → **"New Repository"**
2. 填写：
   - Name: `document-platform`
   - Local path: `C:\Users\Lenovo\Desktop\cursor\09`
   - 勾选 **"Initialize this repository with a README"**（可选）
3. 点击 **"Create Repository"**

### 第四步：上传到GitHub

1. 在GitHub Desktop中，您会看到所有文件
2. 在左下角填写提交信息：`Initial commit: 全能文档处理平台`
3. 点击 **"Commit to main"**
4. 点击右上角 **"Publish repository"**
5. 取消勾选 **"Keep this code private"**（如果要公开）
6. 点击 **"Publish repository"**

### 完成！

代码已上传到GitHub，可以在GitHub网站查看。

---

## 📁 方案C：手动上传（最简单但繁琐）

如果不想安装Git，可以手动上传：

### 第一步：压缩项目文件

1. 在项目目录 `C:\Users\Lenovo\Desktop\cursor\09` 右键
2. 选择 **"发送到"** → **"压缩(zipped)文件夹"**
3. 会创建一个zip文件

### 第二步：在GitHub创建仓库

1. 登录GitHub
2. 创建新仓库（参考方案A的第二步）

### 第三步：上传文件

1. 在GitHub仓库页面，点击 **"uploading an existing file"**
2. 将zip文件拖拽到页面
3. 或者点击 **"choose your files"** 选择文件
4. 在底部填写提交信息：`Initial commit`
5. 点击 **"Commit changes"**

### 第四步：解压文件（在PythonAnywhere）

由于上传的是zip文件，在PythonAnywhere需要解压：

```bash
cd ~/document-platform
unzip 文件名.zip
```

---

## ✅ 验证上传成功

无论使用哪种方法，上传后：

1. 刷新GitHub仓库页面
2. 应该能看到：
   - ✅ app.py
   - ✅ requirements.txt
   - ✅ templates/ 文件夹
   - ✅ static/ 文件夹
   - ✅ README.md
   - ✅ 其他配置文件

---

## 🎯 推荐操作流程

**最简单的方式：**

1. **安装GitHub Desktop**（方案B）
   - 下载：https://desktop.github.com/
   - 安装并登录
   - 创建仓库并上传

2. **或者使用Git命令行**（方案A）
   - 安装Git
   - 按照上面的步骤操作

---

## 📝 完整命令示例

假设您的GitHub用户名是 `zhangsan`，仓库名是 `document-platform`：

```bash
# 1. 进入项目目录
cd C:\Users\Lenovo\Desktop\cursor\09

# 2. 初始化Git
git init

# 3. 配置用户信息（首次使用）
git config --global user.name "zhangsan"
git config --global user.email "zhangsan@example.com"

# 4. 添加所有文件
git add .

# 5. 提交
git commit -m "Initial commit: 全能文档处理平台"

# 6. 添加远程仓库
git remote add origin https://github.com/zhangsan/document-platform.git

# 7. 上传
git branch -M main
git push -u origin main
```

---

## 🐛 常见问题

### Q: 提示 "git不是内部或外部命令"
A: Git未安装，请先安装Git（方案A第一步）

### Q: 提示 "remote origin already exists"
A: 执行 `git remote remove origin` 然后重新添加

### Q: 提示需要认证
A: 使用Personal Access Token而不是密码

### Q: 文件太多上传慢
A: 正常现象，等待完成即可

---

## 🚀 下一步

上传成功后，就可以在PythonAnywhere部署了：

1. 登录PythonAnywhere
2. 打开Bash
3. 执行：
   ```bash
   cd ~
   git clone https://github.com/您的用户名/document-platform.git
   cd document-platform
   ```
4. 按照 `PYTHONANYWHERE_快速部署.md` 继续操作

---

需要我帮您选择哪种方法，或者协助执行命令吗？


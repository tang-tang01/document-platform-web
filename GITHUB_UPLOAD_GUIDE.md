# GitHub上传详细指南

## 📋 前提条件
- ✅ 已注册GitHub账号
- ✅ 已安装Git（如果没有，下载：https://git-scm.com/downloads）

---

## 🚀 第一步：在GitHub创建仓库

### 步骤1：登录GitHub
1. 访问：https://github.com
2. 登录您的账号

### 步骤2：创建新仓库
1. 点击右上角的 **"+"** 图标
2. 选择 **"New repository"**

### 步骤3：配置仓库
- **Repository name**: `document-platform`（或您喜欢的名称）
- **Description**: `全能文档处理平台`（可选）
- **Visibility**: 选择 **Public**（公开）或 **Private**（私有）
- **不要**勾选 "Initialize this repository with a README"（因为本地已有文件）
- 点击 **"Create repository"**

### 步骤4：复制仓库地址
创建成功后，GitHub会显示仓库地址，类似：
```
https://github.com/您的用户名/document-platform.git
```
**复制这个地址，后面要用！**

---

## 💻 第二步：在本地准备Git仓库

### 步骤1：检查Git是否已初始化

在项目目录打开终端（PowerShell或CMD），执行：

```bash
cd C:\Users\Lenovo\Desktop\cursor\09
git status
```

**情况A：如果显示 "fatal: not a git repository"**
- 说明还没有初始化Git，继续下一步

**情况B：如果显示文件列表**
- 说明已经初始化，可以跳过初始化步骤

### 步骤2：初始化Git仓库（如果还没有）

```bash
git init
```

### 步骤3：配置Git用户信息（首次使用需要）

```bash
git config --global user.name "您的GitHub用户名"
git config --global user.email "您的GitHub邮箱"
```

### 步骤4：添加所有文件到Git

```bash
git add .
```

### 步骤5：创建第一次提交

```bash
git commit -m "Initial commit: 全能文档处理平台"
```

---

## 📤 第三步：连接到GitHub并上传

### 步骤1：添加远程仓库

```bash
git remote add origin https://github.com/您的用户名/仓库名.git
```

**重要：** 将 `您的用户名` 和 `仓库名` 替换为实际值

例如：
```bash
git remote add origin https://github.com/zhangsan/document-platform.git
```

### 步骤2：验证远程仓库

```bash
git remote -v
```

应该显示：
```
origin  https://github.com/您的用户名/仓库名.git (fetch)
origin  https://github.com/您的用户名/仓库名.git (push)
```

### 步骤3：上传到GitHub

```bash
git branch -M main
git push -u origin main
```

**如果提示输入用户名和密码：**
- 用户名：您的GitHub用户名
- 密码：**不是GitHub登录密码**，而是需要使用 **Personal Access Token**

---

## 🔑 第四步：创建Personal Access Token（如果需要）

如果Git提示需要密码，需要创建Token：

### 步骤1：创建Token
1. 登录GitHub
2. 点击右上角头像 → **"Settings"**
3. 左侧菜单最下方 → **"Developer settings"**
4. 点击 **"Personal access tokens"** → **"Tokens (classic)"**
5. 点击 **"Generate new token"** → **"Generate new token (classic)"**
6. 填写：
   - **Note**: `Document Platform Upload`
   - **Expiration**: 选择过期时间（建议90天或No expiration）
   - **Select scopes**: 勾选 **`repo`**（完整仓库权限）
7. 点击 **"Generate token"**
8. **立即复制Token**（只显示一次！）

### 步骤2：使用Token上传

```bash
git push -u origin main
```

当提示输入密码时，**粘贴Token**（不是GitHub密码）

---

## ✅ 第五步：验证上传成功

1. 刷新GitHub仓库页面
2. 应该能看到所有项目文件：
   - app.py
   - requirements.txt
   - templates/
   - static/
   - 等等

---

## 🔄 后续更新代码

如果修改了代码，需要更新到GitHub：

```bash
# 1. 查看修改的文件
git status

# 2. 添加修改的文件
git add .

# 3. 提交修改
git commit -m "描述您的修改内容"

# 4. 上传到GitHub
git push
```

---

## 🐛 常见问题解决

### 问题1：提示 "remote origin already exists"

**解决方法：**
```bash
# 删除现有的远程仓库
git remote remove origin

# 重新添加
git remote add origin https://github.com/您的用户名/仓库名.git
```

### 问题2：提示 "failed to push some refs"

**解决方法：**
```bash
# 先拉取远程代码
git pull origin main --allow-unrelated-histories

# 解决冲突后，再推送
git push -u origin main
```

### 问题3：提示需要认证

**解决方法：**
- 使用Personal Access Token而不是密码
- 或者配置SSH密钥（更安全）

### 问题4：文件太大上传失败

**解决方法：**
- 检查 `.gitignore` 文件是否正确
- 确保 `Lib/`、`__pycache__/` 等文件夹被忽略
- 如果文件确实很大，考虑使用Git LFS

---

## 📝 完整操作示例

假设您的GitHub用户名是 `zhangsan`，仓库名是 `document-platform`：

```bash
# 1. 进入项目目录
cd C:\Users\Lenovo\Desktop\cursor\09

# 2. 初始化Git（如果还没有）
git init

# 3. 配置用户信息（首次使用）
git config --global user.name "zhangsan"
git config --global user.email "zhangsan@example.com"

# 4. 添加文件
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

## ✅ 上传完成检查

上传成功后，在GitHub仓库页面应该能看到：
- ✅ app.py
- ✅ requirements.txt
- ✅ templates/ 文件夹
- ✅ static/ 文件夹
- ✅ README.md
- ✅ 其他配置文件

---

## 🎯 下一步：在PythonAnywhere部署

上传到GitHub后，就可以在PythonAnywhere上部署了：

1. 登录PythonAnywhere
2. 打开Bash控制台
3. 执行：
```bash
cd ~
git clone https://github.com/您的用户名/仓库名.git
cd 仓库名
```

然后按照 `PYTHONANYWHERE_快速部署.md` 继续操作。

---

需要我帮您执行这些命令吗？


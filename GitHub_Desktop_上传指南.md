# GitHub Desktop 上传文件完整指南

## 📋 当前问题
GitHub仓库中只有 `README.md`，缺少 `app.py`、`templates/`、`static/` 等核心文件。

## ✅ 解决步骤

### 步骤1：打开 GitHub Desktop 并添加本地仓库

1. **打开 GitHub Desktop**
2. **点击 "File" → "Add Local Repository"**
3. **点击 "Choose..." 按钮**
4. **选择项目文件夹**：`C:\Users\Lenovo\Desktop\cursor\09`
5. **点击 "Add repository"**

### 步骤2：检查文件是否显示

在 GitHub Desktop 左侧应该看到：
- ✅ `app.py`
- ✅ `requirements.txt`
- ✅ `templates/` 文件夹（包含所有HTML文件）
- ✅ `static/` 文件夹（包含css和js文件夹）
- ✅ `README.md`
- ✅ 其他配置文件

**如果看不到文件：**
- 点击 "Repository" → "Show in Explorer" 确认文件位置
- 检查文件是否真的存在于该目录

### 步骤3：提交所有文件

1. **在左下角填写提交信息**：
   ```
   Add all project files: app.py, templates, static, requirements.txt
   ```

2. **确保所有文件都被勾选**（左侧有复选框）

3. **点击 "Commit to main"** 按钮

### 步骤4：连接到远程仓库

1. **点击 "Repository" → "Repository settings"**
2. **点击 "Remote" 标签**
3. **检查或设置远程仓库URL**：
   - 如果已有 origin，点击 "Edit"
   - 如果还没有，点击 "Add remote"
   - URL设置为：`https://github.com/tang-tang01/document-platform.git`
4. **点击 "Save"**

### 步骤5：推送到 GitHub

1. **点击右上角的 "Push origin"** 按钮
   - 如果显示 "Publish branch"，点击它
   - 如果显示 "Push origin"，点击它

2. **等待上传完成**（会显示进度）

### 步骤6：验证上传成功

1. **打开浏览器**，访问：https://github.com/tang-tang01/document-platform
2. **刷新页面**，应该能看到：
   - ✅ `app.py`
   - ✅ `requirements.txt`
   - ✅ `templates/` 文件夹
   - ✅ `static/` 文件夹
   - ✅ 其他项目文件

## 🐛 常见问题解决

### 问题1：文件显示为灰色（被忽略）

**解决方法：**
- 检查 `.gitignore` 文件
- 确保 `app.py`、`templates/`、`static/` 没有被忽略
- 如果被忽略，可以手动取消勾选忽略规则

### 问题2：提示 "Nothing to commit"

**可能原因：**
- 文件已经提交但未推送
- **解决方法：** 直接点击 "Push origin"

### 问题3：提示需要认证

**解决方法：**
- 点击 "File" → "Options" → "Accounts"
- 重新登录 GitHub 账号

### 问题4：提示 "Repository not found"

**解决方法：**
- 确认仓库地址正确：`https://github.com/tang-tang01/document-platform.git`
- 确认您有该仓库的写入权限

## ✅ 完成后的下一步

文件上传成功后，在 PythonAnywhere 执行：

```bash
cd ~/document-platform
git pull
ls -la  # 检查文件是否已下载
```

然后继续配置 Web 应用。


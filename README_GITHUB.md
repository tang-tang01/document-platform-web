# 全能文档处理平台

一个功能强大的Web文档处理平台，支持PDF与Word互转、图片处理、PDF合并与拆分等功能。

## ✨ 功能特性

- 🔐 **用户验证**：密码保护访问
- 📄 **PDF转Word**：高保真格式转换，保持原文档的字体、段落、表格和图片位置
- 📝 **Word转PDF**：高质量格式转换，无乱码
- 🖼️ **图片处理**：格式转换、压缩、尺寸调整
- 📚 **PDF合并**：将多个PDF文件按顺序合并
- ✂️ **PDF拆分**：预览页面并选择需要拆分的页面

## 🚀 快速开始

### 本地运行

```bash
# 安装依赖
pip install -r requirements.txt

# 运行应用
python app.py

# 访问 http://localhost:5000
# 密码：001888
```

### 部署到PythonAnywhere（免费）

1. 注册账号：https://www.pythonanywhere.com
2. 克隆仓库：
   ```bash
   git clone https://github.com/您的用户名/document-platform.git
   ```
3. 按照 `PYTHONANYWHERE_快速部署.md` 部署

## 📦 依赖

- Flask 3.0.0
- PyMuPDF >= 1.23.0
- python-docx 1.1.0
- Pillow 10.1.0
- pdf2docx（可选，PDF转Word高质量转换）
- LibreOffice（Word转PDF需要）

## 📖 文档

- `README.md` - 项目说明
- `DEPLOYMENT_GUIDE.md` - 部署指南
- `PYTHONANYWHERE_快速部署.md` - PythonAnywhere快速部署
- `GITHUB_完整操作指南.md` - GitHub上传指南
- `INSTALL_GUIDE.md` - 安装指南

## 🔒 安全提示

生产环境请修改默认密码（当前：001888）

## 📄 许可证

本项目仅供学习和演示使用。


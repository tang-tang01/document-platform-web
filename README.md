# 全能文档处理平台

一个功能强大的Web文档处理平台，支持PDF与Word互转、图片处理、PDF合并与拆分等功能。

## 功能特性

### 1. 用户验证
- 密码保护访问（演示密码：001888）
- 简洁的登录界面

### 2. 文档转换
- **PDF → Word**：高保真格式转换，保持原文档的字体、段落、表格和图片位置
- **Word → PDF**：将Word文档转换为PDF格式

### 3. 图片处理
- 支持多种格式转换（JPG、PNG、WebP等）
- 可调节压缩质量（1-100）
- 支持尺寸调整

### 4. PDF操作
- **PDF合并**：将多个PDF文件按顺序合并为一个
- **PDF拆分**：
  - 预览所有页面缩略图
  - 交互式选择页面
  - 支持页码范围输入（如：1-5,10-15）

## 技术栈

- **后端**：Flask
- **前端**：HTML/CSS/JavaScript + Bootstrap 5
- **核心库**：
  - PyMuPDF (fitz)：PDF解析、操作、预览生成
  - python-docx：Word文档生成
  - Pillow (PIL)：图片处理
  - pdf2image：PDF转图片用于预览

## 安装与运行

### 1. 安装依赖

```bash
pip install -r requirements.txt
```

**注意**：`pdf2image` 需要系统安装 Poppler。安装方法：

- **Windows**：下载 [Poppler for Windows](http://blog.alivate.com.au/poppler-windows/) 并添加到系统PATH
- **Linux**：`sudo apt-get install poppler-utils`
- **macOS**：`brew install poppler`

### 2. 运行应用

```bash
python app.py
```

应用将在 `http://localhost:5000` 启动。

### 3. 访问应用

1. 打开浏览器访问 `http://localhost:5000`
2. 输入密码：`001888`
3. 进入主功能界面开始使用

## 使用说明

### PDF转Word
1. 点击"PDF → Word"标签
2. 拖放或选择PDF文件
3. 等待转换完成，文件将自动下载

### Word转PDF
1. 点击"Word → PDF"标签
2. 拖放或选择Word文件（.doc或.docx）
3. 等待转换完成，文件将自动下载

### 图片处理
1. 上传图片文件
2. 选择目标格式、质量等参数
3. 点击"处理图片"按钮
4. 处理完成后文件将自动下载

### PDF合并
1. 选择多个PDF文件（至少2个）
2. 确认文件列表
3. 点击"合并PDF"按钮
4. 合并完成后文件将自动下载

### PDF拆分
1. 上传PDF文件
2. 等待预览加载完成
3. 勾选需要拆分的页面，或输入页码范围
4. 点击"拆分PDF"按钮
5. 拆分完成后文件将自动下载

## 文件限制

- 单次处理文件大小限制：50MB
- 处理完成后文件会自动删除，不会持久存储

## 注意事项

1. **生产环境**：当前密码验证仅在前端进行，生产环境应加强安全措施
2. **Word转PDF**：当前实现为简化版本，生产环境建议使用 `docx2pdf` 或 LibreOffice 无头模式
3. **PDF预览**：PDF拆分预览限制显示前20页，如需更多页面可修改代码

## 项目结构

```
.
├── app.py                 # Flask后端应用
├── requirements.txt       # Python依赖
├── README.md             # 项目说明
├── templates/            # HTML模板
│   ├── index.html        # 登录页面
│   └── main.html         # 主功能页面
└── static/               # 静态资源
    ├── css/
    │   └── style.css     # 样式文件
    └── js/
        └── main.js       # JavaScript逻辑
```

## 许可证

本项目仅供学习和演示使用。


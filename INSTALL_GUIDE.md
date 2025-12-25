# 高质量转换安装指南

为了获得最高质量的PDF和Word互转功能（参考WPS质量），请按照以下步骤安装必要的工具：

## 方法1：安装pdf2docx（推荐，PDF转Word）

```bash
pip install pdf2docx
```

**注意**：pdf2docx需要numpy等依赖，如果安装失败，请先安装：
```bash
pip install numpy --only-binary :all:
pip install pdf2docx
```

## 方法2：安装LibreOffice（推荐，Word转PDF + 跨平台）

### Windows
1. 下载安装：https://www.libreoffice.org/download/
2. 安装后，程序会自动检测LibreOffice路径

### Linux
```bash
sudo apt-get update
sudo apt-get install libreoffice
```

### macOS
```bash
brew install --cask libreoffice
```

## 方法3：安装docx2pdf（Windows，Word转PDF）

**前提条件**：需要安装Microsoft Word

```bash
pip install docx2pdf
```

## 转换质量说明

### PDF转Word
1. **最高质量**：pdf2docx库（自动识别表格、布局、字体）
2. **中等质量**：PyMuPDF备用方案（基础转换）

### Word转PDF
1. **最高质量**：LibreOffice（无乱码，完美格式）
2. **高质量**：docx2pdf（Windows，需要Microsoft Word）
3. **基础质量**：PyMuPDF（可能乱码）

## 推荐配置

**最佳配置**（最高质量）：
- pdf2docx（PDF转Word）
- LibreOffice（Word转PDF）

**Windows配置**（如果已安装Microsoft Word）：
- pdf2docx（PDF转Word）
- docx2pdf（Word转PDF）

## 故障排除

### pdf2docx安装失败
- 确保Python版本 >= 3.8
- 先安装numpy：`pip install numpy --only-binary :all:`
- 如果仍有问题，使用预编译的wheel文件

### LibreOffice找不到
- Windows：检查是否安装在默认路径
- Linux：确保LibreOffice在PATH中
- 手动设置环境变量（如果需要）

### Word转PDF乱码
- 确保使用LibreOffice或docx2pdf
- 检查系统编码设置
- 确保Word文档使用UTF-8编码


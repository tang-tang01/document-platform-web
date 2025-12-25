import os
import tempfile
import shutil
from flask import Flask, render_template, request, jsonify, send_file, session
from werkzeug.utils import secure_filename
import fitz  # PyMuPDF
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from PIL import Image
import io
import base64

# pdf2image是可选的，仅用于PDF预览
try:
    from pdf2image import convert_from_path
    PDF2IMAGE_AVAILABLE = True
except ImportError:
    PDF2IMAGE_AVAILABLE = False

# pdf2docx用于高质量PDF转Word
try:
    from pdf2docx import Converter
    PDF2DOCX_AVAILABLE = True
except ImportError:
    PDF2DOCX_AVAILABLE = False

# docx2pdf用于高质量Word转PDF
try:
    from docx2pdf import convert as docx2pdf_convert
    DOCX2PDF_AVAILABLE = True
except ImportError:
    DOCX2PDF_AVAILABLE = False
    # 尝试使用LibreOffice作为备选
    try:
        import subprocess
        LIBREOFFICE_AVAILABLE = True
    except:
        LIBREOFFICE_AVAILABLE = False

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'  # 生产环境应使用更安全的密钥
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB限制
# 配置上传文件夹（PythonAnywhere兼容）
try:
    # 尝试使用用户目录下的临时文件夹
    upload_dir = os.path.join(os.path.expanduser('~'), 'tmp')
    os.makedirs(upload_dir, exist_ok=True)
    app.config['UPLOAD_FOLDER'] = upload_dir
except:
    # 如果失败，使用系统临时目录
    app.config['UPLOAD_FOLDER'] = tempfile.mkdtemp()

ALLOWED_EXTENSIONS = {
    'pdf': {'pdf'},
    'word': {'docx', 'doc'},
    'image': {'jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp'}
}

def allowed_file(filename, file_type):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS.get(file_type, set())

def cleanup_temp_files(file_paths):
    """清理临时文件"""
    for path in file_paths:
        try:
            if os.path.exists(path):
                if os.path.isdir(path):
                    shutil.rmtree(path)
                else:
                    os.remove(path)
        except Exception as e:
            print(f"清理文件失败: {e}")

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/main')
def main():
    return render_template('main.html')

@app.route('/pdf-to-word')
def pdf_to_word_page():
    return render_template('pdf_to_word.html')

@app.route('/word-to-pdf')
def word_to_pdf_page():
    return render_template('word_to_pdf.html')

@app.route('/image-process')
def image_process_page():
    return render_template('image_process.html')

@app.route('/pdf-merge')
def pdf_merge_page():
    return render_template('pdf_merge.html')

@app.route('/pdf-split')
def pdf_split_page():
    return render_template('pdf_split.html')

@app.route('/api/verify', methods=['POST'])
def verify():
    """验证密码"""
    data = request.json
    password = data.get('password', '')
    if password == '001888':
        session['authenticated'] = True
        return jsonify({'success': True})
    return jsonify({'success': False, 'message': '密码错误'})

@app.route('/api/pdf-to-word', methods=['POST'])
def pdf_to_word():
    """PDF转Word - 最高质量转换（参考WPS）"""
    if 'file' not in request.files:
        return jsonify({'error': '没有上传文件'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': '文件名为空'}), 400
    
    if not allowed_file(file.filename, 'pdf'):
        return jsonify({'error': '不支持的文件格式，请上传PDF文件'}), 400
    
    temp_pdf = None
    temp_docx = None
    
    try:
        # 保存临时PDF文件
        temp_pdf = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(file.filename))
        file.save(temp_pdf)
        
        # 生成输出Word文件路径
        temp_docx = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(file.filename).replace('.pdf', '.docx'))
        
        # 优先使用pdf2docx库进行最高质量转换
        if PDF2DOCX_AVAILABLE:
            try:
                # 使用pdf2docx进行转换，这是专门用于高质量PDF转Word的库
                # 设置高质量转换参数
                cv = Converter(temp_pdf)
                # 转换所有页面，保持最高质量
                cv.convert(
                    temp_docx, 
                    start=0, 
                    end=None,
                    pages=None,  # 转换所有页面
                    image_dir=None,  # 不单独保存图片
                    layout=True,  # 保持布局
                    table=True,  # 识别表格
                    paragraph=True  # 识别段落
                )
                cv.close()
                
                if os.path.exists(temp_docx):
                    return send_file(temp_docx, as_attachment=True, download_name=secure_filename(file.filename).replace('.pdf', '.docx'))
            except Exception as e:
                print(f"pdf2docx转换失败，尝试备用方法: {e}")
                import traceback
                print(traceback.format_exc())
                # 如果pdf2docx失败，使用备用方法
        
        # 备用方法：如果pdf2docx不可用，提示用户安装
        # 注意：备用方案质量较低，建议安装pdf2docx
        return jsonify({
            'error': 'PDF转Word需要pdf2docx库以获得最高质量转换。\n请运行: pip install pdf2docx\n\n如果无法安装，请联系管理员安装LibreOffice以获得高质量转换支持。'
        }), 500
    
    except Exception as e:
        import traceback
        error_msg = traceback.format_exc()
        print(f"PDF转Word错误: {error_msg}")
        return jsonify({'error': f'转换失败: {str(e)}'}), 500
    finally:
        cleanup_temp_files([temp_pdf, temp_docx])

@app.route('/api/word-to-pdf', methods=['POST'])
def word_to_pdf():
    """Word转PDF - 最高质量转换（参考WPS），修复乱码问题"""
    if 'file' not in request.files:
        return jsonify({'error': '没有上传文件'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': '文件名为空'}), 400
    
    if not allowed_file(file.filename, 'word'):
        return jsonify({'error': '不支持的文件格式，请上传Word文件'}), 400
    
    temp_docx = None
    temp_pdf = None
    
    try:
        import subprocess
        import sys
        
        # 保存临时Word文件
        temp_docx = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(file.filename))
        file.save(temp_docx)
        
        # 生成输出PDF文件路径（LibreOffice会自动生成，需要预测文件名）
        base_name = os.path.splitext(os.path.basename(temp_docx))[0]
        temp_pdf = os.path.join(app.config['UPLOAD_FOLDER'], base_name + '.pdf')
        
        # 方法1：优先使用LibreOffice（最高质量，无乱码，跨平台）
        libreoffice_paths = [
            r"C:\Program Files\LibreOffice\program\soffice.exe",
            r"C:\Program Files (x86)\LibreOffice\program\soffice.exe",
            "/usr/bin/libreoffice",
            "/usr/local/bin/libreoffice",
            "soffice",  # 如果在PATH中
            "libreoffice"  # 如果在PATH中
        ]
        
        libreoffice_cmd = None
        for path in libreoffice_paths:
            if path in ["soffice", "libreoffice"]:
                # 检查是否在PATH中
                try:
                    result = subprocess.run([path, "--version"], capture_output=True, timeout=5)
                    if result.returncode == 0:
                        libreoffice_cmd = path
                        break
                except:
                    continue
            elif os.path.exists(path):
                libreoffice_cmd = path
                break
        
        if libreoffice_cmd:
            try:
                # 使用LibreOffice进行转换（设置UTF-8编码避免乱码）
                output_dir = app.config['UPLOAD_FOLDER']
                
                # Windows需要特殊处理路径
                if sys.platform == 'win32':
                    temp_docx_abs = os.path.abspath(temp_docx).replace('\\', '/')
                    output_dir_abs = os.path.abspath(output_dir).replace('\\', '/')
                else:
                    temp_docx_abs = os.path.abspath(temp_docx)
                    output_dir_abs = os.path.abspath(output_dir)
                
                cmd = [
                    libreoffice_cmd,
                    '--headless',
                    '--invisible',
                    '--nodefault',
                    '--nolockcheck',
                    '--convert-to', 'pdf:writer_pdf_Export',
                    '--outdir', output_dir_abs,
                    temp_docx_abs
                ]
                
                # 设置环境变量确保UTF-8编码
                env = os.environ.copy()
                env['LANG'] = 'zh_CN.UTF-8'
                env['LC_ALL'] = 'zh_CN.UTF-8'
                
                result = subprocess.run(
                    cmd, 
                    capture_output=True, 
                    timeout=120,
                    env=env,
                    encoding='utf-8',
                    errors='ignore'
                )
                
                if result.returncode == 0 and os.path.exists(temp_pdf):
                    return send_file(temp_pdf, as_attachment=True, download_name=secure_filename(file.filename).replace('.docx', '.pdf').replace('.doc', '.pdf'))
                else:
                    print(f"LibreOffice转换失败: {result.stderr}")
            except Exception as e:
                print(f"LibreOffice转换异常: {e}")
        
        # 方法2：使用docx2pdf（Windows，需要Microsoft Word）
        if DOCX2PDF_AVAILABLE and sys.platform == 'win32':
            try:
                docx2pdf_convert(temp_docx, temp_pdf)
                if os.path.exists(temp_pdf):
                    return send_file(temp_pdf, as_attachment=True, download_name=secure_filename(file.filename).replace('.docx', '.pdf').replace('.doc', '.pdf'))
            except Exception as e:
                print(f"docx2pdf转换失败: {e}")
        
        # 方法3：使用comtypes（Windows，需要Microsoft Word）
        if sys.platform == 'win32':
            try:
                import comtypes.client
                word = comtypes.client.CreateObject('Word.Application')
                word.Visible = False
                
                doc = word.Documents.Open(os.path.abspath(temp_docx))
                doc.SaveAs(os.path.abspath(temp_pdf), FileFormat=17)  # 17 = PDF格式
                doc.Close()
                word.Quit()
                
                if os.path.exists(temp_pdf):
                    return send_file(temp_pdf, as_attachment=True, download_name=secure_filename(file.filename).replace('.docx', '.pdf').replace('.doc', '.pdf'))
            except Exception as e:
                print(f"comtypes转换失败: {e}")
        
        # 如果所有方法都失败，返回错误
        return jsonify({
            'error': '转换失败。请安装LibreOffice以获得最高质量的转换。\nWindows: 下载安装 https://www.libreoffice.org/\nLinux: sudo apt-get install libreoffice\nmacOS: brew install --cask libreoffice'
        }), 500
    
    except Exception as e:
        import traceback
        error_msg = traceback.format_exc()
        print(f"Word转PDF错误: {error_msg}")
        return jsonify({'error': f'转换失败: {str(e)}'}), 500
    finally:
        cleanup_temp_files([temp_docx, temp_pdf])

@app.route('/api/image-process', methods=['POST'])
def image_process():
    """图片处理（压缩和转换）"""
    if 'file' not in request.files:
        return jsonify({'error': '没有上传文件'}), 400
    
    file = request.files['file']
    target_format = request.form.get('format', 'jpg')
    quality = int(request.form.get('quality', 85))
    max_size = request.form.get('max_size', '')
    
    if file.filename == '':
        return jsonify({'error': '文件名为空'}), 400
    
    if not allowed_file(file.filename, 'image'):
        return jsonify({'error': '不支持的文件格式'}), 400
    
    temp_input = None
    temp_output = None
    
    try:
        # 保存临时文件
        temp_input = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(file.filename))
        file.save(temp_input)
        
        # 打开图片
        img = Image.open(temp_input)
        
        # 转换颜色模式
        if target_format.upper() == 'JPG' or target_format.upper() == 'JPEG':
            if img.mode in ('RGBA', 'LA', 'P'):
                # 创建白色背景
                background = Image.new('RGB', img.size, (255, 255, 255))
                if img.mode == 'P':
                    img = img.convert('RGBA')
                background.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
                img = background
        
        # 调整尺寸
        if max_size:
            try:
                max_width, max_height = map(int, max_size.split('x'))
                img.thumbnail((max_width, max_height), Image.Resampling.LANCZOS)
            except:
                pass
        
        # 保存处理后的图片
        ext = target_format.lower()
        if ext == 'jpg':
            ext = 'jpeg'
        
        temp_output = os.path.join(app.config['UPLOAD_FOLDER'], f"processed.{ext}")
        
        save_kwargs = {}
        if ext in ['jpeg', 'jpg', 'webp']:
            save_kwargs['quality'] = quality
        elif ext == 'png':
            save_kwargs['optimize'] = True
        
        img.save(temp_output, format=ext.upper(), **save_kwargs)
        
        return send_file(temp_output, as_attachment=True, download_name=f"processed.{ext}")
    
    except Exception as e:
        return jsonify({'error': f'处理失败: {str(e)}'}), 500
    finally:
        cleanup_temp_files([temp_input, temp_output])

@app.route('/api/pdf-merge', methods=['POST'])
def pdf_merge():
    """PDF合并"""
    if 'files' not in request.files:
        return jsonify({'error': '没有上传文件'}), 400
    
    files = request.files.getlist('files')
    if len(files) < 2:
        return jsonify({'error': '至少需要上传2个PDF文件'}), 400
    
    temp_files = []
    temp_output = None
    
    try:
        # 保存所有PDF文件
        pdf_docs = []
        for file in files:
            if not allowed_file(file.filename, 'pdf'):
                return jsonify({'error': f'文件 {file.filename} 不是PDF格式'}), 400
            
            temp_file = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(file.filename))
            file.save(temp_file)
            temp_files.append(temp_file)
            
            pdf_doc = fitz.open(temp_file)
            pdf_docs.append(pdf_doc)
        
        # 合并PDF
        merged_pdf = fitz.open()
        for pdf_doc in pdf_docs:
            merged_pdf.insert_pdf(pdf_doc)
            pdf_doc.close()
        
        temp_output = os.path.join(app.config['UPLOAD_FOLDER'], 'merged.pdf')
        merged_pdf.save(temp_output)
        merged_pdf.close()
        
        return send_file(temp_output, as_attachment=True, download_name='merged.pdf')
    
    except Exception as e:
        return jsonify({'error': f'合并失败: {str(e)}'}), 500
    finally:
        cleanup_temp_files(temp_files + [temp_output])

@app.route('/api/pdf-split-preview', methods=['POST'])
def pdf_split_preview():
    """PDF拆分预览"""
    if 'file' not in request.files:
        return jsonify({'error': '没有上传文件'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': '文件名为空'}), 400
    
    if not allowed_file(file.filename, 'pdf'):
        return jsonify({'error': '不支持的文件格式，请上传PDF文件'}), 400
    
    temp_pdf = None
    
    try:
        # 保存临时PDF文件（不立即删除，供拆分时使用）
        temp_pdf = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(file.filename))
        file.save(temp_pdf)
        
        # 打开PDF
        pdf_doc = fitz.open(temp_pdf)
        total_pages = len(pdf_doc)
        
        # 生成预览缩略图
        previews = []
        preview_count = min(total_pages, 50)  # 增加到50页预览
        for page_num in range(preview_count):
            page = pdf_doc[page_num]
            pix = page.get_pixmap(matrix=fitz.Matrix(0.3, 0.3))  # 缩小到30%
            img_data = pix.tobytes("png")
            img_base64 = base64.b64encode(img_data).decode()
            previews.append({
                'page': page_num + 1,
                'thumbnail': f"data:image/png;base64,{img_base64}"
            })
        
        pdf_doc.close()
        
        return jsonify({
            'total_pages': total_pages,
            'previews': previews,
            'filename': secure_filename(file.filename)  # 返回文件名供后续使用
        })
    
    except Exception as e:
        return jsonify({'error': f'预览失败: {str(e)}'}), 500
    # 注意：这里不删除文件，因为拆分时需要用到

@app.route('/api/pdf-split', methods=['POST'])
def pdf_split():
    """PDF拆分"""
    # 支持两种方式：JSON数据或文件上传
    if 'file' in request.files:
        # 文件上传方式
        file = request.files['file']
        pages_str = request.form.get('pages', '')
        
        if file.filename == '':
            return jsonify({'error': '文件名为空'}), 400
        
        if not allowed_file(file.filename, 'pdf'):
            return jsonify({'error': '不支持的文件格式，请上传PDF文件'}), 400
        
        temp_pdf = None
        temp_output = None
        
        try:
            temp_pdf = os.path.join(app.config['UPLOAD_FOLDER'], secure_filename(file.filename))
            file.save(temp_pdf)
            
            pdf_doc = fitz.open(temp_pdf)
            
            # 解析页面范围
            selected_pages = set()
            if pages_str:
                try:
                    pages_data = eval(pages_str) if pages_str.startswith('[') else pages_str
                    if isinstance(pages_data, list):
                        selected_pages = set(pages_data)
                    elif isinstance(pages_data, str):
                        for part in pages_data.split(','):
                            part = part.strip()
                            if '-' in part:
                                start, end = map(int, part.split('-'))
                                selected_pages.update(range(start, end + 1))
                            else:
                                selected_pages.add(int(part))
                except:
                    return jsonify({'error': '页面格式错误'}), 400
            
            if not selected_pages:
                return jsonify({'error': '请选择要拆分的页面'}), 400
            
            # 创建拆分后的PDF
            split_pdf = fitz.open()
            for page_num in sorted(selected_pages):
                if 1 <= page_num <= len(pdf_doc):
                    split_pdf.insert_pdf(pdf_doc, from_page=page_num-1, to_page=page_num-1)
            
            pdf_doc.close()
            
            temp_output = os.path.join(app.config['UPLOAD_FOLDER'], 'split.pdf')
            split_pdf.save(temp_output)
            split_pdf.close()
            
            return send_file(temp_output, as_attachment=True, download_name='split.pdf')
        
        except Exception as e:
            return jsonify({'error': f'拆分失败: {str(e)}'}), 500
        finally:
            cleanup_temp_files([temp_pdf, temp_output])
    else:
        # JSON方式（保留兼容性）
        data = request.json
        pages = data.get('pages', [])
        filename = data.get('filename', '')
        
        if not pages and not filename:
            return jsonify({'error': '缺少参数'}), 400
        
        temp_pdf = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        temp_output = None
        
        try:
            if not os.path.exists(temp_pdf):
                return jsonify({'error': 'PDF文件不存在，请重新上传'}), 400
            
            pdf_doc = fitz.open(temp_pdf)
            
            # 解析页面范围
            selected_pages = set()
            if isinstance(pages, list):
                selected_pages = set(pages)
            elif isinstance(pages, str):
                for part in pages.split(','):
                    part = part.strip()
                    if '-' in part:
                        start, end = map(int, part.split('-'))
                        selected_pages.update(range(start, end + 1))
                    else:
                        selected_pages.add(int(part))
            
            # 创建拆分后的PDF
            split_pdf = fitz.open()
            for page_num in sorted(selected_pages):
                if 1 <= page_num <= len(pdf_doc):
                    split_pdf.insert_pdf(pdf_doc, from_page=page_num-1, to_page=page_num-1)
            
            pdf_doc.close()
            
            temp_output = os.path.join(app.config['UPLOAD_FOLDER'], 'split.pdf')
            split_pdf.save(temp_output)
            split_pdf.close()
            
            return send_file(temp_output, as_attachment=True, download_name='split.pdf')
        
        except Exception as e:
            return jsonify({'error': f'拆分失败: {str(e)}'}), 500
        finally:
            cleanup_temp_files([temp_output])

if __name__ == '__main__':
    import os
    # 支持云平台的动态端口（Render、Railway、Heroku等）
    port = int(os.environ.get('PORT', 5000))
    # 生产环境关闭debug模式
    debug = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    app.run(debug=debug, host='0.0.0.0', port=port)


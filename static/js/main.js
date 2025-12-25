// PDF转Word
const pdfWordFile = document.getElementById('pdfWordFile');
const pdfWordUpload = document.getElementById('pdfWordUpload');
let pdfWordFileData = null;

setupDragAndDrop(pdfWordUpload, pdfWordFile, (file) => {
    if (file.type === 'application/pdf') {
        pdfWordFileData = file;
        pdfWordUpload.querySelector('p').textContent = `已选择: ${file.name}`;
    } else {
        alert('请选择PDF文件');
    }
});

pdfWordFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        pdfWordFileData = file;
        pdfWordUpload.querySelector('p').textContent = `已选择: ${file.name}`;
    }
});

pdfWordUpload.addEventListener('click', () => {
    if (!pdfWordFileData) {
        pdfWordFile.click();
    } else {
        uploadPdfToWord();
    }
});

function uploadPdfToWord() {
    if (!pdfWordFileData) return;
    
    const formData = new FormData();
    formData.append('file', pdfWordFileData);
    
    const progressDiv = document.getElementById('pdfWordProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('pdfWordResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    resultDiv.innerHTML = '';
    
    fetch('/api/pdf-to-word', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            progressBar.style.width = '100%';
            return response.blob();
        } else {
            return response.json().then(data => Promise.reject(data));
        }
    })
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = pdfWordFileData.name.replace('.pdf', '.docx');
        a.click();
        window.URL.revokeObjectURL(url);
        
        resultDiv.innerHTML = '<div class="alert alert-success">转换成功！文件已下载</div>';
        pdfWordFileData = null;
        pdfWordUpload.querySelector('p').textContent = '拖放PDF文件到此处或点击选择';
    })
    .catch(error => {
        resultDiv.innerHTML = `<div class="alert alert-danger">${error.error || '转换失败'}</div>`;
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
        }, 2000);
    });
}

// Word转PDF
const wordPdfFile = document.getElementById('wordPdfFile');
const wordPdfUpload = document.getElementById('wordPdfUpload');
let wordPdfFileData = null;

setupDragAndDrop(wordPdfUpload, wordPdfFile, (file) => {
    if (file.name.endsWith('.doc') || file.name.endsWith('.docx')) {
        wordPdfFileData = file;
        wordPdfUpload.querySelector('p').textContent = `已选择: ${file.name}`;
    } else {
        alert('请选择Word文件');
    }
});

wordPdfFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        wordPdfFileData = file;
        wordPdfUpload.querySelector('p').textContent = `已选择: ${file.name}`;
    }
});

wordPdfUpload.addEventListener('click', () => {
    if (!wordPdfFileData) {
        wordPdfFile.click();
    } else {
        uploadWordToPdf();
    }
});

function uploadWordToPdf() {
    if (!wordPdfFileData) return;
    
    const formData = new FormData();
    formData.append('file', wordPdfFileData);
    
    const progressDiv = document.getElementById('wordPdfProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('wordPdfResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    resultDiv.innerHTML = '';
    
    fetch('/api/word-to-pdf', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            progressBar.style.width = '100%';
            return response.blob();
        } else {
            return response.json().then(data => Promise.reject(data));
        }
    })
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = wordPdfFileData.name.replace('.docx', '.pdf').replace('.doc', '.pdf');
        a.click();
        window.URL.revokeObjectURL(url);
        
        resultDiv.innerHTML = '<div class="alert alert-success">转换成功！文件已下载</div>';
        wordPdfFileData = null;
        wordPdfUpload.querySelector('p').textContent = '拖放Word文件到此处或点击选择';
    })
    .catch(error => {
        resultDiv.innerHTML = `<div class="alert alert-danger">${error.error || '转换失败'}</div>`;
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
        }, 2000);
    });
}

// 图片处理
const imageFile = document.getElementById('imageFile');
const imageUpload = document.getElementById('imageUpload');
let imageFileData = null;

setupDragAndDrop(imageUpload, imageFile, (file) => {
    if (file.type.startsWith('image/')) {
        imageFileData = file;
        imageUpload.querySelector('p').textContent = `已选择: ${file.name}`;
    } else {
        alert('请选择图片文件');
    }
});

imageFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        imageFileData = file;
        imageUpload.querySelector('p').textContent = `已选择: ${file.name}`;
    }
});

document.getElementById('processImageBtn').addEventListener('click', function() {
    if (!imageFileData) {
        alert('请先选择图片文件');
        return;
    }
    
    const formData = new FormData();
    formData.append('file', imageFileData);
    formData.append('format', document.getElementById('imageFormat').value);
    formData.append('quality', document.getElementById('imageQuality').value);
    formData.append('max_size', document.getElementById('imageMaxSize').value);
    
    const progressDiv = document.getElementById('imageProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('imageResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    resultDiv.innerHTML = '';
    
    fetch('/api/image-process', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            progressBar.style.width = '100%';
            return response.blob();
        } else {
            return response.json().then(data => Promise.reject(data));
        }
    })
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `processed.${document.getElementById('imageFormat').value}`;
        a.click();
        window.URL.revokeObjectURL(url);
        
        resultDiv.innerHTML = '<div class="alert alert-success">处理成功！文件已下载</div>';
    })
    .catch(error => {
        resultDiv.innerHTML = `<div class="alert alert-danger">${error.error || '处理失败'}</div>`;
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
        }, 2000);
    });
});

// PDF合并
const pdfMergeFiles = document.getElementById('pdfMergeFiles');
const pdfMergeUpload = document.getElementById('pdfMergeUpload');
let pdfMergeFilesData = [];

setupDragAndDrop(pdfMergeUpload, pdfMergeFiles, (files) => {
    const pdfFiles = Array.from(files).filter(f => f.type === 'application/pdf' || f.name.endsWith('.pdf'));
    if (pdfFiles.length > 0) {
        pdfMergeFilesData = pdfFiles;
        updateMergeFileList();
    } else {
        alert('请选择PDF文件');
    }
});

pdfMergeFiles.addEventListener('change', function(e) {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
        pdfMergeFilesData = files;
        updateMergeFileList();
    }
});

function updateMergeFileList() {
    const listDiv = document.getElementById('pdfMergeFileList');
    listDiv.innerHTML = '<strong>已选择文件：</strong>';
    pdfMergeFilesData.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'file-list-item';
        item.innerHTML = `
            <span>${file.name}</span>
            <button class="btn btn-sm btn-danger" onclick="removeMergeFile(${index})">移除</button>
        `;
        listDiv.appendChild(item);
    });
}

window.removeMergeFile = function(index) {
    pdfMergeFilesData.splice(index, 1);
    updateMergeFileList();
};

document.getElementById('mergePdfBtn').addEventListener('click', function() {
    if (pdfMergeFilesData.length < 2) {
        alert('至少需要2个PDF文件');
        return;
    }
    
    const formData = new FormData();
    pdfMergeFilesData.forEach(file => {
        formData.append('files', file);
    });
    
    const progressDiv = document.getElementById('pdfMergeProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('pdfMergeResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    resultDiv.innerHTML = '';
    
    fetch('/api/pdf-merge', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            progressBar.style.width = '100%';
            return response.blob();
        } else {
            return response.json().then(data => Promise.reject(data));
        }
    })
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'merged.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
        
        resultDiv.innerHTML = '<div class="alert alert-success">合并成功！文件已下载</div>';
        pdfMergeFilesData = [];
        updateMergeFileList();
    })
    .catch(error => {
        resultDiv.innerHTML = `<div class="alert alert-danger">${error.error || '合并失败'}</div>`;
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
        }, 2000);
    });
});

// PDF拆分
const pdfSplitFile = document.getElementById('pdfSplitFile');
const pdfSplitUpload = document.getElementById('pdfSplitUpload');
let pdfSplitFileData = null;
let pdfSplitFilename = '';

setupDragAndDrop(pdfSplitUpload, pdfSplitFile, (file) => {
    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        pdfSplitFileData = file;
        pdfSplitFilename = file.name;
        pdfSplitUpload.querySelector('p').textContent = `已选择: ${file.name}`;
        previewPdfSplit(file);
    } else {
        alert('请选择PDF文件');
    }
});

pdfSplitFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        pdfSplitFileData = file;
        pdfSplitFilename = file.name;
        pdfSplitUpload.querySelector('p').textContent = `已选择: ${file.name}`;
        previewPdfSplit(file);
    }
});

function previewPdfSplit(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    const previewDiv = document.getElementById('pdfSplitPreview');
    previewDiv.innerHTML = '<p>正在加载预览...</p>';
    
    fetch('/api/pdf-split-preview', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            previewDiv.innerHTML = `<div class="alert alert-danger">${data.error}</div>`;
            return;
        }
        
        pdfSplitFilename = data.filename || pdfSplitFilename;
        previewDiv.innerHTML = `<p>共 ${data.total_pages} 页（显示前 ${data.previews.length} 页预览）</p>`;
        
        const pagesDiv = document.getElementById('pdfSplitPages');
        const checkboxesDiv = document.getElementById('pageCheckboxes');
        checkboxesDiv.innerHTML = '';
        
        // 添加全选/取消全选按钮
        const selectAllDiv = document.createElement('div');
        selectAllDiv.className = 'mb-2';
        selectAllDiv.innerHTML = `
            <button class="btn btn-sm btn-outline-primary" onclick="selectAllPages()">全选</button>
            <button class="btn btn-sm btn-outline-secondary" onclick="deselectAllPages()">取消全选</button>
        `;
        checkboxesDiv.appendChild(selectAllDiv);
        
        data.previews.forEach(preview => {
            const col = document.createElement('div');
            col.className = 'col-md-2 col-sm-3 col-4';
            
            const thumbnail = document.createElement('div');
            thumbnail.className = 'page-thumbnail';
            thumbnail.innerHTML = `
                <img src="${preview.thumbnail}" alt="第${preview.page}页">
                <label>
                    <input type="checkbox" class="page-checkbox" value="${preview.page}" onchange="updatePageSelection()">
                    第${preview.page}页
                </label>
            `;
            
            col.appendChild(thumbnail);
            checkboxesDiv.appendChild(col);
        });
        
        // 如果总页数超过预览数量，添加提示
        if (data.total_pages > data.previews.length) {
            const infoDiv = document.createElement('div');
            infoDiv.className = 'alert alert-info mt-2';
            infoDiv.textContent = `提示：共 ${data.total_pages} 页，您可以在下方输入页码范围来选择所有页面（如：1-${data.total_pages}）`;
            checkboxesDiv.appendChild(infoDiv);
        }
        
        pagesDiv.classList.remove('d-none');
    })
    .catch(error => {
        previewDiv.innerHTML = `<div class="alert alert-danger">预览失败: ${error.message}</div>`;
    });
}

window.selectAllPages = function() {
    document.querySelectorAll('.page-checkbox').forEach(cb => cb.checked = true);
};

window.deselectAllPages = function() {
    document.querySelectorAll('.page-checkbox').forEach(cb => cb.checked = false);
};

window.updatePageSelection = function() {
    // 可以在这里添加实时更新逻辑
};

document.getElementById('splitPdfBtn').addEventListener('click', function() {
    if (!pdfSplitFileData) {
        alert('请先选择PDF文件');
        return;
    }
    
    const checkboxes = document.querySelectorAll('.page-checkbox:checked');
    const selectedPages = Array.from(checkboxes).map(cb => parseInt(cb.value));
    const pageRange = document.getElementById('pageRange').value.trim();
    
    let pages = null;
    
    // 优先使用页码范围输入
    if (pageRange) {
        pages = pageRange;
    } else if (selectedPages.length > 0) {
        pages = selectedPages;
    } else {
        alert('请选择要拆分的页面或输入页码范围（如：1-5,10-15）');
        return;
    }
    
    const formData = new FormData();
    formData.append('file', pdfSplitFileData);
    formData.append('pages', JSON.stringify(pages));
    
    const progressDiv = document.getElementById('pdfSplitProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('pdfSplitResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    resultDiv.innerHTML = '';
    
    fetch('/api/pdf-split', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            progressBar.style.width = '100%';
            return response.blob();
        } else {
            return response.json().then(data => Promise.reject(data));
        }
    })
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'split.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
        
        resultDiv.innerHTML = '<div class="alert alert-success">拆分成功！文件已下载</div>';
    })
    .catch(error => {
        resultDiv.innerHTML = `<div class="alert alert-danger">${error.error || '拆分失败'}</div>`;
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
        }, 2000);
    });
});

// 通用拖放功能
function setupDragAndDrop(uploadArea, fileInput, callback) {
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            if (fileInput.multiple) {
                callback(files);
            } else {
                callback(files[0]);
            }
        }
    });
}


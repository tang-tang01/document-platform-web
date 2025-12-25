// PDF拆分功能
const pdfSplitFile = document.getElementById('pdfSplitFile');
const pdfSplitUpload = document.getElementById('pdfSplitUpload');
const splitBtn = document.getElementById('splitPdfBtn');
let pdfSplitFileData = null;
let pdfSplitFilename = '';

setupDragAndDrop(pdfSplitUpload, pdfSplitFile, (file) => {
    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        pdfSplitFileData = file;
        pdfSplitFilename = file.name;
        showFileInfo(file.name, 'pdfSplitFileInfo', 'pdfSplitFileName');
        previewPdfSplit(file);
    } else {
        showAlert('请选择PDF文件', 'danger', 'pdfSplitResult');
    }
});

pdfSplitFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        pdfSplitFileData = file;
        pdfSplitFilename = file.name;
        showFileInfo(file.name, 'pdfSplitFileInfo', 'pdfSplitFileName');
        previewPdfSplit(file);
    }
});

function previewPdfSplit(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    const previewDiv = document.getElementById('pdfSplitPreview');
    previewDiv.innerHTML = '<div class="text-center"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">加载中...</span></div><p class="mt-2">正在加载预览...</p></div>';
    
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
        previewDiv.innerHTML = `<div class="alert alert-info"><i class="bi bi-info-circle"></i> 共 ${data.total_pages} 页（显示前 ${data.previews.length} 页预览）</div>`;
        
        const pagesDiv = document.getElementById('pdfSplitPages');
        const checkboxesDiv = document.getElementById('pageCheckboxes');
        checkboxesDiv.innerHTML = '';
        
        data.previews.forEach(preview => {
            const col = document.createElement('div');
            col.className = 'col-md-3 col-sm-4 col-6';
            
            const thumbnail = document.createElement('div');
            thumbnail.className = 'page-thumbnail';
            thumbnail.innerHTML = `
                <img src="${preview.thumbnail}" alt="第${preview.page}页" class="img-fluid">
                <label class="mt-2">
                    <input type="checkbox" class="page-checkbox" value="${preview.page}" onchange="updatePageSelection()">
                    第${preview.page}页
                </label>
            `;
            
            col.appendChild(thumbnail);
            checkboxesDiv.appendChild(col);
        });
        
        if (data.total_pages > data.previews.length) {
            const infoDiv = document.createElement('div');
            infoDiv.className = 'alert alert-warning mt-3';
            infoDiv.innerHTML = `<i class="bi bi-info-circle"></i> 提示：共 ${data.total_pages} 页，您可以在下方输入页码范围来选择所有页面（如：1-${data.total_pages}）`;
            checkboxesDiv.appendChild(infoDiv);
        }
        
        pagesDiv.classList.remove('d-none');
    })
    .catch(error => {
        previewDiv.innerHTML = `<div class="alert alert-danger">预览失败: ${error.message}</div>`;
    });
}

window.selectAllPages = function() {
    document.querySelectorAll('.page-checkbox').forEach(cb => {
        cb.checked = true;
        cb.closest('.page-thumbnail').classList.add('selected');
    });
};

window.deselectAllPages = function() {
    document.querySelectorAll('.page-checkbox').forEach(cb => {
        cb.checked = false;
        cb.closest('.page-thumbnail').classList.remove('selected');
    });
};

window.updatePageSelection = function() {
    document.querySelectorAll('.page-checkbox').forEach(cb => {
        if (cb.checked) {
            cb.closest('.page-thumbnail').classList.add('selected');
        } else {
            cb.closest('.page-thumbnail').classList.remove('selected');
        }
    });
};

splitBtn.addEventListener('click', function() {
    if (!pdfSplitFileData) {
        showAlert('请先选择PDF文件', 'danger', 'pdfSplitResult');
        return;
    }
    
    const checkboxes = document.querySelectorAll('.page-checkbox:checked');
    const selectedPages = Array.from(checkboxes).map(cb => parseInt(cb.value));
    const pageRange = document.getElementById('pageRange').value.trim();
    
    let pages = null;
    
    if (pageRange) {
        pages = pageRange;
    } else if (selectedPages.length > 0) {
        pages = selectedPages;
    } else {
        showAlert('请选择要拆分的页面或输入页码范围', 'danger', 'pdfSplitResult');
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
    splitBtn.disabled = true;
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
        
        showAlert('拆分成功！文件已下载', 'success', 'pdfSplitResult');
    })
    .catch(error => {
        showAlert(error.error || '拆分失败', 'danger', 'pdfSplitResult');
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
            splitBtn.disabled = false;
        }, 2000);
    });
});

function showFileInfo(fileName, containerId, nameId) {
    const container = document.getElementById(containerId);
    const nameSpan = document.getElementById(nameId);
    nameSpan.textContent = fileName;
    container.classList.remove('d-none');
}

function showAlert(message, type, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = `<div class="alert alert-${type}"><i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i> ${message}</div>`;
}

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
            callback(files[0]);
        }
    });
}


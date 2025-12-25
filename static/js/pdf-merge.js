// PDF合并功能
const pdfMergeFiles = document.getElementById('pdfMergeFiles');
const pdfMergeUpload = document.getElementById('pdfMergeUpload');
const mergeBtn = document.getElementById('mergePdfBtn');
let pdfMergeFilesData = [];

setupDragAndDrop(pdfMergeUpload, pdfMergeFiles, (files) => {
    const pdfFiles = Array.from(files).filter(f => f.type === 'application/pdf' || f.name.endsWith('.pdf'));
    if (pdfFiles.length > 0) {
        pdfMergeFilesData = pdfFiles;
        updateMergeFileList();
        mergeBtn.disabled = pdfMergeFilesData.length < 2;
    } else {
        showAlert('请选择PDF文件', 'danger', 'pdfMergeResult');
    }
});

pdfMergeFiles.addEventListener('change', function(e) {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
        pdfMergeFilesData = files;
        updateMergeFileList();
        mergeBtn.disabled = pdfMergeFilesData.length < 2;
    }
});

mergeBtn.addEventListener('click', function() {
    if (pdfMergeFilesData.length < 2) {
        showAlert('至少需要2个PDF文件', 'danger', 'pdfMergeResult');
        return;
    }
    mergePdfs();
});

function updateMergeFileList() {
    const listDiv = document.getElementById('pdfMergeFileList');
    if (pdfMergeFilesData.length === 0) {
        listDiv.innerHTML = '';
        return;
    }
    
    listDiv.innerHTML = '<h5 class="mb-3"><i class="bi bi-list-ul"></i> 已选择文件（' + pdfMergeFilesData.length + '个）</h5>';
    pdfMergeFilesData.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'file-list-item';
        item.innerHTML = `
            <div>
                <i class="bi bi-file-pdf text-danger"></i> 
                <strong>${index + 1}.</strong> ${file.name}
                <small class="text-muted">(${(file.size / 1024 / 1024).toFixed(2)} MB)</small>
            </div>
            <button class="btn btn-sm btn-danger" onclick="removeMergeFile(${index})">
                <i class="bi bi-trash"></i> 移除
            </button>
        `;
        listDiv.appendChild(item);
    });
}

window.removeMergeFile = function(index) {
    pdfMergeFilesData.splice(index, 1);
    updateMergeFileList();
    mergeBtn.disabled = pdfMergeFilesData.length < 2;
};

function mergePdfs() {
    const formData = new FormData();
    pdfMergeFilesData.forEach(file => {
        formData.append('files', file);
    });
    
    const progressDiv = document.getElementById('pdfMergeProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('pdfMergeResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    mergeBtn.disabled = true;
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
        
        showAlert('合并成功！文件已下载', 'success', 'pdfMergeResult');
        pdfMergeFilesData = [];
        updateMergeFileList();
    })
    .catch(error => {
        showAlert(error.error || '合并失败', 'danger', 'pdfMergeResult');
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
            mergeBtn.disabled = pdfMergeFilesData.length < 2;
        }, 2000);
    });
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
            callback(files);
        }
    });
}


// PDF转Word功能
const pdfWordFile = document.getElementById('pdfWordFile');
const pdfWordUpload = document.getElementById('pdfWordUpload');
const convertBtn = document.getElementById('convertPdfToWordBtn');
let pdfWordFileData = null;

// 设置拖放功能
setupDragAndDrop(pdfWordUpload, pdfWordFile, (file) => {
    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        pdfWordFileData = file;
        showFileInfo(file.name, 'pdfWordFileInfo', 'pdfWordFileName');
        convertBtn.disabled = false;
    } else {
        showAlert('请选择PDF文件', 'danger', 'pdfWordResult');
    }
});

pdfWordFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        pdfWordFileData = file;
        showFileInfo(file.name, 'pdfWordFileInfo', 'pdfWordFileName');
        convertBtn.disabled = false;
    }
});

convertBtn.addEventListener('click', function() {
    if (!pdfWordFileData) {
        showAlert('请先选择PDF文件', 'danger', 'pdfWordResult');
        return;
    }
    uploadPdfToWord();
});

function uploadPdfToWord() {
    const formData = new FormData();
    formData.append('file', pdfWordFileData);
    
    const progressDiv = document.getElementById('pdfWordProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('pdfWordResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    convertBtn.disabled = true;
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
        
        showAlert('转换成功！文件已下载', 'success', 'pdfWordResult');
        pdfWordFileData = null;
        document.getElementById('pdfWordFileInfo').classList.add('d-none');
        convertBtn.disabled = true;
    })
    .catch(error => {
        showAlert(error.error || '转换失败', 'danger', 'pdfWordResult');
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
            convertBtn.disabled = false;
        }, 2000);
    });
}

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


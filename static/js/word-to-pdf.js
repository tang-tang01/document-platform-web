// Word转PDF功能
const wordPdfFile = document.getElementById('wordPdfFile');
const wordPdfUpload = document.getElementById('wordPdfUpload');
const convertBtn = document.getElementById('convertWordToPdfBtn');
let wordPdfFileData = null;

setupDragAndDrop(wordPdfUpload, wordPdfFile, (file) => {
    if (file.name.endsWith('.doc') || file.name.endsWith('.docx')) {
        wordPdfFileData = file;
        showFileInfo(file.name, 'wordPdfFileInfo', 'wordPdfFileName');
        convertBtn.disabled = false;
    } else {
        showAlert('请选择Word文件', 'danger', 'wordPdfResult');
    }
});

wordPdfFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        wordPdfFileData = file;
        showFileInfo(file.name, 'wordPdfFileInfo', 'wordPdfFileName');
        convertBtn.disabled = false;
    }
});

convertBtn.addEventListener('click', function() {
    if (!wordPdfFileData) {
        showAlert('请先选择Word文件', 'danger', 'wordPdfResult');
        return;
    }
    uploadWordToPdf();
});

function uploadWordToPdf() {
    const formData = new FormData();
    formData.append('file', wordPdfFileData);
    
    const progressDiv = document.getElementById('wordPdfProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('wordPdfResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    convertBtn.disabled = true;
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
        
        showAlert('转换成功！文件已下载', 'success', 'wordPdfResult');
        wordPdfFileData = null;
        document.getElementById('wordPdfFileInfo').classList.add('d-none');
        convertBtn.disabled = true;
    })
    .catch(error => {
        showAlert(error.error || '转换失败', 'danger', 'wordPdfResult');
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


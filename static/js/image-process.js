// 图片处理功能
const imageFile = document.getElementById('imageFile');
const imageUpload = document.getElementById('imageUpload');
const processBtn = document.getElementById('processImageBtn');
const qualitySlider = document.getElementById('imageQuality');
const qualityValue = document.getElementById('qualityValue');
let imageFileData = null;

// 更新质量显示
qualitySlider.addEventListener('input', function() {
    qualityValue.textContent = this.value;
});

setupDragAndDrop(imageUpload, imageFile, (file) => {
    if (file.type.startsWith('image/')) {
        imageFileData = file;
        showFileInfo(file.name, 'imageFileInfo', 'imageFileName');
        processBtn.disabled = false;
    } else {
        showAlert('请选择图片文件', 'danger', 'imageResult');
    }
});

imageFile.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        imageFileData = file;
        showFileInfo(file.name, 'imageFileInfo', 'imageFileName');
        processBtn.disabled = false;
    }
});

processBtn.addEventListener('click', function() {
    if (!imageFileData) {
        showAlert('请先选择图片文件', 'danger', 'imageResult');
        return;
    }
    processImage();
});

function processImage() {
    const formData = new FormData();
    formData.append('file', imageFileData);
    formData.append('format', document.getElementById('imageFormat').value);
    formData.append('quality', qualitySlider.value);
    formData.append('max_size', document.getElementById('imageMaxSize').value);
    
    const progressDiv = document.getElementById('imageProgress');
    const progressBar = progressDiv.querySelector('.progress-bar');
    const resultDiv = document.getElementById('imageResult');
    
    progressDiv.classList.remove('d-none');
    progressBar.style.width = '0%';
    processBtn.disabled = true;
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
        
        showAlert('处理成功！文件已下载', 'success', 'imageResult');
    })
    .catch(error => {
        showAlert(error.error || '处理失败', 'danger', 'imageResult');
    })
    .finally(() => {
        setTimeout(() => {
            progressDiv.classList.add('d-none');
            processBtn.disabled = false;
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


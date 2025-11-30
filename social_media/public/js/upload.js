let fileinput = document.getElementById('fileinput');
let previewbox = document.getElementById('previewbox');
let previewimg = document.getElementById('previewimg');
let captionbox = document.getElementById('captionbox');
let submitbtn = document.getElementById('submitbtn');
let uploadform = document.getElementById('uploadform');

fileinput.addEventListener('change', function(e) {
    let file = e.target.files[0];
    
    if (file) {
        if (!file.type.startsWith('image/')) {
            alert('Please pick an image file');
            fileinput.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('File too big. Use image under 5MB');
            fileinput.value = '';
            return;
        }

        let reader = new FileReader();
        
        reader.onload = function(e) {
            previewimg.src = e.target.result;
            previewbox.style.display = 'block';
            captionbox.style.display = 'block';
            submitbtn.style.display = 'block';
        }
        
        reader.readAsDataURL(file);
    }
});

uploadform.addEventListener('submit', function(e) {
    if (!fileinput.files[0]) {
        e.preventDefault();
        alert('Please pick a photo first');
        return;
    }

    submitbtn.textContent = 'Sharing...';
    submitbtn.disabled = true;
});

document.addEventListener('DOMContentLoaded', function() {
    let uploadbox = document.querySelector('.uploadbox');
    
    uploadbox.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadbox.style.borderColor = '#0095f6';
    });

    uploadbox.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadbox.style.borderColor = '#262626';
    });

    uploadbox.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadbox.style.borderColor = '#262626';
        
        let files = e.dataTransfer.files;
        if (files.length > 0) {
            fileinput.files = files;
            fileinput.dispatchEvent(new Event('change'));
        }
    });
});
// dashboard.js - Medical Bill Management Dashboard Interactivity

document.addEventListener('DOMContentLoaded', function () {
  const uploadArea = document.getElementById('upload-area');
  const fileInput = document.getElementById('file-input');
  const browseBtn = document.getElementById('browse-btn');

  // Drag and drop events
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
  });
  uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
  });
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    handleFiles(files);
  });

  // Browse button
  browseBtn.addEventListener('click', () => {
    fileInput.click();
  });

  // File input change
  fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
  });

  function handleFiles(files) {
    // For demo: just show file names and validate
    Array.from(files).forEach(file => {
      if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
        alert(`File type not supported: ${file.name}`);
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        alert(`File too large (max 10MB): ${file.name}`);
        return;
      }
      alert(`File ready to upload: ${file.name}`);
    });
  }
});

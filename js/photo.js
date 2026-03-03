/**
 * photo.js – Photo Upload & Preview Module
 * Handles file selection, drag-and-drop, preview, and removal.
 */

/** Currently selected photo as a base64 data URL (null if none) */
let currentPhotoDataUrl = null;

/**
 * Handle file input change event – reads the file and shows a preview.
 * @param {Event} event
 */
function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('Please upload a valid image (JPG or PNG).', 'error');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast('Image must be under 5MB.', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = e => {
    currentPhotoDataUrl = e.target.result;
    document.getElementById('photo-preview').src = currentPhotoDataUrl;
    document.getElementById('preview-wrap').classList.add('show');
    document.getElementById('upload-area').style.display = 'none';
  };
  reader.onerror = () => showToast('Failed to read image file.', 'error');
  reader.readAsDataURL(file);
}

/** Remove the selected photo and reset the upload area */
function removePhoto() {
  currentPhotoDataUrl = null;
  const fileInput = document.getElementById('f-photo');
  if (fileInput) fileInput.value = '';
  document.getElementById('preview-wrap').classList.remove('show');
  document.getElementById('upload-area').style.display = '';
}

/** Set up drag-and-drop on the upload area */
function initDragDrop() {
  const area = document.getElementById('upload-area');
  if (!area) return;

  area.addEventListener('dragover', e => {
    e.preventDefault();
    area.classList.add('drag-over');
  });

  area.addEventListener('dragleave', () => {
    area.classList.remove('drag-over');
  });

  area.addEventListener('drop', e => {
    e.preventDefault();
    area.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      // Simulate file input change
      handlePhotoUpload({ target: { files: [file] } });
    }
  });
}

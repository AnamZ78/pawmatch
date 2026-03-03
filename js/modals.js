/**
 * modals.js – Modal Management Module
 * Opens, closes, and populates all modals (detail, form, confirm).
 */

// ─── Generic helpers ───────────────────────────────────────────────────────

/** Open a modal overlay by ID */
function openModalEl(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

/** Close a modal overlay by ID */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Detail Modal ──────────────────────────────────────────────────────────

/**
 * Populate and open the detail view modal for a given profile.
 * @param {string} id – profile ID
 */
function openDetailModal(id) {
  const p = profiles.find(x => x.id === id);
  if (!p) return;

  const photo      = document.getElementById('dm-photo');
  const noPhoto    = document.getElementById('dm-no-photo');
  const overlay    = document.getElementById('dm-overlay');
  const titleWrap  = document.getElementById('dm-title-wrap');
  const nameNoPhoto = document.getElementById('dm-name-nophoto');

  if (p.photo) {
    // Show photo with overlay title
    photo.src = p.photo;
    photo.style.display = '';
    noPhoto.style.display = 'none';
    overlay.style.display = '';
    titleWrap.style.display = '';
    nameNoPhoto.style.display = 'none';
    document.getElementById('dm-dogname').textContent = p.dogName;
    document.getElementById('dm-breed-age').textContent = `${p.breed} · ${p.age} yrs · ${cap(p.gender)}`;
  } else {
    // No photo – show emoji placeholder and text header below
    photo.style.display = 'none';
    noPhoto.style.display = '';
    overlay.style.display = 'none';
    titleWrap.style.display = 'none';
    nameNoPhoto.style.display = '';
    document.getElementById('dm-dogname2').textContent = p.dogName;
    document.getElementById('dm-breed-age2').textContent = `${p.breed} · ${p.age} yrs · ${cap(p.gender)}`;
  }

  // Populate details
  document.getElementById('dm-breed').textContent  = p.breed;
  document.getElementById('dm-age').textContent    = `${p.age} year${p.age != 1 ? 's' : ''}`;
  document.getElementById('dm-gender').textContent = cap(p.gender) + (p.gender === 'male' ? ' ♂' : ' ♀');
  document.getElementById('dm-size').textContent   = cap(p.size);
  document.getElementById('dm-desc').textContent   = p.description;

  // Populate owner contact
  document.getElementById('dm-owner').textContent = p.ownerName;
  document.getElementById('dm-phone').textContent = '📞 ' + p.phone;
  document.getElementById('dm-addr').textContent  = '📍 ' + p.address;

  openModalEl('detail-modal');
}

/** Close detail modal only if clicking outside it */
function closeDetailModal(event) {
  if (event && event.target.id !== 'detail-modal') return;
  closeModal('detail-modal');
}

// ─── Form Modal ────────────────────────────────────────────────────────────

/** Open the form modal in "create" mode */
function openCreateModal() {
  editingId = null;
  clearForm();
  clearFormErrors();
  document.getElementById('form-title').textContent    = 'Create Dog Profile';
  document.getElementById('form-subtitle').textContent = 'Fill in the details to list your dog';
  document.getElementById('submit-btn').textContent    = '🐾 Save Profile';
  openModalEl('form-modal');
}

/**
 * Open the form modal pre-filled for editing an existing profile.
 * @param {string} id – profile ID
 */
function openEditModal(id) {
  const p = profiles.find(x => x.id === id);
  if (!p) return;

  editingId = id;
  clearFormErrors();

  // Populate form fields
  document.getElementById('f-owner').value   = p.ownerName;
  document.getElementById('f-phone').value   = p.phone;
  document.getElementById('f-addr').value    = p.address;
  document.getElementById('f-dogname').value = p.dogName;
  document.getElementById('f-breed').value   = p.breed;
  document.getElementById('f-age').value     = p.age;
  document.getElementById('f-gender').value  = p.gender;
  document.getElementById('f-size').value    = p.size;
  document.getElementById('f-desc').value    = p.description;

  // Restore photo if present
  if (p.photo) {
    currentPhotoDataUrl = p.photo;
    document.getElementById('photo-preview').src = p.photo;
    document.getElementById('preview-wrap').classList.add('show');
    document.getElementById('upload-area').style.display = 'none';
  } else {
    removePhoto();
  }

  document.getElementById('form-title').textContent    = 'Edit Dog Profile';
  document.getElementById('form-subtitle').textContent = `Editing ${p.dogName}'s profile`;
  document.getElementById('submit-btn').textContent    = '💾 Update Profile';
  openModalEl('form-modal');
}

/** Close form modal only if clicking outside it */
function closeFormModal(event) {
  if (event && event.target.id !== 'form-modal') return;
  closeModal('form-modal');
}

/** Reset all form inputs to blank */
function clearForm() {
  ['f-owner','f-phone','f-addr','f-dogname','f-breed','f-age','f-desc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('f-gender').value = '';
  document.getElementById('f-size').value   = '';
  removePhoto();
}

// ─── Confirm Modal ─────────────────────────────────────────────────────────

/** ID of the profile pending deletion */
let deletingId = null;

/**
 * Show the delete-confirmation dialog.
 * @param {string} id – profile ID
 */
function askDelete(id) {
  deletingId = id;
  openModalEl('confirm-modal');
}

/** Close confirm modal only if clicking outside it */
function closeConfirm(event) {
  if (event && event.target.id !== 'confirm-modal') return;
  closeModal('confirm-modal');
  deletingId = null;
}

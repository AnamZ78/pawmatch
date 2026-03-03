/**
 * crud.js – CRUD Operations Module
 * Create, Read, Update, Delete for dog profiles.
 */

/** ID of the profile currently being edited (null when creating) */
let editingId = null;

/**
 * Validate and submit the form – either creates or updates a profile.
 * Called by the "Save Profile" / "Update Profile" button.
 */
function submitForm() {
  // Step 1: Validate all fields
  if (!validateForm()) {
    showToast('Please fix the highlighted fields.', 'error');
    return;
  }

  // Step 2: Read form values
  const dogName   = document.getElementById('f-dogname').value.trim();
  const ownerName = document.getElementById('f-owner').value.trim();

  // Step 3: Duplicate check
  if (isDuplicate(dogName, ownerName, editingId)) {
    showToast('A profile for this dog already exists!', 'error');
    return;
  }

  // Step 4: Build profile object
  const profile = {
    id:          editingId || genId(),
    ownerName,
    phone:       document.getElementById('f-phone').value.trim(),
    address:     document.getElementById('f-addr').value.trim(),
    dogName,
    breed:       document.getElementById('f-breed').value.trim(),
    age:         document.getElementById('f-age').value,
    gender:      document.getElementById('f-gender').value,
    size:        document.getElementById('f-size').value,
    description: document.getElementById('f-desc').value.trim(),
    photo:       currentPhotoDataUrl || null,
    createdAt:   editingId
      ? (profiles.find(p => p.id === editingId)?.createdAt || Date.now())
      : Date.now(),
  };

  // Step 5: Insert or update
  if (editingId) {
    const idx = profiles.findIndex(p => p.id === editingId);
    if (idx !== -1) profiles[idx] = profile;
    showToast(`${profile.dogName}'s profile updated! 🐾`, 'success');
  } else {
    profiles.unshift(profile); // newest first
    showToast(`${profile.dogName} is now on PawMatch! 🎉`, 'success');
  }

  // Step 6: Persist and refresh UI
  saveProfiles();
  populateBreedFilter();
  applyFilters();
  closeModal('form-modal');
}

/**
 * Execute the deletion after the user confirms.
 * Reads deletingId set by askDelete() in modals.js.
 */
function confirmDelete() {
  if (!deletingId) return;

  const profile = profiles.find(p => p.id === deletingId);
  profiles = profiles.filter(p => p.id !== deletingId);

  saveProfiles();
  populateBreedFilter();
  applyFilters();
  closeModal('confirm-modal');
  showToast(`${profile ? profile.dogName : 'Profile'} removed.`, 'error');
  deletingId = null;
}

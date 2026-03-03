/**
 * render.js – UI Rendering Module
 * Builds and inserts profile cards into the DOM.
 */

const SIZE_LABELS = {
  small: 'Small 🐩',
  medium: 'Medium 🐕',
  large: 'Large 🐕‍🦺',
};

/**
 * Render a list of profiles into the grid.
 * Shows an empty state if the array is empty.
 * @param {Array} data – array of profile objects
 */
function renderGrid(data) {
  const grid = document.getElementById('profile-grid');
  grid.innerHTML = '';

  if (!data || data.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="es-icon">🐾</div>
        <h2>No pups found yet!</h2>
        <p>Be the first to add your dog's profile and find playdate partners in your area.</p>
        <button class="btn btn-primary" onclick="openCreateModal()">＋ Add Your Dog</button>
      </div>`;
    return;
  }

  data.forEach((profile, index) => {
    const card = createCard(profile, index);
    grid.appendChild(card);
  });

  updateStats();
}

/**
 * Create a single profile card DOM element.
 * @param {Object} p – profile object
 * @param {number} index – position in list (used for animation delay)
 * @returns {HTMLElement}
 */
function createCard(p, index) {
  const card = document.createElement('div');
  card.className = 'profile-card';
  card.style.animationDelay = Math.min(index * 0.05, 0.5) + 's';

  const genderIcon = p.gender === 'male' ? '♂' : '♀';
  const genderClass = p.gender === 'male' ? 'gender-m' : 'gender-f';
  const sizeLabel = SIZE_LABELS[p.size] || p.size;
  const ageLabel = `${p.age} yr${p.age != 1 ? 's' : ''}`;

  // Build photo section – show placeholder if no photo
  const photoHTML = p.photo
    ? `<img
        class="card-photo"
        src="${esc(p.photo)}"
        alt="${esc(p.dogName)}"
        onerror="this.parentElement.innerHTML='<div class=card-photo-placeholder><div class=ph-icon>🐶</div><div class=ph-text>No Photo</div></div>'"
      />`
    : `<div class="card-photo-placeholder">
        <div class="ph-icon">🐶</div>
        <div class="ph-text">No Photo</div>
       </div>`;

  card.innerHTML = `
    <div class="card-photo-wrap">
      ${photoHTML}
      <div class="card-badge">${sizeLabel}</div>
      <div class="card-gender-badge ${genderClass}">${genderIcon}</div>
    </div>
    <div class="card-body">
      <div class="card-name">${esc(p.dogName)}</div>
      <div class="card-breed">${esc(p.breed)}</div>
      <div class="card-meta">
        <span class="meta-chip">${ageLabel}</span>
        <span class="meta-chip amber">${cap(p.gender)}</span>
      </div>
      <p class="card-desc">${esc(p.description)}</p>
    </div>
    <div class="card-footer">
      <button class="btn btn-view"   onclick="openDetailModal('${p.id}')">View Details</button>
      <button class="btn btn-edit"   onclick="openEditModal('${p.id}')" title="Edit">✏️</button>
      <button class="btn btn-delete" onclick="askDelete('${p.id}')" title="Delete">🗑️</button>
    </div>`;

  return card;
}

/** Update hero stats counters */
function updateStats() {
  document.getElementById('stat-dogs').textContent = profiles.length;
  const uniqueBreeds = new Set(profiles.map(p => p.breed.toLowerCase())).size;
  document.getElementById('stat-breeds').textContent = uniqueBreeds;
}

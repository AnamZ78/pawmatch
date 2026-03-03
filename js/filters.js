/**
 * filters.js – Search & Filter Module
 * Handles live search, dropdown filters, and breed population.
 */

/**
 * Read all filter values and re-render the grid with matching profiles.
 * Called on every input/change event.
 */
function applyFilters() {
  const search = (document.getElementById('search-input').value || '').toLowerCase().trim();
  const breed  = (document.getElementById('filter-breed').value || '').toLowerCase();
  const size   = document.getElementById('filter-size').value || '';
  const gender = document.getElementById('filter-gender').value || '';
  const age    = document.getElementById('filter-age').value || '';

  const hasFilter = search || breed || size || gender || age;
  document.getElementById('clear-btn').classList.toggle('visible', !!hasFilter);

  const filtered = profiles.filter(p => {
    if (search && !p.dogName.toLowerCase().includes(search)) return false;
    if (breed  && !p.breed.toLowerCase().includes(breed))   return false;
    if (size   && p.size   !== size)   return false;
    if (gender && p.gender !== gender) return false;
    if (age) {
      const a = parseFloat(p.age);
      if (age === 'puppy'  && a >= 1)              return false;
      if (age === 'young'  && (a < 1 || a >= 3))  return false;
      if (age === 'adult'  && (a < 3 || a >= 7))  return false;
      if (age === 'senior' && a < 7)               return false;
    }
    return true;
  });

  renderGrid(filtered);

  // Update result count label
  const countEl = document.getElementById('filter-count');
  countEl.textContent = hasFilter
    ? `${filtered.length} dog${filtered.length !== 1 ? 's' : ''} found`
    : `${profiles.length} dog${profiles.length !== 1 ? 's' : ''} listed`;
}

/** Reset all filter controls and re-render full list */
function clearFilters() {
  ['search-input', 'filter-breed', 'filter-size', 'filter-gender', 'filter-age'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('clear-btn').classList.remove('visible');
  applyFilters();
}

/**
 * Rebuild the breed <select> dropdown from current profiles.
 * Preserves the user's current selection if still valid.
 */
function populateBreedFilter() {
  const breeds = [...new Set(profiles.map(p => p.breed.trim()).filter(Boolean))].sort();
  const sel = document.getElementById('filter-breed');
  const current = sel.value;

  sel.innerHTML = '<option value="">All Breeds</option>' +
    breeds.map(b => `<option value="${esc(b.toLowerCase())}">${esc(b)}</option>`).join('');

  sel.value = current; // restore previous selection if still present
}

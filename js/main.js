/**
 * main.js – Application Entry Point
 * Bootstraps PawMatch on page load.
 */

(function init() {
  // 1. Load profiles from localStorage
  loadProfiles();

  // 2. Seed with demo data on very first visit
  if (profiles.length === 0) {
    profiles = SEED_PROFILES;
    saveProfiles();
  }

  // 3. Populate breed filter dropdown
  populateBreedFilter();

  // 4. Render all profiles (no filters active yet)
  applyFilters();

  // 5. Update hero stats
  updateStats();

  // 6. Enable drag-and-drop on the photo upload area
  initDragDrop();
})();

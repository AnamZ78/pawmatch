/**
 * ui.js – UI Utilities Module
 * Toast notifications, helper functions, scroll, keyboard shortcuts.
 */

// ─── Toast Notifications ───────────────────────────────────────────────────

const TOAST_ICONS = { success: '✅', error: '❌', default: '🐾' };

/**
 * Show a toast notification.
 * @param {string} message
 * @param {'success'|'error'|'default'} type
 */
function showToast(message, type = 'default') {
  const wrap = document.getElementById('toast-wrap');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${TOAST_ICONS[type] || TOAST_ICONS.default}</span>
    <span class="toast-msg">${esc(message)}</span>`;
  wrap.appendChild(toast);

  // Auto-dismiss after 3.5 s with fade-out animation
  setTimeout(() => {
    toast.classList.add('out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 3500);
}

// ─── String Utilities ──────────────────────────────────────────────────────

/**
 * Escape HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Capitalise the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
function cap(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

// ─── Scroll ────────────────────────────────────────────────────────────────

/** Smooth-scroll to the filter bar / grid section */
function scrollToGrid() {
  document.getElementById('filter-bar').scrollIntoView({ behavior: 'smooth' });
}

// ─── Keyboard Shortcuts ────────────────────────────────────────────────────

/** Close any open modal on Escape key */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal('detail-modal');
    closeModal('form-modal');
    closeModal('confirm-modal');
  }
});

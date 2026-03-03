/**
 * validation.js – Form Validation Module
 * Validates all form fields and shows/hides error messages.
 */

/**
 * Validate an Indian mobile number (starts with 6-9, 10 digits).
 * @param {string} phone
 * @returns {boolean}
 */
function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/[\s\-()+]/g, ''));
}

/**
 * Run validation on all form fields.
 * Applies .error class to inputs and shows .error-msg spans.
 * @returns {boolean} true if all fields are valid
 */
function validateForm() {
  let isValid = true;

  const rules = [
    { id: 'f-owner',   errId: 'e-owner',   check: v => v.trim().length >= 2 },
    { id: 'f-phone',   errId: 'e-phone',   check: v => validatePhone(v) },
    { id: 'f-addr',    errId: 'e-addr',    check: v => v.trim().length >= 5 },
    { id: 'f-dogname', errId: 'e-dogname', check: v => v.trim().length >= 1 },
    { id: 'f-breed',   errId: 'e-breed',   check: v => v.trim().length >= 1 },
    { id: 'f-age',     errId: 'e-age',     check: v => v !== '' && +v >= 0 && +v <= 25 },
    { id: 'f-gender',  errId: 'e-gender',  check: v => v !== '' },
    { id: 'f-size',    errId: 'e-size',    check: v => v !== '' },
    { id: 'f-desc',    errId: 'e-desc',    check: v => v.trim().length >= 10 },
  ];

  rules.forEach(rule => {
    const input = document.getElementById(rule.id);
    const errEl = document.getElementById(rule.errId);
    const passed = rule.check(input.value);
    input.classList.toggle('error', !passed);
    errEl.classList.toggle('show', !passed);
    if (!passed) isValid = false;
  });

  return isValid;
}

/** Remove all error styling and messages from the form */
function clearFormErrors() {
  const inputIds = ['f-owner','f-phone','f-addr','f-dogname','f-breed','f-age','f-gender','f-size','f-desc'];
  const errIds   = ['e-owner','e-phone','e-addr','e-dogname','e-breed','e-age','e-gender','e-size','e-desc'];

  inputIds.forEach(id => document.getElementById(id)?.classList.remove('error'));
  errIds.forEach(id => document.getElementById(id)?.classList.remove('show'));
}

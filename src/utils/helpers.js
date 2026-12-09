/**
 * Format an email or inquiry payload cleanly before sending.
 * @param {string} value
 * @returns {string}
 */
export function sanitizeText(value = '') {
  return String(value).trim().replace(/\s+/g, ' ');
}

/**
 * Validate standard email format.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

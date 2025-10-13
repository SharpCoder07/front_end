// utils/formatLabel.js

/**
 * Converts backend values like:
 *   "information-technology" → "Information Technology"
 *   "finance_department" → "Finance Department"
 *   "hr" → "Hr"
 *   "data science" → "Data Science"
 *
 * Handles:
 *  - Hyphens (-), underscores (_), and multiple spaces
 *  - Capitalizes every word
 *  - Removes extra whitespace
 *
 * @param {string} value
 * @returns {string} Formatted label
 */
export function formatLabel(value = '') {
  return value
    .toString()
    .trim()
    .replace(/[-_]+/g, ' ') // replace hyphens/underscores with spaces
    .replace(/\s{2,}/g, ' ') // collapse multiple spaces
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase()); // capitalize each word
}

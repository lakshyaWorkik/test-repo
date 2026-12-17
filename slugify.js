/**
 * Turns text into a dash-separated, lowercase slug.
 * Trims the input, lowercases it, and joins its whitespace-separated words with "-".
 *
 * @param {string} text
 * @returns {string}
 */
function slugify(text) {
  return text.trim().toLowerCase().split(/\s+/).filter(Boolean).join('-');
}

module.exports = { slugify };

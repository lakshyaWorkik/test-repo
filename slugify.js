/**
 * Turns text into a dash-separated, lowercase slug.
 * Trims and lowercases the input, drops punctuation and symbols,
 * and joins the remaining words with "-". Letters and digits from any script are kept.
 *
 * @param {string} text
 * @returns {string}
 */
function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .join('-');
}

module.exports = { slugify };

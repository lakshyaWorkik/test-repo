'use strict';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Returns the English month name for a month number.
 *
 * @param {number} n Month number from 1 (January) to 12 (December).
 * @returns {string} The English month name.
 * @throws {RangeError} If n is not an integer from 1 to 12.
 */
function monthName(n) {
  if (!Number.isInteger(n) || n < 1 || n > 12) {
    throw new RangeError(`Month must be an integer from 1 to 12, got ${n}`);
  }
  return MONTH_NAMES[n - 1];
}

module.exports = { monthName };

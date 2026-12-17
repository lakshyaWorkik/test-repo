'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { monthName } = require('./date');

test('returns the English name for months 1 to 12', () => {
  const expected = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  expected.forEach((name, i) => {
    assert.equal(monthName(i + 1), name);
  });
});

test('throws RangeError for 0, 13 and negative numbers', () => {
  for (const n of [0, 13, -1]) {
    assert.throws(() => monthName(n), RangeError);
  }
});

test('throws RangeError for non-integer values', () => {
  for (const n of [1.5, NaN, Infinity, '5', null, undefined]) {
    assert.throws(() => monthName(n), RangeError);
  }
});

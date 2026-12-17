const assert = require('node:assert');
const { slugify } = require('./slugify');

const cases = [
  ['Hello World', 'hello-world'],
  ['  Hello World  ', 'hello-world'],
  ['already-slug', 'already-slug'],
  ['Multiple   spaces\there', 'multiple-spaces-here'],
  ['SINGLE', 'single'],
  ['', ''],
  ['   ', ''],
];

for (const [input, expected] of cases) {
  assert.strictEqual(slugify(input), expected, `slugify(${JSON.stringify(input)})`);
}

console.log(`slugify: ${cases.length} tests passed`);

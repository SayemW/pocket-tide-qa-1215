// With formatter.mjs alongside this file, run: node formatter.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { formatTide } from './formatter.mjs';

// Independent expectations use 1 ft = 0.3048 m exactly.
const examples = [
  ['0', '0.00 m / 0.00 ft'],
  ['-0.0001', '0.00 m / 0.00 ft'],
  ['  +1.25\n', '1.25 m / 4.10 ft'],
  ['-0.75', '-0.75 m / -2.46 ft'],
  ['.5', '0.50 m / 1.64 ft'],
  ['1.', '1.00 m / 3.28 ft'],
  ['0.762', '0.76 m / 2.50 ft'], // Convert before rounding metres.
  ['1.005', '1.01 m / 3.30 ft'],
  ['-1.005', '-1.01 m / -3.30 ft'],
  ['0.00152399999999999999999', '0.00 m / 0.00 ft'],
  ['0.001524', '0.00 m / 0.01 ft'], // Exactly half a hundredth of a foot.
  ['-0.001524', '0.00 m / -0.01 ft'],
];

for (const [input, expected] of examples) {
  test(`format ${JSON.stringify(input)}`, () => {
    assert.equal(formatTide(input), expected);
  });
}

const invalid = 'Enter a decimal height in metres.';

test('allow 40 characters after trimming and preserve large integers', () => {
  // 381 m equals 1250 ft. Scaling both keeps the conversion exact.
  const zeros = '0'.repeat(37);
  const limit = '381' + zeros;
  assert.equal(formatTide(` ${limit} `), `${limit}.00 m / 1250${zeros}.00 ft`);
  assert.equal(formatTide('-' + limit), invalid);
});

for (const input of ['', '  ', '.', '+', '-.', '1,25', '1 2', '1e2', '1.2.3', '2 m', 'Infinity']) {
  test(`reject ${JSON.stringify(input)}`, () => {
    assert.equal(formatTide(input), invalid);
  });
}

test('reject non-string inputs without coercion', () => {
  for (const input of [null, undefined, 1.25, ['1.25']]) {
    assert.equal(formatTide(input), invalid);
  }
});

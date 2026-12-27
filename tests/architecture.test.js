import assert from 'node:assert/strict';
import fs from 'node:fs';

const required = [
  'client',
  'server',
  'docs',
  'tests',
  'scripts',
  'README.md',
  'package.json'
];

for (const item of required) {
  assert.equal(fs.existsSync(item), true, `Missing required repository item: ${item}`);
}

console.log('Architecture test passed.');

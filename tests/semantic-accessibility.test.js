import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../client/index.html', import.meta.url), 'utf8');
const jsx = fs.readFileSync(new URL('../client/src/main.jsx', import.meta.url), 'utf8');

assert.match(html, /<!doctype html>/i);
assert.match(html, /<html lang="en">/i);
assert.match(jsx, /<header[ >]/);
assert.match(jsx, /<aside[ >]/);
assert.match(jsx, /<nav[ >]/);
assert.match(jsx, /<main id="main-content"/);
assert.match(jsx, /<section[ >]/);
assert.match(jsx, /<article[ >]/);
assert.match(jsx, /<footer[ >]/);
assert.match(jsx, /<table>/);
assert.match(jsx, /<caption>/);
assert.match(jsx, /scope="col"/);
assert.match(jsx, /<fieldset>/);
assert.match(jsx, /<legend>/);
assert.match(jsx, /aria-describedby=/);
assert.match(jsx, /role="dialog"/);
assert.match(jsx, /role="status"/);
console.log('Semantic HTML5 and accessibility structure checks passed.');

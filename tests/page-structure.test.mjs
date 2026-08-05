import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

for (const landmark of ['<header', '<main', '<footer']) {
  assert.ok(html.includes(landmark));
}

assert.match(html, /id="market-form"/);
assert.match(html, /id="email"/);
assert.match(html, /class="route-map"/);
assert.doesNotMatch(html, /search-grid" aria-hidden/);

const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
for (const token of ['--forest', '--cobalt', 'prefers-reduced-motion']) {
  assert.ok(css.includes(token));
}

const js = await readFile(new URL('../app.js', import.meta.url), 'utf8');
assert.match(js, /form\.addEventListener\('submit'/);
assert.match(js, /Please enter a valid email address/);
assert.match(js, /You're on the list/);

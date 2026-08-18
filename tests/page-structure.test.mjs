import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/page.jsx', import.meta.url), 'utf8');
assert.match(page, /Pedram Nasiri/);
assert.match(page, /Sales Representative/);
assert.match(page, /tel:\+16478399647/);
assert.match(page, /remax-ycr-cream\.png/);
assert.match(page, /headshot-pedram-nasiri\.webp/);

const css = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
for (const token of ['--remax-red', '--remax-navy', 'prefers-reduced-motion']) {
  assert.ok(css.includes(token));
}
assert.equal((page.match(/tel:\+16478399647/g) || []).length, 4);
assert.doesNotMatch(
  css,
  /\.header-contact\s*>\s*span\s*\{[^}]*display:\s*none[^}]*\}/,
  'the header representative line must remain visible at every breakpoint',
);

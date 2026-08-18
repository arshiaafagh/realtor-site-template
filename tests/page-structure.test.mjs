import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/page.jsx', import.meta.url), 'utf8');
assert.match(page, /Pedram Nasiri/);
assert.match(page, /Sales Representative/);
assert.match(page, /tel:\+16478399647/);
assert.match(page, /remax-ycr-cream\.png/);
assert.match(page, /headshot-pedram-nasiri\.webp/);

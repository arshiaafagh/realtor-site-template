import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/page.jsx', import.meta.url), 'utf8');
const component = await readFile(new URL('../app/components/LeadCapture.jsx', import.meta.url), 'utf8');
assert.match(page, /Pedram Nasiri/);
assert.match(page, /Sales Representative/);
assert.match(page, /tel:\+16478399647/);
assert.match(page, /remax-ycr-cream\.png/);
assert.match(page, /headshot-pedram-nasiri\.webp/);

const css = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
for (const token of ['--remax-red', '--remax-navy', 'prefers-reduced-motion']) {
  assert.ok(css.includes(token));
}
assert.match(css, /\.city-rail\.is-revealed\s+\.route-map\s+path\s*\{[^}]*stroke-dashoffset:\s*0/);
assert.equal(((page + component).match(/tel:\+16478399647/g) || []).length, 4);
assert.doesNotMatch(
  css,
  /\.header-contact\s*>\s*span\s*\{[^}]*display:\s*none[^}]*\}/,
  'the header representative line must remain visible at every breakpoint',
);

assert.match(component, /^['\"]use client['\"]/);
assert.match(component, /Please enter a valid email address/);
assert.match(component, /This is a demo preview\. No information was submitted\./);
assert.doesNotMatch(component, /You’re on the list|on its way soon|noValidate/);
assert.match(component, /onInvalid=\{onInvalid\}/);
assert.match(component, /checkValidity\(\)/);
assert.match(component, /matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
assert.match(page, /<LeadCapture \/>/);
assert.match(page, /<br className="hero-title-break"\s*\/>{' '}move through the city\./);
assert.match(css, /\.hero-title-break\s*\{[^}]*display:\s*none/);
assert.match(css, /\.hero-headshot\s*\{[^}]*right:\s*-?\d+(?:px|vw)[^}]*opacity:\s*\.?(?:[6-9]|1)/);

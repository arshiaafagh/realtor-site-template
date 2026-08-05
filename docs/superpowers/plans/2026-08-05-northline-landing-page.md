# Northline Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a concise, polished GTA real-estate landing page that demonstrates dummy listings and converts visitors to sold-data access or a weekly market update.

**Architecture:** A no-build static website keeps the landing page portable. `index.html` owns semantic content; `styles.css` owns the responsive city-atlas design system; `app.js` owns only form state and the single reduced-motion-safe route reveal.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript.

## Global Constraints

- Render only dummy inventory until a TRREB feed is available, and label it as sample data.
- Deliver one page only: hero, compact listing rail, city discovery with email capture, footer.
- Keep the forest/mineral/cobalt palette and use cobalt as the page's only accent.
- Respect `prefers-reduced-motion`; do not make search or account-gate claims that imply implemented backend access.

---

### Task 1: Establish the responsive document shell

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `app.js`

**Interfaces:**
- Produces a static page whose interactive elements are wired by `app.js` using `#market-form`, `#email`, and `#form-status`.

- [ ] **Step 1: Write a failing structural check**

Create `tests/page-structure.test.mjs`:

```js
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
for (const landmark of ['<header', '<main', '<footer']) assert.ok(html.includes(landmark));
assert.match(html, /id="market-form"/);
assert.match(html, /id="email"/);
```

- [ ] **Step 2: Run the check to verify it fails**

Run: `node tests/page-structure.test.mjs`

Expected: failure because `index.html` does not exist.

- [ ] **Step 3: Build the semantic page shell**

Create the document with the Northline header, hero, four sample listing articles, four city links, labelled email capture form and footer. Link `styles.css` and defer `app.js`. Set every placeholder listing and market figure next to visible sample-data language.

- [ ] **Step 4: Run the check to verify it passes**

Run: `node tests/page-structure.test.mjs`

Expected: process exits 0.

### Task 2: Translate the city-atlas visual system

**Files:**
- Modify: `styles.css`

**Interfaces:**
- Consumes the semantic classes and IDs from `index.html`.
- Produces an adaptive hero, listing rail, city rail, form states and reduced-motion fallback.

- [ ] **Step 1: Write a failing visual-token check**

Append to `tests/page-structure.test.mjs`:

```js
const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
for (const token of ['--forest', '--cobalt', 'prefers-reduced-motion']) assert.ok(css.includes(token));
```

- [ ] **Step 2: Run the check to verify it fails**

Run: `node tests/page-structure.test.mjs`

Expected: assertion failure for a missing CSS token.

- [ ] **Step 3: Implement the visual system**

Define mineral, forest, slate and cobalt tokens. Create the asymmetric photo-backed hero with a dark search panel, the four-card listing rail, varied city image tiles and a compact form block. Use responsive CSS grid and `clamp()` typography; keep all controls keyboard focused and touch-safe.

- [ ] **Step 4: Run the check to verify it passes**

Run: `node tests/page-structure.test.mjs`

Expected: process exits 0.

### Task 3: Add lead-capture behavior

**Files:**
- Modify: `app.js`
- Modify: `tests/page-structure.test.mjs`

**Interfaces:**
- `app.js` reads the `#market-form` submit event and writes status text to `#form-status`.

- [ ] **Step 1: Write a failing behaviour check**

Append to `tests/page-structure.test.mjs`:

```js
const js = await readFile(new URL('../app.js', import.meta.url), 'utf8');
assert.match(js, /form\.addEventListener\('submit'/);
assert.match(js, /Please enter a valid email address/);
assert.match(js, /You're on the list/);
```

- [ ] **Step 2: Run the check to verify it fails**

Run: `node tests/page-structure.test.mjs`

Expected: assertion failure for missing form behavior.

- [ ] **Step 3: Implement the minimal interaction**

Validate email format on submit, show an inline recovery message when invalid, show a success message and reset the input when valid. Add a single route-line reveal class only when motion is allowed.

- [ ] **Step 4: Run the check to verify it passes**

Run: `node tests/page-structure.test.mjs`

Expected: process exits 0.

### Task 4: Render and inspect the reduced surface

**Files:**
- Verify: `index.html`, `styles.css`, `app.js`

- [ ] **Step 1: Serve the page locally**

Run: `python3 -m http.server 4173`

- [ ] **Step 2: Capture desktop and mobile screenshots**

Use the browser at `http://localhost:4173` at 1440px and 390px widths. Verify legible hero text, no horizontal overflow, functional form states and a visible sample-data disclosure.

- [ ] **Step 3: Run final static check**

Run: `node tests/page-structure.test.mjs`

Expected: process exits 0.

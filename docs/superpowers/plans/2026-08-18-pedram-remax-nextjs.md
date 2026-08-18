# Pedram Nasiri RE/MAX Next.js Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a Vercel-ready Next.js App Router landing page that preserves the existing page while applying Pedram Nasiri and RE/MAX / Your Community Realty branding.

**Architecture:** The App Router `app/page.jsx` will own the static landing page and compose a small client-only `LeadCapture` component for form feedback and route animation. `app/layout.jsx` supplies metadata and the root document, global CSS reproduces the established layout with a RE/MAX red/navy system, and all local branding assets live under `public/`.

**Tech Stack:** Next.js 16 App Router, React, CSS, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-08-18-pedram-remax-nextjs-design.md`

## Global Constraints

- Deliver exactly one static landing route and introduce no listing feed, CMS, account system, or server-side mutation.
- Use the supplied split RE/MAX / Your Community Realty logo variants and the supplied Pedram Nasiri headshot as local `public/` assets.
- Present Pedram Nasiri as `Sales Representative` and make `647-839-9647` a working `tel:+16478399647` link in the header, hero, contact panel, and footer.
- Use RE/MAX navy, RE/MAX red, white, and cool-neutral supporting colors; preserve the page’s editorial, squared, accessible visual language.
- Keep current responsive behavior, semantic landmarks, focus states, form feedback, and `prefers-reduced-motion` support.

---

### Task 1: Establish the Next.js application shell

**Files:**
- Create: `package.json`
- Create: `app/layout.jsx`
- Create: `app/page.jsx`
- Create: `app/globals.css`
- Create: `public/headshot-pedram-nasiri.webp`
- Create: `public/remax-ycr-dark.png`
- Create: `public/remax-ycr-cream.png`
- Modify: `tests/page-structure.test.mjs`

**Interfaces:**
- `app/layout.jsx` default-exports `RootLayout({ children })` and exports `metadata`.
- `app/page.jsx` default-exports `Home()` at `/`.
- `public/*` assets are referenced from `app/page.jsx` by root-relative paths.

- [ ] **Step 1: Write a failing Next.js page-contract test**

Replace the existing static-file assertions in `tests/page-structure.test.mjs` with checks for the migrated surface:

```js
const page = await readFile(new URL('../app/page.jsx', import.meta.url), 'utf8');
assert.match(page, /Pedram Nasiri/);
assert.match(page, /Sales Representative/);
assert.match(page, /tel:\+16478399647/);
assert.match(page, /remax-ycr-cream\.png/);
assert.match(page, /headshot-pedram-nasiri\.webp/);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node tests/page-structure.test.mjs`

Expected: failure because `app/page.jsx` does not exist.

- [ ] **Step 3: Create the minimal App Router scaffold**

Create `package.json` with `dev`, `build`, `start`, and `test` scripts, plus current `next`, `react`, and `react-dom` dependencies. Create `app/layout.jsx` with a metadata export naming Pedram Nasiri and a root `<html lang="en">` / `<body>` layout. Move the static semantic landing-page markup into `app/page.jsx`, convert `class` to `className`, use local `/remax-ycr-cream.png` and `/headshot-pedram-nasiri.webp` paths, and keep the original sample-listing disclosures.

- [ ] **Step 4: Move supplied assets into public locations**

Copy `unnamed.webp` to `public/headshot-pedram-nasiri.webp`, `YCR Split Dark Logo.png` to `public/remax-ycr-dark.png`, and `YCR Split Cream Logo.png` to `public/remax-ycr-cream.png`. Preserve their image data unchanged.

- [ ] **Step 5: Run the page-contract test to verify it passes**

Run: `node tests/page-structure.test.mjs`

Expected: process exits 0.

- [ ] **Step 6: Commit the app shell**

```bash
git add package.json app public tests/page-structure.test.mjs
git commit -m "feat: migrate realtor landing page to Next.js"
```

### Task 2: Apply the RE/MAX/Pedram visual and contact system

**Files:**
- Modify: `app/page.jsx`
- Modify: `app/globals.css`
- Modify: `tests/page-structure.test.mjs`

**Interfaces:**
- CSS variables `--remax-red`, `--remax-navy`, and `--paper` are consumed by hero, primary actions, panels, focus states, and the city route.
- Each presenter contact uses the shared href `tel:+16478399647`.

- [ ] **Step 1: Write a failing brand-token and contact test**

Append these exact assertions to `tests/page-structure.test.mjs`:

```js
const css = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
for (const token of ['--remax-red', '--remax-navy', 'prefers-reduced-motion']) {
  assert.ok(css.includes(token));
}
assert.equal((page.match(/tel:\+16478399647/g) || []).length, 4);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node tests/page-structure.test.mjs`

Expected: failure because the brand CSS and four phone links have not been added.

- [ ] **Step 3: Implement the RE/MAX personalization**

Use `--remax-red: #e11d2e` for primary calls to action and route/focus signals; use `--remax-navy: #061a44` for dense information panels and dark overlays; retain white and a cool off-white reading surface. Replace the text wordmark with the supplied logo appropriate to each background. Add a fully legible representative line and phone link to header, hero, access panel, and footer. Position the local Pedram headshot as a right-aligned hero foreground image with `object-fit: contain`, preserving the GTA photo behind the existing headline and panel.

- [ ] **Step 4: Preserve responsive and accessible CSS**

Port the established grids and media queries to `app/globals.css`. Keep square control geometry, keyboard-visible `:focus-visible` rules, reduced-motion route fallback, responsive listing rail, and low-radius controls. At the mobile breakpoint, reorder or hide decorative portrait layers only when they compromise readable hero content.

- [ ] **Step 5: Run the brand contract test to verify it passes**

Run: `node tests/page-structure.test.mjs`

Expected: process exits 0.

- [ ] **Step 6: Commit the visual personalization**

```bash
git add app/page.jsx app/globals.css tests/page-structure.test.mjs
git commit -m "feat: personalize site for Pedram Nasiri"
```

### Task 3: Retain interactive lead capture in a client component

**Files:**
- Create: `app/components/LeadCapture.jsx`
- Modify: `app/page.jsx`
- Modify: `tests/page-structure.test.mjs`

**Interfaces:**
- `LeadCapture()` is a default-exported client component that renders the city route, contact CTA, `#market-form`, `#email`, and `#form-status`.
- `LeadCapture` owns `onSubmit`, form status text, and motion detection.

- [ ] **Step 1: Write a failing interaction-component test**

Append these assertions to `tests/page-structure.test.mjs`:

```js
const component = await readFile(new URL('../app/components/LeadCapture.jsx', import.meta.url), 'utf8');
assert.match(component, /^['\"]use client['\"]/);
assert.match(component, /Please enter a valid email address/);
assert.match(component, /You’re on the list/);
assert.match(component, /matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
assert.match(page, /<LeadCapture \/>/);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node tests/page-structure.test.mjs`

Expected: failure because `LeadCapture.jsx` does not exist.

- [ ] **Step 3: Implement `LeadCapture`**

Add `'use client'`; use React state for email and status; prevent default submission; validate with `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`; focus the input after invalid submission; reset the field after success; and add the city-route `is-revealed` class only if the visitor does not prefer reduced motion. Preserve accessible `aria-live="polite"` feedback.

- [ ] **Step 4: Connect the client component**

Import and render `<LeadCapture />` from `app/page.jsx` in the city/access area. Remove the obsolete `app.js` behavior so exactly one implementation owns the form and motion logic.

- [ ] **Step 5: Run the interaction test to verify it passes**

Run: `node tests/page-structure.test.mjs`

Expected: process exits 0.

- [ ] **Step 6: Commit interaction migration**

```bash
git add app/components/LeadCapture.jsx app/page.jsx tests/page-structure.test.mjs
git commit -m "feat: retain lead capture in a client component"
```

### Task 4: Verify the Vercel-ready deliverable

**Files:**
- Verify: `package.json`, `app/layout.jsx`, `app/page.jsx`, `app/components/LeadCapture.jsx`, `app/globals.css`, `public/`, `tests/page-structure.test.mjs`

- [ ] **Step 1: Install declared dependencies**

Run: `npm install`

Expected: a lockfile is created and `node_modules/next` is available.

- [ ] **Step 2: Run static contract tests**

Run: `npm test`

Expected: process exits 0.

- [ ] **Step 3: Build for production**

Run: `npm run build`

Expected: Next.js completes an optimized production build with `/` listed as a route.

- [ ] **Step 4: Inspect desktop and mobile output**

Run: `npm run dev`

Inspect `http://localhost:3000` at 1440px and 390px widths. Confirm logo integrity, readable Pedram identity and phone link, intentional headshot crop, retained sample disclosures, no horizontal overflow, and a usable email form.

- [ ] **Step 5: Run the Impeccable detector**

Run: `node /Users/frontdesk/.agents/skills/impeccable/scripts/detect.mjs --json app/page.jsx app/components/LeadCapture.jsx app/globals.css`

Expected: review and resolve all mechanical findings relevant to the changed page.

- [ ] **Step 6: Commit verification-ready project files**

```bash
git add package-lock.json package.json app public tests docs/superpowers
git commit -m "chore: prepare RE/MAX site for Vercel"
```

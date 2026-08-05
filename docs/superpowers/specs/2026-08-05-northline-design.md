# Northline landing-page design

## Purpose

Build a concise Greater Toronto Area realtor landing page that makes a small sample of homes feel useful, then converts visitors to an account or weekly market update for additional search and sold-data access.

## Confirmed scope

- A single responsive landing page, no secondary portal pages.
- Keep the concept-one opening: cinematic Toronto neighbourhood image, prominent statement, one primary search/discovery CTA, a secondary sold-data gate.
- Keep only the bottom of concept three: four city tiles (Toronto, Mississauga, Oakville, North York) plus a compact email capture panel.
- Use clearly-labelled sample listing and market data until a TRREB feed exists.
- Use one measured authored motion moment and small tactile hover/focus feedback; no animation clutter.

## Visual direction

Northline is a city-atlas field guide. Its primary idea is that a move makes more sense when viewed in local context. The page uses mineral white, forest green and a single cobalt route line; large editorial sans type; close residential and city photography; sharp, functional panels rather than decorative cards. The hero follows concept one and the lower city rail follows concept three.

## Information flow

1. Header with brand and compact nav; account access is always available.
2. Hero with clear value proposition and real actions. A forest-green search module is a visual preview, not a working search product.
3. Small curated-home rail with four sample listings, one per target city.
4. Four-city discovery rail and email lead form. The form validates locally and presents success/error states.
5. Compact footer.

## Technical approach

Use plain HTML, CSS, and JavaScript so the page runs without a build step. CSS handles the responsive grid, responsive type, visual treatment and reduced-motion fallback. JavaScript drives the email form's inline validation/success state and decorative route-line reveal.

## Accessibility and truthfulness

Use semantic headings, labels, keyboard-visible focus, sufficient contrast, image alt text and `prefers-reduced-motion`. Sample prices, listings and market figures are visibly called illustrative. No testimonial, sale rate, live market statistic, or TRREB access is claimed.

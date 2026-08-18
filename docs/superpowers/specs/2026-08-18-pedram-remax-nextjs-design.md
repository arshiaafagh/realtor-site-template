# Pedram Nasiri RE/MAX Next.js Personalization Design

## Goal

Convert the current static real-estate landing page into a Vercel-ready Next.js App Router site while preserving its existing editorial layout and interactions. Personalize all broker-facing identity to Pedram Nasiri and apply the supplied RE/MAX / Your Community Realty assets and brand palette.

## Architecture

- Use a minimal Next.js App Router project rooted at the current site folder.
- Render the landing page from `app/page.jsx`, with global styling in `app/globals.css` and site metadata in `app/layout.jsx`.
- Keep the page intentionally static: no listing feed, CMS, account system, or server-side mutation is introduced.
- Isolate the form status and reduced-motion route animation in a small client component so the page remains primarily server-rendered.
- Keep all supplied imagery local in `public/` so the Vercel deployment has no remote branding dependency.

## Brand and Content

- Use the supplied split RE/MAX / Your Community Realty logo on the light footer and the complementary cream logo on the hero header where contrast requires it.
- Present Pedram Nasiri as Sales Representative and make `647-839-9647` a working `tel:` link in the header, hero, contact panel, and footer.
- Feature the supplied headshot in the hero as a complementary foreground layer; it must not obscure the original GTA setting or the existing hero call to action.
- Replace the forest and cobalt system with RE/MAX navy, RE/MAX red, white, and restrained cool-neutral supporting tones. The page stays architectural, square-cornered, and editorial rather than becoming a new template.

## Responsive and Accessible Behavior

- Preserve the current responsive breakpoints, listing rail behavior, and city-route motion.
- Keep semantic regions, keyboard focus states, alternative text, reduced-motion behavior, and native form validation feedback.
- Ensure text and action controls maintain accessible contrast in both red and navy surfaces.

## Verification

- Run the existing structure test, then a production build.
- Inspect the built page at desktop and mobile viewport sizes, correcting any branding overflow, image crop, or responsive layout regressions in one batched pass.
- Run the Impeccable design detector on the changed UI files.

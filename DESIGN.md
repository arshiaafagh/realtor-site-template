---
name: Pedram Nasiri RE/MAX
description: An editorial GTA real-estate introduction for Pedram Nasiri at RE/MAX Your Community Realty.
colors:
  remax-red: "#e11d2e"
  remax-red-dark: "#b91324"
  remax-navy: "#061a44"
  remax-navy-soft: "#102c61"
  mineral: "#f3f6fa"
  paper: "#ffffff"
  ink: "#0b1732"
  muted: "#526077"
  line: "#d8dee9"
typography:
  display:
    fontFamily: '"Satoshi", "Avenir Next", sans-serif'
    fontSize: "clamp(54px, 5.8vw, 94px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Satoshi", "Avenir Next", sans-serif'
    fontSize: "clamp(32px, 3.3vw, 52px)"
    fontWeight: 500
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  body:
    fontFamily: '"Satoshi", "Avenir Next", sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: '"Satoshi", "Avenir Next", sans-serif'
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.11em"
rounded:
  control: "2px"
  square: "0"
spacing:
  compact: "10px"
  field: "16px"
  control: "20px"
  panel: "32px"
  gutter: "clamp(24px, 4vw, 64px)"
components:
  button-primary:
    backgroundColor: "{colors.remax-red}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.remax-red-dark}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "38px"
  market-panel:
    backgroundColor: "rgba(6,26,68,.96)"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "32px"
  email-input:
    backgroundColor: "rgba(255,255,255,.07)"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "0 15px"
    height: "52px"
---

# Design System: Pedram Nasiri RE/MAX

## Overview

**Creative North Star: "The GTA Editorial Brief"**

This is a confident, photo-led introduction to Pedram Nasiri's local expertise, built around official RE/MAX / Your Community Realty marks, a personal portrait, and a deliberately restrained editorial page. It is not a generic brokerage portal: large statements, generous gutters, architectural image fields, and square utility surfaces keep the experience focused and credible.

Use the supplied cream logo over the dark hero and the dark split logo on the light footer. Pedram's local headshot is an intentional foreground layer that complements—not replaces—the GTA backdrop and the hero action.

## Colors

RE/MAX red carries action, route, emphasis, and focus; navy provides authority and the dark information ground. White and cool neutrals create the quiet reading field.

### Primary

- **RE/MAX Red** (`#e11d2e`): primary buttons, text links, underlines, focus rings, and the city-route stroke.
- **RE/MAX Red Dark** (`#b91324`): primary-button hover state only.
- **RE/MAX Navy** (`#061a44`): market and access panels, route nodes, and the dark photographic foundation.
- **Navy Soft** (`#102c61`): supporting navy tone when one is required.

### Neutral

- **Mineral** (`#f3f6fa`): cool-neutral page background.
- **Paper** (`#ffffff`): cards, footer, and high-contrast text on dark surfaces.
- **Ink** (`#0b1732`), **Muted** (`#526077`), and **Line** (`#d8dee9`): editorial text, supporting facts, and quiet dividers.

**The Red Signal Rule.** Red is the clear RE/MAX signal, not a broad decorative field. Keep navy as the large dark surface and let red identify action and connection.

## Typography

**Display Font:** Satoshi (with Avenir Next and sans-serif fallbacks)

**Body Font:** Satoshi (with Avenir Next and sans-serif fallbacks)

Satoshi is a single, direct grotesk system. Tight 500-weight headlines create editorial confidence; 700-weight, tracked uppercase labels carry brokerage and field metadata.

- **Display:** 500, `clamp(54px, 5.8vw, 94px)`, 0.98 line-height, tightly tracked; one short hero proposition per viewport.
- **Headline:** 500, `clamp(32px, 3.3vw, 52px)`, 1.03 line-height; section and panel propositions.
- **Body:** 400, 16px / 1.5; short, readable supporting measures.
- **Label:** 700, 11px, tracked uppercase; identity, panel, and listing utility information.

## Layout

Desktop is a broad editorial composition with a `1536px` content cap and `clamp(24px, 4vw, 64px)` gutters. The hero layers GTA photography, a navy overlay, left-aligned copy, Pedram's portrait at the lower right, and a navy market-preview panel at the opposite edge. Preserve the portrait as a complementary layer: it must not obscure the headline, actions, or location context.

Listings pair a concise introduction with four image cards; city tiles form an uneven four-column rail under the red route. At 1100px listings become two columns; below 900px navigation disappears. At 760px the hero becomes a tall portrait-led stack, the headshot moves to the upper-right, the market preview is full width, listings become a horizontal snap rail, city tiles become two columns, and the signup form stacks.

## Elevation & Depth

Depth is primarily photographic, tonal, and layered. Cards stay flat with a quiet lower rule; dark overlays protect text over images. The market-preview panel alone uses `0 22px 60px rgba(2,13,35,.26)` to separate it from the hero.

## Shapes

The system is square and architectural. Panels, image fields, cards, and joined email controls are square; ordinary buttons use only a 2px softening. Prefer thin rules and tonal contrast over pills, glass effects, or rounded dashboard modules.

## Components

### Buttons

- **Primary:** 50px red control with white text and directional arrow; hover changes to dark red and lifts 2px.
- **Ghost / outline:** transparent, white text, and translucent white border for dark imagery; the header phone control is the compact 38px outline variant.
- **Focus:** all links, buttons, and fields receive a 3px red outline with 4px offset.

### Cards / Containers

- **Listing cards:** white, image-led, square, and flat; retain the `#d8dee9` lower rule and red uppercase city label.
- **Market and access panels:** navy, white type, translucent white rules, and dense factual utility spacing. The market search is preview-only, not a working search.

### Inputs / Fields

- **Style:** the 52px email input is a square translucent-navy field with a white border, joined to its primary action on desktop and separated vertically on mobile.
- **Demo behavior:** native email validation remains visible; a valid submit says it is a demo and that no information was submitted. Never imply the form stores, sends, or subscribes an email.

### Navigation and Contact

- **Header:** an absolute white-on-image masthead with the cream local logo, compact nav, Pedram's Sales Representative label, and a working `tel:+16478399647` call control.
- **Contact treatment:** repeat the same working phone link in the hero, access panel, and footer; use the red underline or red text accent to keep it identifiable.
- **Footer:** white ground with the dark local logo, contact details, and explicit demo/sample-data disclosure.

### City Route Rail

Four darkened photo tiles are linked by a 5px red SVG route with navy-filled, red-stroked nodes. The route draws once after mount; image fields have a gentle hover scale. Under reduced motion, the route is immediately complete and all transitions collapse.

## Do's and Don'ts

### Do:

- **Do** use the local RE/MAX / Your Community Realty assets and Pedram headshot from `public/` in their established contrast contexts.
- **Do** keep the identity and `647-839-9647` call link prominent and consistent across header, hero, contact panel, and footer.
- **Do** label listings, market search, and signup feedback as sample or demo behavior until real services exist.
- **Do** preserve keyboard focus and the `prefers-reduced-motion` route behavior.

### Don't:

- **Don't** reintroduce the former forest or cobalt palette; use RE/MAX navy and red with white/cool-neutral support.
- **Don't** turn the editorial landing page into a dense property portal, live data dashboard, or generic rounded-card template.
- **Don't** let the portrait cover key hero copy, actions, or the GTA backdrop, particularly on mobile.
- **Don't** add motion that continues for visitors who request reduced motion.

---
name: Northline
description: A city-atlas field guide for GTA home discovery and market access.
colors:
  mineral: "#f6f5f1"
  paper: "#ffffff"
  forest: "#072d1d"
  forest-soft: "#0d3d2a"
  ink: "#102118"
  muted: "#59635b"
  line: "#d9ddd6"
  cobalt: "#1c4cf3"
  cobalt-dark: "#123ac9"
typography:
  display:
    fontFamily: '"Satoshi", "Avenir Next", sans-serif'
    fontSize: "clamp(54px, 5.8vw, 94px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.045em"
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
    letterSpacing: "0.14em"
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
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-dark}"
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
    backgroundColor: "rgba(7, 45, 29, 0.96)"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "32px"
  email-input:
    backgroundColor: "rgba(255,255,255,.06)"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "0 15px"
    height: "52px"
---

# Design System: Northline

## Overview

**Creative North Star: "The City Atlas Field Guide"**

Northline treats local-market discovery as orientation, not accumulation. Mineral-white space reads as paper; dark forest panels concentrate practical intelligence; architectural photography provides the evidence. The system is crisp, calm, and local without drifting into boutique-luxury decoration or generic real-estate portal density.

One cobalt route is the recurring signal of movement and access. It connects otherwise quiet, rectangular editorial compositions, turning navigation through homes and cities into a legible path. Self-hosted Satoshi keeps the voice direct, contemporary, and highly readable.

**Key Characteristics:**

- Photo-led editorial composition with large, factual type.
- Mineral paper, forest intelligence surfaces, and a single cobalt navigational signal.
- Low-radius, practical controls paired with generous vertical breathing room.
- Sample inventory stays concise and plainly labeled rather than simulating a full portal.

## Colors

The palette behaves like a field guide: warm paper establishes room to read, forest holds the dense intelligence, and cobalt identifies the route and the action.

### Primary

- **Route Cobalt:** The lone high-energy color. Reserve it for primary actions, directional arrows, city metadata, focus rings, and the connecting route.
- **Route Cobalt Deep:** The pressed, hover-ready continuation of cobalt for the primary action.

### Secondary

- **Atlas Forest:** The dark information ground for the search and signup panels, with paper text and translucent white dividers.
- **Forest Soft:** A restrained supporting green for tonal flexibility where a forest-adjacent surface is needed.

### Neutral

- **Mineral Paper:** The page ground and broad editorial breathing space.
- **White Paper:** High-contrast text on dark imagery and the clean listing-card surface.
- **Field Ink:** The default body and headline color on mineral surfaces.
- **Survey Grey:** Supporting copy, quiet footer text, and secondary facts.
- **Contour Line:** The fine, low-contrast rule for cards and footer separation.

### Named Rules

**The Single Route Rule.** Cobalt is a route marker, not a fill color. Do not introduce additional bright accents or use cobalt as a large background beyond an action control.

## Typography

**Display Font:** Satoshi (with Avenir Next and sans-serif fallbacks)

**Body Font:** Satoshi (with Avenir Next and sans-serif fallbacks)

**Character:** Satoshi is used as a unified grotesk system: wide, confident display phrases meet compact functional labels. Weight and tracking, not decorative font mixing, create the hierarchy.

### Hierarchy

- **Display:** A five-hundred-weight, tightly tracked responsive scale for the hero statement. Keep the line length short and declarative.
- **Headline:** A five-hundred-weight responsive scale for section and panel propositions.
- **Body:** Regular-weight reading copy with a relaxed line height; supporting paragraphs are constrained to short editorial measures.
- **Label:** Bold, tracked uppercase utility type for panels, wordmarks, and inventory metadata. Use the compact sentence-case utility size for search-field labels where required.

### Named Rules

**The Factual Display Rule.** Let only one clear proposition own a large display scale in a viewport; the rest of the interface remains utilitarian and scan-friendly.

## Layout

The desktop page is a broad editorial column with a capped content width and responsive outer gutters. The first viewport is a cinematic canvas with copy grounded at lower left and a forest market panel grounded at lower right. Subsequent sections alternate concise split introductions with dense four-up visual rails.

The inventory rail uses a narrow introductory column beside four equal cards. The city rail is intentionally uneven, then a five-pixel cobalt SVG route crosses its image tiles. Large section gaps establish a measured sequence rather than app-like density. At the medium breakpoint, inventory becomes two columns. At the mobile breakpoint, primary navigation is removed, the hero stacks naturally, inventory becomes a horizontal snap rail, city tiles become a two-column grid, and signup fields stack into full-width controls.

**The Map, Not Marketplace Rule.** Preserve hierarchy through a small number of composed zones and broad whitespace; do not add dense filter toolbars, promotional sidebars, or repeating card grids that compete with the field-guide read.

## Elevation & Depth

Depth is mostly photographic and tonal. Paper cards stay flat with a contour rule, image tiles use dark overlays for legibility, and the market panel is the single intentionally lifted intelligence object. Its forest shadow keeps the panel connected to its setting rather than looking like a generic floating card.

### Shadow Vocabulary

- **Market-panel lift** (`0 22px 60px rgba(6, 31, 20, 0.22)`): Use only for an information surface that overlays a photographic or otherwise active field.

### Named Rules

**The Flat Field Rule.** Do not add shadows to standard cards, buttons, or sections. Use contrast, borders, and image overlays before elevation.

## Shapes

The form language is squared and architectural. Core buttons have a barely softened control edge, while inputs, panels, rails, image cards, and the cobalt route stay square. Thin borders divide fields and cards; no pills, soft lozenges, or soft-glass treatments belong in this system.

## Components

### Buttons

**Character:** direct field-guide controls, built for movement rather than ornament.

- **Shape:** Near-square control corners; primary and ghost buttons use the control radius, while the email action is flush with its input.
- **Primary:** Solid cobalt, paper text, compact horizontal padding, and a directional arrow in a fifty-pixel-high control.
- **Hover / Focus:** Hover lifts the control slightly and switches the primary action to cobalt deep. Keyboard focus is a three-pixel cobalt outline with a clear offset.
- **Ghost / Outline:** On imagery, use a transparent surface with a translucent paper border. The compact outlined account action uses the shorter control height.

### Cards / Containers

**Character:** factual image-led inventory rather than rounded, app-like modules.

- **Corner Style:** Square edges.
- **Background:** Listing cards are white paper; intelligence panels are atlas forest; city cards are darkened photographic fields.
- **Shadow Strategy:** Flat by default; only the market panel receives the documented lift.
- **Border:** Listing cards close with a contour-line bottom rule. Search cells use translucent paper rules.
- **Internal Padding:** Listing facts use compact field spacing; forest information panels use the panel scale.

### Inputs / Fields

**Character:** integrated editorial utility, not a detached form widget.

- **Style:** The email field is a fifty-two-pixel, square-cornered translucent forest input with a fine paper border. It joins directly to its cobalt action on desktop.
- **Focus:** The shared cobalt focus outline must remain visible with its offset.
- **Error / Success:** Inline status text appears beneath the joined field and action; error is warm pale coral and success is pale green.

### Navigation

**Character:** a quiet over-image masthead anchored by a technical wordmark.

- **Style:** A full-width, absolutely positioned header uses paper text, a compact nav, and a tracked uppercase wordmark with a bordered cobalt initial mark.
- **States:** Standard navigation fades on hover; the account action retains its outline treatment.
- **Mobile:** Hide navigation and the text login link, retaining the wordmark and access control.

### City Route Rail

**Character:** the signature spatial diagram that makes individual city tiles read as one connected GTA field guide.

- **Structure:** Four tall image tiles carry local labels, a small descriptor, and a top-right outbound arrow. A cobalt SVG curve crosses the rail and joins circular forest nodes with cobalt outlines.
- **Motion:** The route draws once on load and image fields scale gently on hover. Respect reduced-motion preferences by rendering the full route immediately and collapsing transition duration.

## Do's and Don'ts

### Do:

- **Do** use self-hosted Satoshi at its implemented weight range and let tracking create the utility hierarchy.
- **Do** reserve the forest surface for dense market intelligence, search, signup, and white-on-dark moments.
- **Do** lead visual discovery with purposeful architectural or city imagery and protect text with the established dark overlays.
- **Do** keep actions directional, concise, and visibly keyboard focusable.
- **Do** label temporary listings and market figures as sample data until a real feed exists.

### Don't:

- **Don't** introduce rounded pills, glossy gradients, glassmorphism, or default dashboard cards.
- **Don't** multiply bright accents, decorative badges, or large cobalt surfaces; the route must remain singular.
- **Don't** turn the landing page into a dense property portal, a live-statistics dashboard, or a testimonial wall.
- **Don't** use motion that ignores reduced-motion preferences or distracts from a route or a field image.

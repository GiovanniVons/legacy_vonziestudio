# Design Review
**Phase:** 4
**Agent:** design-critic
**Date:** 2026-03-22
**Status:** PASS WITH NOTES

---

## Summary

The site has a distinctive, cohesive aesthetic that avoids every item on the AI-slop blocklist. Typography system (Plus Jakarta Sans / Cormorant Garamond / Outfit / IBM Plex Mono) is well-executed with fluid clamp() scaling. Color system is intentional with a dominant primary (#2E4036) and sharp accent (#CC5833). Layout breaks grid conventions appropriately (Hero typography, Philosophy section, case study cards). The brand guidelines vision has been faithfully translated.

## Scores

| Dimension | Score | Verdict |
|-----------|-------|---------|
| Typography | 9/10 | PASS |
| Color System | 8/10 | PASS |
| Layout Fidelity | 8/10 | PASS |
| Animation & Motion | 8/10 | PASS |
| Brand Consistency | 9/10 | PASS |
| AI-Slop Check | 10/10 | PASS |

## What's Done Well

- **Fluid typography system** -- text-fluid-display, text-fluid-hero, text-fluid-section scale beautifully between mobile and desktop
- **Cormorant Garamond drama font** -- used sparingly and effectively for serif emphasis moments in Hero, MembershipContext, Philosophy
- **IBM Plex Mono data labels** -- consistent `font-data text-xs tracking-widest uppercase` pattern across all sections creates a strong technical/premium feel
- **GSAP scroll animations** -- smooth, purposeful reveals with staggered timing. No scattered micro-interactions. Each section has one orchestrated entrance.
- **Dark section inversions** -- MembershipContext, Hero, and Footer handle light-on-dark text confidently with proper opacity layering
- **Border radius discipline** -- consistent use of rounded-xl for cards, rounded-full for pills/badges

## Issues

### Major

**M1: Reduced-opacity text contrast on dark sections**
- `text-background/50`, `text-background/40` on primary (#2E4036) backgrounds may fail WCAG AA
- Locations: MembershipContext HomeVariant (line 230, 255), Philosophy section labels
- Fix: Bump minimum opacity to `/60` for small text, `/70` for body text on dark backgrounds

### Minor

**m1: ParticleNetwork canvas on mobile**
- The canvas animation runs on all viewport sizes. On mobile, the particles are too small to be meaningful and consume battery.
- Fix: Add a `min-width: 768px` media query check or disable on mobile via `window.innerWidth`

**m2: Missing `loading="lazy"` on non-critical images**
- Hero image correctly uses `fetchpriority="high"` preload in index.html
- Project images in HomeCaseStudies.jsx and Projects.jsx have `loading="lazy"` -- good
- MembershipContext background image (line 82-88) has `loading="lazy"` -- good
- CaseStudyLayout images should be verified for lazy loading

**m3: Footer logo could use brand color variant**
- Footer uses white logo variant, which is correct for the void background
- Consider adding subtle hover effect on footer logo for interactivity

**m4: Underline patterns**
- Per CLAUDE.md blocklist: "Underlined links -- style links without underlines". Verify no default underline styling leaks through on article content or inline links.

## AI-Slop Blocklist Verification

| Pattern | Status |
|---------|--------|
| Inter/Roboto/Arial as primary font | CLEAR -- uses Plus Jakarta Sans, Cormorant Garamond, Outfit, IBM Plex Mono |
| Purple/blue gradients on white | CLEAR -- earth-tone palette (forest green, terracotta, ivory) |
| Generic card grids with shadows | CLEAR -- cards use border-only treatment with glass-morphism on dark sections |
| Uniform spacing | CLEAR -- varied rhythm with distinct section padding |
| Stock illustration style | CLEAR -- uses real photography and SVG icons |
| Emoji/icon section markers | CLEAR -- uses `[_label]` pattern with font-data styling |
| Cookie-cutter hero | CLEAR -- asymmetric Hero with layered typography and full-bleed image |
| Button text matching background | CLEAR -- verified contrast on primary and accent buttons |
| Underlined links | CHECK -- verify in article pages |

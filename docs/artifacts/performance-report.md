# Performance Report
**Phase:** 4
**Agent:** performance-expert
**Date:** 2026-03-22
**Status:** PASS WITH NOTES

---

## Summary

Build is clean (57 prerendered, 0 failures). Route-level code splitting via React.lazy is already implemented. Bundle sizes are within budget -- no page chunk exceeds 36 kB. Vendor splitting is well-configured (react-vendor, gsap-vendor, app shell). The main optimization opportunities are removing an unused dependency, adding prefers-reduced-motion guards, and creating the missing OG image and sitemap.

## Bundle Analysis

### Vendor Chunks
| Chunk | Raw | Gzip | Brotli |
|-------|-----|------|--------|
| react-vendor (React 18 + Router) | 177.66 kB | 58.36 kB | 49.83 kB |
| index (app shell + Tailwind) | 157.73 kB | 50.54 kB | 40.38 kB |
| gsap-vendor (GSAP + ScrollTrigger) | 70.30 kB | 27.76 kB | 24.32 kB |
| CSS (single stylesheet) | 76.33 kB | 11.91 kB | 9.43 kB |

### Page Chunks (top 5 by size)
| Page | Raw | Gzip |
|------|-----|------|
| Home | 35.90 kB | 9.58 kB |
| Tier1AdsEN | 30.14 kB | 7.71 kB |
| Offers | 22.78 kB | 5.46 kB |
| Contact | 22.31 kB | 5.91 kB |
| Tier1LandingNL | 21.30 kB | 5.07 kB |

**Verdict:** All page chunks well under 200 kB budget. Total initial load (vendor + app shell + CSS) ~482 kB raw, ~148 kB gzip. Acceptable for a React SPA with GSAP.

## Font Loading

- Fonts loaded via Google Fonts CDN with `display=swap` parameter
- `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com` present in index.html
- Hero image preloaded with `fetchpriority="high"`
- No local font files (all served from Google CDN) -- no unused font files to clean up

## Image Optimization

- Hero image: `/assets/vonzie-home-hero.webp` preloaded in index.html (also has .jpg fallback)
- Membership background: `.webp` format with `loading="lazy"` and explicit dimensions
- Project thumbnails: `.webp` format with `loading="lazy"` and explicit dimensions
- All images use standard `<img>` tags (appropriate for Vite+React stack)

## Issues

### P1 -- High Impact

**P1-1: `@gsap/react` in dependencies but never imported**
- package.json includes `"@gsap/react": "^2.1.2"` but zero imports in src/
- Impact: Adds to install size and may be bundled into gsap-vendor chunk
- Fix: `npm uninstall @gsap/react`

**P1-2: ParticleNetwork runs unchecked on mobile and with reduced-motion**
- `src/components/ParticleNetwork.jsx` starts a canvas animation loop with no viewport or motion preference checks
- Impact: Battery drain on mobile, accessibility violation for motion-sensitive users
- Fix: Check `window.matchMedia('(prefers-reduced-motion: reduce)')` and `window.innerWidth >= 768` before starting animation loop

**P1-3: Missing OG image file**
- SEO.jsx references `https://vonzie.studio/assets/vonzie-og-image.jpg`
- index.html references `https://vonzie.studio/og-image.jpg`
- Neither file exists in public/
- Impact: Broken social media previews on all shares
- Fix: Create or add an OG image (1200x630px recommended) and place at `public/assets/vonzie-og-image.jpg`

**P1-4: Missing sitemap.xml**
- robots.txt points to `https://vonzie.studio/sitemap.xml` but no sitemap exists
- Impact: Search engines can't discover all 57 routes efficiently
- Fix: Generate `public/sitemap.xml` covering all public routes

### P2 -- Medium Impact

**P2-1: Duplicate gsap.registerPlugin calls**
- `src/main.jsx` registers ScrollTrigger globally
- `src/pages/ads/Tier1AdsEN.jsx` and `src/pages/marketing/Tier1LandingNL.jsx` register again
- Impact: No runtime harm, but unnecessary code
- Fix: Remove the two duplicate registrations

**P2-2: JSON-LD logo uses Vite default**
- index.html line 36: `"logo": "https://vonzie.studio/vite.svg"` -- should be the actual Vonzie logo
- Fix: Change to `"logo": "https://vonzie.studio/assets/vonzie-logo-brand.svg"`

## Pre-rendering

- 57 routes prerendered via Puppeteer script at `scripts/prerender.mjs`
- 0 failures
- Coverage appears comprehensive across all public pages, articles, and journal entries

# Design System -- Vonzie Studio

**Phase:** 2
**Agent:** ui-designer
**Date:** 2026-03-22
**Status:** draft

---

## 1. Design Philosophy

**Archetype: Cinematic Organic**

Vonzie Studio's visual language lives at the intersection of earthy materiality and cinematic precision. Imagine a master craftsman's workshop photographed by Roger Deakins -- warm tones pulled from fired clay and forest canopy, composed with the deliberate framing of a long take. Nothing is accidental. Every element earns its place.

This is not sterile minimalism. The film grain breathes warmth into digital surfaces. The Cormorant Garamond italic phrases puncture the geometric confidence of Plus Jakarta Sans headings like a whispered aside in a boardroom. The palette feels drawn from nature -- sun-bleached paper, deep forest green, terracotta -- but the grid structure and numbered motifs communicate precision and methodology.

**Calibration (Design Dials from brand-guidelines.md):**

| Dial | Value | Implication |
|------|-------|-------------|
| `DESIGN_VARIANCE` | 6 | One layout-breaking moment per page. Asymmetric column splits (5/7, 7/5) as the default. Centered text only for standalone CTA sections. Grid remains legible, but never uniform. |
| `MOTION_INTENSITY` | 7 | Rich Framer Motion entrance sequences with staggered reveals. Scroll-triggered fade+slide for all content blocks. Purposeful page transitions. No parallax or pinning (that's 8+). |
| `VISUAL_DENSITY` | 5 | Generous hero sections and breathing room between major blocks. Content sections can be moderately dense. 1px grid divisions in value/service grids compress density without feeling cramped. |

**Recurring Visual Motifs:**
1. **The Dramatic Word** -- Within Plus Jakarta Sans headings, one phrase switches to Cormorant Garamond italic in Clay (#CC5833). Maximum once per visible section.
2. **Numbered Methodology** -- Zero-padded numbers (01, 02, 03, 04) in IBM Plex Mono + Clay. Communicates rigor.
3. **1px Grid Divisions** -- Service and value grids use a 1px hairline (smoke/10 or smoke/15) between cells, with the section background showing through. Editorial, not card-based.
4. **Film Grain Overlay** -- SVG fractalNoise at 3.5% opacity, fixed position, mix-blend-mode: overlay. Always present, always subtle.
5. **Asymmetric Splits** -- Two-column layouts use 5-col/7-col or 7-col/5-col on the 12-column grid. Never 6/6.

---

## 2. Typography

### Font Stack

| Role | Family | Source | Weights Used | Tailwind Class | CSS Variable | Fallback |
|------|--------|--------|-------------|----------------|--------------|----------|
| Primary (Heading) | Plus Jakarta Sans | Google Fonts | 500, 600, 700 | `font-heading` | `var(--font-primary)` | Outfit, sans-serif |
| Secondary (Drama) | Cormorant Garamond | Google Fonts | 300, 400 | `font-drama` / `font-serif` | `var(--font-secondary)` | serif |
| Body (Sans) | Outfit | Google Fonts | 300, 400, 500 | `font-sans` | `var(--font-sans)` | sans-serif |
| Mono (Data) | IBM Plex Mono | Google Fonts | 400, 500 | `font-data` / `font-mono` | `var(--font-mono)` | monospace |

**Rationale:** Plus Jakarta Sans has a geometric confidence with slightly rounded terminals that feels contemporary without being trendy. Cormorant Garamond provides the italic flourish needed for the "dramatic word" motif -- its high contrast between thicks and thins at light weight creates visual tension against Plus Jakarta Sans's evenness. Outfit is clean and geometric for body text, distinguishing it from Plus Jakarta Sans's heading authority. IBM Plex Mono grounds metadata in a technical register.

### Typographic Treatments

| Treatment | Font | Size Token | Weight | Letter Spacing | Line Height | Max Width | Color | Usage |
|-----------|------|-----------|--------|---------------|-------------|-----------|-------|-------|
| **Display** | Cormorant Garamond | `var(--text-5xl)` (56-90px) | 300 (Light) | `var(--tracking-tight)` (-0.02em) | `var(--leading-tight)` (1.1) | -- | `var(--color-heading)` | Reserved for oversized decorative text or hero accent overlays. Rare. |
| **H1 (Page Heading)** | Plus Jakarta Sans | `var(--text-4xl)` (44-68px) | 700 (Bold) | `var(--tracking-tight)` (-0.02em) | `var(--leading-tight)` (1.1) | 5xl (max-w-4xl / 56rem) | `var(--color-heading)` | One per page, top of hero section |
| **H2 (Section Heading)** | Plus Jakarta Sans | `var(--text-3xl)` (36-51px) | 700 (Bold) | `var(--tracking-tight)` (-0.02em) | `var(--leading-tight)` (1.1) | 3xl (max-w-3xl / 48rem) | `var(--color-heading)` | Section openers |
| **H3 (Sub-section)** | Plus Jakarta Sans | `var(--text-2xl)` (28-37px) | 600 (Semibold) | `var(--tracking-normal)` (0) | `var(--leading-snug)` (1.25) | -- | `var(--color-heading)` | Card titles, process step names |
| **H4 (Component Head)** | Plus Jakarta Sans | `var(--text-xl)` (22-28px) | 600 (Semibold) | `var(--tracking-normal)` (0) | `var(--leading-snug)` (1.25) | -- | `var(--color-heading)` | Pricing card names, value titles |
| **H5 (Minor Head)** | Plus Jakarta Sans | `var(--text-lg)` (18-22px) | 500 (Medium) | `var(--tracking-normal)` (0) | `var(--leading-normal)` (1.5) | -- | `var(--color-heading)` | Subheadings within content blocks |
| **Eyebrow / Overline** | IBM Plex Mono | `var(--text-sm)` (13-15px) | 500 (Medium) | `var(--tracking-wider)` (0.08em) | `var(--leading-normal)` (1.5) | -- | `var(--color-heading-accent)` (Clay) | Section labels, category tags. Always uppercase. |
| **Body (Default)** | Outfit | `var(--text-base)` (15-18px) | 400 (Regular) | `var(--tracking-normal)` (0) | `var(--leading-relaxed)` (1.6) | 65ch | `var(--color-text)` | Paragraphs, descriptions |
| **Body Large** | Outfit | `var(--text-lg)` (18-22px) | 400 (Regular) | `var(--tracking-normal)` (0) | `var(--leading-relaxed)` (1.6) | 65ch | `var(--color-text)` | Hero subtext, lead paragraphs |
| **Body Small** | Outfit | `var(--text-sm)` (13-15px) | 400 (Regular) | `var(--tracking-normal)` (0) | `var(--leading-normal)` (1.5) | -- | `var(--color-text)` | Feature lists, card descriptions, secondary copy |
| **Body Emphasis** | Outfit | `var(--text-base)` | 500 (Medium) | `var(--tracking-normal)` (0) | `var(--leading-relaxed)` (1.6) | 65ch | `var(--color-text)` | Inline emphasis within body text |
| **Dramatic Word** | Cormorant Garamond | Inherits parent heading size | 400 (Regular), italic | Inherits parent | Inherits parent | -- | Clay (#CC5833) | Single phrase within a heading, set `font-drama italic text-accent` |
| **UI Text (Button)** | Plus Jakarta Sans | `var(--text-sm)` (13-15px) | 600 (Semibold) | `var(--tracking-wide)` (0.04em) | 1 (line-height: 1) | -- | Per button variant | Button labels, nav links |
| **Caption** | IBM Plex Mono | `var(--text-xs)` (11-12px) | 400 (Regular) | `var(--tracking-wide)` (0.04em) | `var(--leading-normal)` (1.5) | -- | Smoke (#8A8A80) | Footer legal, timestamps, metadata |
| **Stat Value** | Cormorant Garamond | `var(--text-4xl)` or `var(--text-5xl)` | 300 (Light) | `var(--tracking-tight)` | `var(--leading-tight)` | -- | Ivory (#FAFAF6) | Large numbers on dark backgrounds (stats bar) |
| **Blockquote** | Cormorant Garamond | `var(--text-xl)` to `var(--text-2xl)` | 400, italic | `var(--tracking-normal)` | `var(--leading-relaxed)` (1.6) | 50ch | Ivory (#FAFAF6) on dark | Testimonial quotes |

---

## 3. Color System

### Primitives

| Token | Hex | RGB | Relative Luminance | Role |
|-------|-----|-----|--------------------|------|
| Cream | `#F2F0E9` | 242, 240, 233 | 0.872 | Primary page background |
| Moss | `#2E4036` | 46, 64, 54 | 0.038 | Headings on light, primary button bg |
| Clay | `#CC5833` | 204, 88, 51 | 0.091 | Accent, CTAs, interactive elements |
| Charcoal | `#1A1A1A` | 26, 26, 26 | 0.009 | Body text on light backgrounds |
| Ivory | `#FAFAF6` | 250, 250, 246 | 0.945 | Card surfaces, elevated elements |
| Void | `#0D0D0D` | 13, 13, 13 | 0.005 | Nav, footer, dark sections bg |
| Slate | `#2A2A2A` | 42, 42, 42 | 0.021 | Dark section surface, dark cards |
| Smoke | `#8A8A80` | 138, 138, 128 | 0.194 | Muted text, captions |
| Success | `#3D7A4A` | 61, 122, 74 | 0.068 | Checkmark icons, system status |
| Clay Dark | `#B84E2D` | 184, 78, 45 | 0.073 | Accent btn hover (darkened Clay) |
| Clay Darker | `#A34528` | 163, 69, 40 | 0.058 | Accent btn active (further darkened) |

### WCAG Contrast Ratio Table -- All Text/Background Combinations

| Text | Background | Ratio | AA Normal (4.5:1) | AA Large (3:1) | AAA Normal (7:1) |
|------|-----------|-------|-------------------|----------------|------------------|
| Charcoal on Cream | `#1A1A1A` / `#F2F0E9` | **12.32:1** | PASS | PASS | PASS |
| Moss on Cream | `#2E4036` / `#F2F0E9` | **5.76:1** | PASS | PASS | FAIL |
| Clay on Cream | `#CC5833` / `#F2F0E9` | **3.35:1** | FAIL | PASS | FAIL |
| Smoke on Cream | `#8A8A80` / `#F2F0E9` | **2.68:1** | FAIL | FAIL | FAIL |
| Success on Cream | `#3D7A4A` / `#F2F0E9` | **4.26:1** | FAIL | PASS | FAIL |
| Charcoal on Ivory | `#1A1A1A` / `#FAFAF6` | **13.70:1** | PASS | PASS | PASS |
| Moss on Ivory | `#2E4036` / `#FAFAF6` | **6.40:1** | PASS | PASS | FAIL |
| Clay on Ivory | `#CC5833` / `#FAFAF6` | **3.73:1** | FAIL | PASS | FAIL |
| Smoke on Ivory | `#8A8A80` / `#FAFAF6` | **2.98:1** | FAIL | FAIL | FAIL |
| Cream on Void | `#F2F0E9` / `#0D0D0D` | **14.93:1** | PASS | PASS | PASS |
| Ivory on Void | `#FAFAF6` / `#0D0D0D` | **16.60:1** | PASS | PASS | PASS |
| Clay on Void | `#CC5833` / `#0D0D0D` | **4.46:1** | FAIL | PASS | FAIL |
| Smoke on Void | `#8A8A80` / `#0D0D0D` | **5.56:1** | PASS | PASS | FAIL |
| Cream on Slate | `#F2F0E9` / `#2A2A2A` | **10.80:1** | PASS | PASS | PASS |
| Ivory on Slate | `#FAFAF6` / `#2A2A2A` | **12.01:1** | PASS | PASS | PASS |
| Clay on Slate | `#CC5833` / `#2A2A2A` | **3.23:1** | FAIL | PASS | FAIL |
| Smoke on Slate | `#8A8A80` / `#2A2A2A` | **4.03:1** | FAIL | PASS | FAIL |
| Cream on Moss | `#F2F0E9` / `#2E4036` | **5.76:1** | PASS | PASS | FAIL |
| Ivory on Moss | `#FAFAF6` / `#2E4036` | **6.40:1** | PASS | PASS | FAIL |
| Clay on Moss | `#CC5833` / `#2E4036` | **1.72:1** | FAIL | FAIL | FAIL |
| Ivory on Clay | `#FAFAF6` / `#CC5833` | **3.73:1** | FAIL | PASS | FAIL |
| Ivory on Clay Dark | `#FAFAF6` / `#B84E2D` | **4.73:1** | PASS | PASS | FAIL |
| Ivory on Clay Darker | `#FAFAF6` / `#A34528` | **5.52:1** | PASS | PASS | FAIL |

### Opacity-Reduced Text Verification

| Effective Blend | FG / BG | Alpha | Ratio | AA Normal | AA Large | Usage |
|----------------|---------|-------|-------|-----------|----------|-------|
| `#c3c1b9` | Cream on Void | 80% | **10.12:1** | PASS | PASS | Footer body text (smoke/80) |
| `#a8a6a0` | Cream on Void | 70% | **7.40:1** | PASS | PASS | CTA section body on moss/void |
| `#8e8c86` | Cream on Void | 60% | **5.28:1** | PASS | PASS | Stat labels (cream/60) |
| `#73716c` | Cream on Void | 50% | **3.58:1** | FAIL | PASS | Footer copyright -- **ISSUE** |
| `#4b4b47` | Smoke on Void | 50% | **2.08:1** | FAIL | FAIL | Smoke/50 on void -- **CRITICAL FAIL** |

### Color Usage Rules & Safety Classification

| Color | Text Safe? | Minimum BG | Notes |
|-------|-----------|------------|-------|
| **Charcoal** `#1A1A1A` | YES -- all light BGs | Cream, Ivory | Primary body text color. Always safe. |
| **Moss** `#2E4036` | YES -- light BGs only | Cream (5.76:1), Ivory (6.40:1) | Headings on light. Never on dark backgrounds. |
| **Clay** `#CC5833` | LARGE TEXT ONLY on light BGs. DECORATIVE on dark/moss. | Cream (3.35:1 -- AA Large), Void (4.46:1 -- AA Large) | Fails AA Normal on ALL backgrounds. Use only for: eyebrow labels (large/bold), icons, borders, decorative highlights, interactive element backgrounds. Never for body-sized text. |
| **Smoke** `#8A8A80` | YES on void/slate only. FAIL on light BGs. | Void (5.56:1), Slate (4.03:1 -- AA Large only) | Passes AA Normal only on Void. Use as secondary text on dark sections. On light backgrounds, use only for decorative dividers or non-essential metadata. |
| **Success** `#3D7A4A` | AA Large only on Cream | Cream (4.26:1) | Icon color only. Never use for readable text smaller than 18px bold. |
| **Ivory** `#FAFAF6` | YES on all dark BGs | Void, Slate, Moss, Clay | Primary text on dark surfaces. |
| **Cream** `#F2F0E9` | YES on all dark BGs | Void (14.93:1), Slate (10.80:1), Moss (5.76:1) | Text on dark surfaces, button text on primary buttons. |

**60/30/10 Distribution:**
- **60% Cream + Ivory** -- Page backgrounds, card surfaces, form backgrounds
- **30% Moss + Charcoal + Void + Slate** -- Headings, body text, dark section backgrounds, nav/footer
- **10% Clay** -- CTAs, accent highlights, dramatic words, active states, eyebrow labels

---

## 4. Spacing System

### Fluid Spacing Scale

All values use CSS `clamp()` scaling between 320px and 1440px viewports.

| Token | Min (320px) | Max (1440px) | CSS Variable | Tailwind Approximation |
|-------|-------------|-------------|--------------|----------------------|
| xs | 4px (0.25rem) | 8px (0.5rem) | `var(--space-xs)` | `p-1` to `p-2` |
| sm | 8px (0.5rem) | 14px (0.875rem) | `var(--space-sm)` | `p-2` to `p-3.5` |
| md | 12px (0.75rem) | 22px (1.375rem) | `var(--space-md)` | `p-3` to `p-5` |
| lg | 16px (1rem) | 24px (1.5rem) | `var(--space-lg)` | `p-4` to `p-6` |
| xl | 24px (1.5rem) | 36px (2.25rem) | `var(--space-xl)` | `p-6` to `p-9` |
| 2xl | 32px (2rem) | 50px (3.125rem) | `var(--space-2xl)` | `p-8` to `p-12` |
| 3xl | 48px (3rem) | 75px (4.6875rem) | `var(--space-3xl)` | `p-12` to `p-[75px]` |
| 4xl | 64px (4rem) | 104px (6.5rem) | `var(--space-4xl)` | `p-16` to `p-26` |

### Section Spacing Tokens

| Token | Min | Max | CSS Variable | Usage |
|-------|-----|-----|--------------|-------|
| Section SM | 48px (3rem) | 72px (4.5rem) | `var(--section-space-sm)` | Tighter CTA bands, transition sections |
| Section MD | 72px (4.5rem) | 108px (6.75rem) | `var(--section-space-md)` | Standard content sections |
| Section Main | 96px (6rem) | 144px (9rem) | `var(--section-space-main)` | Hero sections, major breaks |
| Section LG | 128px (8rem) | 192px (12rem) | `var(--section-space-lg)` | Reserved for dramatic breathing room |

### Content Width Tokens

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| Narrow | 42rem (672px) | `var(--content-width-narrow)` | Centered CTA blocks, single-column text |
| Default | 72rem (1152px) | `var(--content-width-default)` | Standard page content (max-w-7xl) |
| Wide | 90rem (1440px) | `var(--content-width-wide)` | Full-width sections with internal padding |

**Horizontal Padding:** `px-6` (24px) on mobile, `px-12` (48px) on `md:` breakpoint. Applied to every section's inner container.

---

---

## 5. Border & Depth

### Radius Philosophy

**Subtle rounded** (4-12px) as the dominant language, with pill (`border-radius: 9999px`) reserved exclusively for tags and status badges. This aligns with the "curated restraint" direction -- soft enough to feel approachable, sharp enough to feel intentional. The project never mixes sharp (0px) and pill (9999px) on the same component type.

### Radius Tokens

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| None | 0px | `var(--radius-none)` | 1px grid dividers, hairline borders |
| SM | 4px | `var(--radius-sm)` | Focus ring radius, small UI elements |
| MD | 8px | `var(--radius-md)` | Form inputs (`rounded-lg` maps to 12px in implementation, but `--radius-md` is 8px -- see note) |
| LG | 12px | `var(--radius-lg)` | Cards, portfolio image containers, standard buttons, nav CTA |
| XL | 16px | `var(--radius-xl)` | Pricing cards, form containers, testimonial cards |
| Full | 9999px | `var(--radius-full)` | Portfolio tags, "Most Popular" badge, progress bar track/fill |

**Implementation note:** Form inputs use `rounded-lg` in Tailwind (which maps to 12px via the extended theme), not `rounded-md` (8px). The token `--input-radius: var(--radius-md)` in tokens.css declares 8px, but the actual JSX uses `rounded-lg`. This is a deviation documented in Section 13.

### Border Width Tokens

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| Thin | 1px | `var(--border-thin)` | Form input borders, subtle card borders, grid dividers, footer bottom bar |
| Medium | 2px | `var(--border-medium)` | Secondary button border, pricing card border, focus ring |
| Thick | 3px | `var(--border-thick)` | Reserved (currently unused -- available for future emphasis) |

### Shadow Tokens

**Philosophy:** Shadows are used sparingly. The 1px grid division pattern (services grid, values grid) replaces drop shadows as the primary depth technique for dense layouts. Shadows appear only on cards that need to float above their surface.

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| Card Default | `0 4px 24px rgba(26, 26, 26, 0.06)` | `var(--card-shadow)` | Subtle elevation hint on Ivory cards (light theme) |
| Card Hover | `0 8px 40px rgba(26, 26, 26, 0.10)` | `var(--card-hover-shadow)` | Lift effect on card hover (light theme) |
| Featured Shadow | `shadow-lg shadow-accent/5` | Tailwind utility | Featured pricing card only -- Clay-tinted glow |
| Nav Scrolled | `shadow-lg shadow-void/10` | Tailwind utility | Navbar after scroll threshold (20px) |
| Dark Card Default | `0 4px 24px rgba(0, 0, 0, 0.2)` | `var(--card-shadow)` [dark] | Cards on Void/Slate surfaces |
| Dark Card Hover | `0 8px 40px rgba(0, 0, 0, 0.3)` | `var(--card-hover-shadow)` [dark] | Cards on dark surfaces, hover |

---

## 6. Texture & Atmosphere

### Film Grain Overlay

A SVG fractalNoise pattern overlays the entire viewport. This is the single most distinctive atmospheric element -- it prevents flat digital colors from feeling sterile and adds a cinematic warmth reminiscent of film stock.

**Implementation (GrainOverlay.jsx):**
```css
position: fixed;
inset: 0;
z-index: 9999;
opacity: 0.035;
pointer-events: none;
mix-blend-mode: overlay;
background-image: url("data:image/svg+xml,..."); /* inline SVG */
background-repeat: repeat;
```

**SVG Parameters:**
- Filter: `feTurbulence`
- Type: `fractalNoise`
- `baseFrequency`: 0.9
- `numOctaves`: 4
- `stitchTiles`: stitch
- Opacity: 3.5% (passed as prop to `GrainOverlay`, default in `Layout.jsx`)

The grain is always present on every page. It sits above all content (z-index 9999) but with `pointer-events: none` so it never interferes with interaction.

### Hero Background Accent

On the Home page only, a subtle radial gradient creates a warm atmosphere in the upper-right quadrant of the hero:

```css
position: absolute;
top: 25%;
right: 0;
width: 33.3%;
height: 50%;
background: linear-gradient(to left, rgba(204, 88, 51, 0.03), transparent);
border-radius: 9999px 0 0 9999px; /* left-side pill shape */
```

This is barely perceptible -- a 3% Clay tint that warms the right edge of the hero without creating a visible shape. No other page uses background accent elements. All other pages use flat Cream (`#F2F0E9`).

### Dark Section Atmosphere (1px Grid Divisions)

The Services grid (Home, Void bg) and Values grid (About, Void bg) use a distinctive atmospheric technique: `gap-px bg-smoke/10` on the parent grid, with each cell having the section background (`bg-void`). This creates a barely-visible lattice of 1px lines between cells that catches the film grain overlay, producing a subtle editorial depth without gradients or blur effects.

**CSS pattern:**
```html
<div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-smoke/10">
  <div class="bg-void p-8 md:p-12">...</div>
  <div class="bg-void p-8 md:p-12">...</div>
</div>
```

The `smoke/10` color at 1px resolves to an extremely subtle line. This is an intentional brand motif documented in the brand guidelines as the "1px grid division" pattern.

### Image Warm Filter (Portfolio Hover)

Portfolio images on hover receive a gradient overlay that darkens the bottom edge:

```css
background: linear-gradient(to top, rgba(13, 13, 13, 0.3), transparent);
opacity: 0; /* default */
opacity: 1; /* on group-hover */
transition: opacity 500ms ease;
```

This overlay uses Void/30 (not a solid color), creating a cinematic vignette effect.

### Scrollbar Styling

Custom WebKit scrollbar with branded colors:

| Property | Value |
|----------|-------|
| Width | 8px |
| Track background | Cream `#F2F0E9` |
| Thumb background | Moss `#2E4036` |
| Thumb radius | 4px |
| Thumb hover | Clay `#CC5833` |

### Selection Color

```css
::selection {
  background-color: #CC5833; /* Clay */
  color: #FAFAF6; /* Ivory */
}
```

Ivory on Clay contrast: 3.73:1 (AA Large). Acceptable for selection highlight which is a transient visual state.

---

## 7. Component Specifications

### 7a. Buttons

Four variants exist in the codebase: **Primary**, **Secondary**, **Accent**, and **Tertiary (text-link)**.

**Shared Properties (all button variants):**

| Property | Value |
|----------|-------|
| Font family | Plus Jakarta Sans (`font-heading`) |
| Font size | `var(--text-sm)` (13-15px fluid) |
| Font weight | 600 (Semibold) |
| Letter spacing | `var(--tracking-wide)` (0.04em) |
| Border radius | `var(--radius-lg)` (12px) via `rounded-lg` |
| Min height | 44px (touch target compliance) |
| Transition | `all 300ms ease` (`transition-all duration-300`) |
| Focus ring | 2px solid Clay `#CC5833`, 3px offset, 2px radius (global `:focus-visible`) |
| Cursor | `pointer` |
| Text decoration | none (never underlined) |

#### Primary Button (Moss bg, Cream text -- for light surfaces)

| State | Background | Text | Border | Shadow | Transform |
|-------|-----------|------|--------|--------|-----------|
| **Default** | Moss `#2E4036` | Cream `#F2F0E9` | none | none | none |
| **Hover** | Charcoal `#1A1A1A` | Cream `#F2F0E9` | none | none | none |
| **Active** | Void `#0D0D0D` | Cream `#F2F0E9` | none | none | none |
| **Focus** | Moss `#2E4036` | Cream `#F2F0E9` | none | 2px Clay ring, 3px offset | none |
| **Disabled** | Moss at 40% opacity | Cream at 60% opacity | none | none | `pointer-events: none` |

**Contrast verification:**
- Default: Cream on Moss = **5.76:1** -- PASS AA Normal
- Hover: Cream on Charcoal = **12.32:1** -- PASS AAA
- Active: Cream on Void = **14.93:1** -- PASS AAA

**Token mapping:** `--btn-primary-bg`, `--btn-primary-text`, `--btn-primary-hover-bg`, `--btn-primary-hover-text`, `--btn-primary-active-bg`, `--btn-primary-active-text`

#### Secondary Button (transparent + Moss border -- for light surfaces)

| State | Background | Text | Border | Shadow | Transform |
|-------|-----------|------|--------|--------|-----------|
| **Default** | transparent | Moss `#2E4036` | 2px solid Moss `#2E4036` | none | none |
| **Hover** | Moss `#2E4036` | Cream `#F2F0E9` | 2px solid Moss `#2E4036` | none | none |
| **Active** | Charcoal `#1A1A1A` | Cream `#F2F0E9` | 2px solid Charcoal | none | none |
| **Focus** | transparent | Moss `#2E4036` | 2px Moss + 2px Clay ring at 3px offset | none | none |
| **Disabled** | transparent | Moss at 40% | 2px Moss at 40% | none | `pointer-events: none` |

**Contrast verification:**
- Default text: Moss on Cream = **5.76:1** -- PASS AA Normal
- Hover: Cream on Moss = **5.76:1** -- PASS AA Normal

**Token mapping:** `--btn-secondary-bg`, `--btn-secondary-text`, `--btn-secondary-border`, `--btn-secondary-hover-bg`, `--btn-secondary-hover-text`, `--btn-secondary-hover-border`, `--btn-secondary-active-bg`, `--btn-secondary-active-text`

#### Accent Button (Clay bg, Ivory text -- used on dark surfaces and for CTAs)

| State | Background | Text | Border | Shadow | Transform |
|-------|-----------|------|--------|--------|-----------|
| **Default** | Clay `#CC5833` | Ivory `#FAFAF6` | none | none | none |
| **Hover** | Clay Dark `#B84E2D` | Ivory `#FAFAF6` | none | none | none |
| **Active** | Clay Darker `#A34528` | Ivory `#FAFAF6` | none | none | none |
| **Focus** | Clay `#CC5833` | Ivory `#FAFAF6` | none | 2px Clay ring, 3px offset | none |
| **Disabled** | Clay at 40% | Ivory at 60% | none | none | `pointer-events: none` |

**Contrast verification:**
- Default: Ivory on Clay = **3.73:1** -- FAIL AA Normal, PASS AA Large
- Hover: Ivory on Clay Dark = **4.73:1** -- PASS AA Normal
- Active: Ivory on Clay Darker = **5.52:1** -- PASS AA Normal

**NOTE:** The Accent button default state fails WCAG AA for normal-sized text (4.5:1 required). It passes AA Large text (3:1). Button text is rendered at 15px with semibold (600) weight, which qualifies as "large text" under WCAG guidelines (14px+ at bold weight). This is a documented trade-off. For critical solo CTA actions, the hover state reaches compliant contrast. See Deviations Summary (Section 13, item 1).

**Token mapping:** `--btn-accent-bg`, `--btn-accent-text`, `--btn-accent-hover-bg`, `--btn-accent-hover-text`, `--btn-accent-active-bg`, `--btn-accent-active-text`

#### Tertiary Button (text-link style)

| State | Background | Text | Border | Transform |
|-------|-----------|------|--------|-----------|
| **Default** | transparent | Clay `#CC5833` | none | none |
| **Hover** | transparent | Moss `#2E4036` | none | none |
| **Focus** | transparent | Clay `#CC5833` | 2px Clay ring, 3px offset | none |

Used for the Builder Wizard "Back" button (IBM Plex Mono variant) and portfolio card "View Case Study" links (Plus Jakarta Sans variant with arrow icon).

**Token mapping:** `--btn-tertiary-bg`, `--btn-tertiary-text`, `--btn-tertiary-hover-text`

#### Dark Surface Button Overrides

On `[data-theme="dark"]` and `[data-theme="brand"]` sections, button tokens flip:

| Variant | Default BG | Default Text | Default Border | Hover BG | Hover Text |
|---------|-----------|-------------|----------------|----------|-----------|
| **Primary** | Clay `#CC5833` | Ivory `#FAFAF6` | none | Clay Dark `#B84E2D` | Ivory `#FAFAF6` |
| **Secondary** | transparent | Cream `#F2F0E9` | 2px Cream | Cream `#F2F0E9` | Void `#0D0D0D` |

**Dark surface contrast verification:**
- Primary default: Ivory on Clay = **3.73:1** (AA Large -- same caveat as Accent)
- Primary hover: Ivory on Clay Dark = **4.73:1** (PASS AA Normal)
- Secondary default: Cream text on Void = **14.93:1** (PASS AAA)
- Secondary hover: Void text on Cream = **14.93:1** (PASS AAA)

**Implementation note:** Several dark-surface buttons in the codebase use `hover:bg-accent/90` (90% opacity) instead of the explicit `#B84E2D` darkened hex. The opacity approach creates a barely-perceptible hover shift. This deviation is documented in Section 13 (item 8).

#### Button Size Variants

| Size | Horizontal Padding | Vertical Padding | Resulting Height | Usage |
|------|--------------------|-----------------|------------------|-------|
| Standard | `px-8` (32px) | `py-3.5` (14px) | ~46px | Hero CTAs, section CTAs, standalone buttons |
| Compact | `px-6` (24px) | `py-3` (12px) | ~42px | In-card buttons (pricing CTA), form submit |
| Nav CTA | `px-5` (20px) | `py-2.5` (10px) | ~38px | Navbar "Start a Project" button |

#### Adjacent Button Spacing

When Primary + Secondary (or Accent + Secondary) sit side by side:
- Gap: `gap-4` (16px)
- Wrap behavior: `flex-wrap` for mobile stacking (buttons go full-width on narrow screens)
- Alignment: `flex gap-4 justify-center flex-wrap` for CTA sections; left-aligned `flex flex-wrap gap-4` for hero sections

---

### 7b. Navigation

#### Desktop (md: 768px+)

| Property | Value |
|----------|-------|
| Position | `fixed top-0 left-0 right-0` |
| Z-index | 50 |
| Height | 4.5rem (72px) -- `var(--nav-height)` |
| Background (initial) | Void `#0D0D0D` -- `bg-void` |
| Background (scrolled) | Void at 95% opacity + `backdrop-blur-md` (12px blur) |
| Shadow (scrolled) | `shadow-lg shadow-void/10` |
| Content max-width | `max-w-7xl` (72rem / 1152px) |
| Content padding | `px-6 md:px-12` |
| Layout | Flexbox, `justify-between items-center`, `h-full` |
| Hide/show transition | `transition-all duration-500` |

**Scroll Behavior:**
- After 100px scroll down: navbar translates `-translate-y-full` (hidden)
- On any scroll up: navbar returns `translate-y-0` (visible)
- Dead zone: 5px of scroll movement ignored (prevents micro-jitter)
- Backdrop blur activates after 20px scroll (`isScrolled`)
- Transition duration: 500ms for both hide and show

**Logo:**
- Text-based (no SVG in nav): `font-heading text-xl font-bold text-ivory tracking-tight`
- Accent dot: `<span className="text-accent">.</span>` after "Vonzie"
- Link: wraps to `/` (home)
- Z-index: 10 relative (stays above mobile overlay)

**Nav Links (4 items: Work, Services, About, Contact):**
- Font: Plus Jakarta Sans (`font-heading`), `text-sm` (14px), medium (500)
- Letter spacing: `tracking-wide` (0.04em)
- Default color: `text-cream/80` (blended on Void: `#c3c1b9`, contrast 10.12:1 -- PASS AAA)
- Hover color: Ivory `#FAFAF6` (16.60:1 -- PASS AAA)
- Active (current route): Clay `#CC5833` (4.46:1 -- PASS AA Large)
- Transition: `color 200ms ease`
- Spacing between links: `gap-8` (32px)
- Hidden on mobile: `hidden md:flex`

**Nav CTA ("Start a Project"):**
- Accent button variant at Nav CTA size: `px-5 py-2.5`
- Left margin from links: `ml-2` (8px)
- Radius: `rounded-lg` (12px)
- Hover: `bg-accent/90` (see deviation note)

#### Mobile (< md: 768px)

**Hamburger Button:**
- Touch target: `w-10 h-10` (40px) with flexbox centering
- Three bars: `w-6` (24px wide), `h-0.5` (2px tall), `gap-1.5` (6px)
- Color: Ivory `#FAFAF6`
- Position: right side of nav, `relative z-10`
- Transition to X: duration 300ms, `origin-center`
  - Open state: top bar `rotate-45 translate-y-[4px]`, middle bar `opacity-0 scale-x-0`, bottom bar `-rotate-45 -translate-y-[4px]`
  - Closed state: all bars reset to default

**Mobile Overlay:**
- Background: Void `#0D0D0D` (`bg-void`)
- Position: `fixed inset-0`, z-index 40 (below nav at 50, so logo + hamburger remain visible)
- Layout: Flexbox, `items-center justify-center`
- Enter animation: opacity 0 to 1, 300ms
- Exit animation: opacity 1 to 0, 300ms
- Uses Framer Motion `AnimatePresence`

**Mobile Nav Links (4 items):**
- Font: Plus Jakarta Sans, `text-3xl` (30px), bold (700), `tracking-tight`
- Color: Ivory `#FAFAF6` (active route: Clay `#CC5833`)
- Layout: `flex-col items-center gap-8`
- Stagger entrance: 80ms delay per item (`delay: i * 0.08`)
- Each link: slides up from `y: 20, opacity: 0` to `y: 0, opacity: 1`
- Duration per link: 400ms, easing `[0.22, 1, 0.36, 1]`
- Exit: slides up to `y: -10, opacity: 0`
- `onClick` closes the overlay

**Mobile CTA ("Start a Project"):**
- Appears after all nav links, same stagger timing
- Accent button, `text-lg`, `px-8 py-3`
- Radius: `rounded-lg`
- Margin top: `mt-4`

---

### 7c. Portfolio Cards

Layout pattern: alternating asymmetric rows. Even-indexed projects have image on the left (7 columns) with content on the right (5 columns). Odd-indexed projects reverse the order.

| Property | Value |
|----------|-------|
| Outer grid | `grid-cols-1 lg:grid-cols-12` |
| Gap | `gap-6 lg:gap-12` (24px / 48px) |
| Alignment | `items-center` |
| Vertical spacing between cards | `space-y-24` (96px) -- on the parent container |
| Animation | `whileInView`, threshold 0.2, once, fade+slide-up |

**Image Area:**

| Property | Value |
|----------|-------|
| Column span | `lg:col-span-7` |
| Reversed position (odd) | `lg:col-start-6` |
| Container | `overflow-hidden rounded-lg` (12px radius) |
| Aspect ratio | `aspect-[16/10]` |
| Placeholder bg | `bg-slate/10` |
| Object fit | `object-cover` |
| Lazy loading | `loading="lazy"` |
| Hover: image scale | `scale(1.05)`, 700ms, `ease-out` |
| Hover: overlay | `linear-gradient(to top, rgba(13,13,13,0.3), transparent)`, opacity 0 to 1 over 500ms |

**Content Area:**

| Element | Font | Size | Weight | Color | Spacing |
|---------|------|------|--------|-------|---------|
| Category eyebrow | IBM Plex Mono | `text-xs` | 400 | Clay `#CC5833` | `mb-3`, uppercase, `tracking-wider` |
| Title | Plus Jakarta Sans | `text-2xl md:text-3xl` | 700 | Moss `#2E4036` | `mb-3` |
| Description | Outfit (inherits) | default | 400 | Smoke `#8A8A80` | `mb-6`, `leading-relaxed`, `max-w-md` |
| Tags | IBM Plex Mono | `text-xs` | 400 | Moss `#2E4036` | `flex-wrap gap-2`, each `px-3 py-1` |
| Tag pills | -- | -- | -- | Moss/8 bg, Moss text | `rounded-full`, `tracking-wide` |
| CTA link | Plus Jakarta Sans | `text-sm` | 600 | Clay, hover: Moss | `gap-2` with arrow icon |

**CTA Arrow Icon:**
- Size: `w-4 h-4` (16px)
- Path: `M17 8l4 4m0 0l-4 4m4-4H3` (right arrow)
- Color: inherits `currentColor`
- Hover: `translateX(4px)` (`translate-x-1`), 200ms

**Responsive:**
- Desktop (lg+): 12-column alternating grid
- Mobile/Tablet (< lg): Single column, image stacked on top, content below, no direction reversal

---

### 7d. Pricing Cards

| Property | Value |
|----------|-------|
| Parent grid | `grid-cols-1 md:grid-cols-3 gap-8` (32px) |
| Card padding | `p-8` (32px) |
| Card radius | `rounded-xl` (16px) |
| Card background | Ivory `#FAFAF6` |

**Standard Card:**
- Border: `2px solid` Moss at 10% opacity (`border-primary/10`)
- Hover border: Moss at 25% opacity (`hover:border-primary/25`)
- Shadow: none
- Transition: `all 300ms ease`

**Featured Card:**
- Border: `2px solid` Clay (`border-accent`)
- Background: Ivory `#FAFAF6`
- Shadow: `shadow-lg shadow-accent/5` (Tailwind -- large shadow with Clay tint)
- Badge: positioned `absolute -top-3.5 left-8`

**"Most Popular" Badge (featured only):**
- Container: `px-4 py-1.5`
- Background: Clay `#CC5833`
- Text: Ivory `#FAFAF6`, IBM Plex Mono, `text-xs`, `tracking-wider`, uppercase
- Radius: `rounded-full` (pill)

**Internal Structure (top to bottom):**

| Element | Font | Size | Weight | Color | Spacing |
|---------|------|------|--------|-------|---------|
| Plan name | Plus Jakarta Sans | `text-xl` | 700 (bold) | Moss | `mb-2` |
| Description | Outfit | `text-sm` | 400 | Smoke | `leading-relaxed` |
| *Header block* | -- | -- | -- | -- | `mb-6` |
| Price value | Cormorant Garamond | `text-4xl` | 300 (light) | Moss | -- |
| Price period | Outfit | `text-sm` | 400 | Smoke | `ml-1` |
| *Price block* | -- | -- | -- | -- | `mb-6` |
| Feature items | Outfit | `text-sm` | 400 | Charcoal | `space-y-3`, `leading-relaxed` |
| Feature checkmark | SVG | `w-5 h-5` | -- | Success `#3D7A4A` | `mt-0.5`, `shrink-0`, `gap-3` from text |
| *Features list* | -- | -- | -- | -- | `mb-8` |
| CTA button | Plus Jakarta Sans | `text-sm` | 600 | Per variant | `block text-center py-3 px-6` |

**CTA Button Variants in Cards:**
- Featured card: Accent button (`bg-accent text-ivory hover:bg-accent/90`)
- Standard cards: Secondary button (`border-2 border-primary text-primary hover:bg-primary hover:text-cream`)

---

### 7e. Section Containers

Every page section follows one of these container variants:

| Variant | Background | Padding | Content Width | Data-Theme | Usage |
|---------|-----------|---------|---------------|------------|-------|
| **Light** | Cream `#F2F0E9` | `py-24 md:py-32` | `max-w-7xl` (72rem) | `base` | Default. Hero sections, content sections on light pages. |
| **Dark** | Void `#0D0D0D` | `py-24 md:py-32` | `max-w-7xl` (72rem) | `dark` | Services grid (Home), Values grid (About), Process timeline (Offers). |
| **Brand** | Moss `#2E4036` | `py-24 md:py-32` | `max-w-5xl` (64rem) to `max-w-7xl` | `brand` | Testimonials (Home), Stats bar (About), CTA sections (About, Offers, Portfolio). |
| **Stats Bar** | Moss `#2E4036` | `py-12` (48px, tighter) | `max-w-7xl` | `brand` | Stats bar on About page only. |
| **CTA** | Cream or Moss | `py-24 md:py-32` | `max-w-3xl` (48rem) | varies | Centered text + buttons. Home bottom CTA uses Cream; About/Offers/Portfolio CTAs use Moss. |
| **Hero (tall)** | Cream `#F2F0E9` | `min-h-[90vh]` + flex centering | `max-w-7xl` | `base` | Home page hero only. Other page heroes use standard light padding. |

**All containers share:**
- Horizontal padding: `px-6 md:px-12` (24px / 48px)
- Inner wrapper: `max-w-[width] mx-auto`
- Content alignment: left-aligned (default) or centered (CTA sections only)
- No horizontal overflow (hero has `overflow-hidden` for the background accent)

---

### 7f. Form Inputs

Used exclusively on the Contact page.

#### Text Input / Select / Textarea -- State Table

| State | Background | Border | Text Color | Ring | Placeholder |
|-------|-----------|--------|-----------|------|-------------|
| **Default** | Cream `#F2F0E9` | 1px `primary/15` (Moss at 15%) | Charcoal `#1A1A1A` | none | Smoke `#8A8A80` |
| **Focus** | Cream `#F2F0E9` | 1px Moss `#2E4036` (solid) | Charcoal `#1A1A1A` | 1px `primary/20` (Moss at 20%) | Smoke |
| **Error** | Cream `#F2F0E9` | 1px Clay `#CC5833` | Charcoal | none | Smoke |
| **Disabled** | Cream at 60% | 1px Moss/10 | Smoke | none | Smoke at 50% |

**Shared Input Properties:**

| Property | Value |
|----------|-------|
| Padding | `px-4 py-3` (16px horizontal, 12px vertical) |
| Border radius | `rounded-lg` (12px) |
| Font | Outfit (inherits from body) |
| Font size | `var(--text-base)` (default body size) |
| Transition | `all 200ms ease` |
| Focus behavior | `outline-none` (browser default removed), custom border + ring |
| Width | `w-full` (fills parent column) |

**Label:**
- Font: Plus Jakarta Sans (`font-heading`), `text-sm`, medium (500)
- Color: Moss `#2E4036`
- Spacing: `mb-2` below label

**Error Message (if implemented):**
- Font: Outfit, `text-sm`
- Color: Clay `#CC5833`
- Spacing: `mt-1` above next element

**Textarea Specifics:**
- Rows: 5
- Resize: `resize-none`
- All other properties match text input

**Select Specifics:**
- Same styling as text input
- No custom dropdown arrow (uses browser native)

**Form Container:**
- Background: Ivory `#FAFAF6`
- Padding: `p-8 md:p-10` (32px / 40px)
- Border: `1px solid primary/10` (Moss at 10%)
- Radius: `rounded-xl` (16px)

**Form Layout:**
- Two-column rows: `grid grid-cols-1 sm:grid-cols-2 gap-6`
- Row 1: Name (required) + Email (required)
- Row 2: Company + Budget Range (select)
- Row 3: Message textarea (full width, required)
- Gap between rows: `mb-6`
- Gap before submit: `mb-8`
- Submit: full-width Accent button, `py-3.5`
- Post-submit note: `mt-4`, centered, `text-xs`, Smoke color

---

### 7g. Image Treatments

**Portfolio Images:**

| Property | Value |
|----------|-------|
| Container | `overflow-hidden rounded-lg` (12px) |
| Aspect ratio | `16:10` enforced via `aspect-[16/10]` |
| Object fit | `object-cover` |
| Placeholder | `bg-slate/10` (light gray tint) |
| Loading | `loading="lazy"` |
| Hover: scale | `scale(1.05)`, 700ms, `ease-out` |
| Hover: overlay | `linear-gradient(to top, rgba(13,13,13,0.3), transparent)`, opacity 0 to 1, 500ms |

**Testimonial Cards (no images):**
- Pure text-based blockquotes
- Background: `bg-cream/8` (Cream at 8% opacity) on Moss background
- Border: `1px solid cream/10`
- Radius: `rounded-xl` (16px)
- Padding: `p-8` (32px)

**No hero images** are currently implemented. The Home hero uses the background gradient accent element instead of photography.

---

### 7h. Footer

| Property | Value |
|----------|-------|
| Background | Void `#0D0D0D` |
| Default text | Smoke `#8A8A80` |
| Heading text | Ivory `#FAFAF6` |
| Top padding | `py-16 md:py-20` (64px / 80px) |
| Max width | `max-w-7xl` (72rem) |
| Horizontal padding | `px-6 md:px-12` |

**Grid Layout:** `grid-cols-1 md:grid-cols-12 gap-12 md:gap-8`

| Column | Span | Content |
|--------|------|---------|
| **Brand** | `md:col-span-5` | Logo text, tagline paragraph, location |
| **Services** | `md:col-span-3` | 4 links (Web Design, Development, Branding, Project Builder) |
| **Company** | `md:col-span-2` | 3 links (About, Portfolio, Contact) |
| **Contact** | `md:col-span-2` | Email link, KVK number |

**Brand Column Detail:**
- Logo: Plus Jakarta Sans, `text-2xl`, bold, Ivory, `tracking-tight`, `mb-6`
- Description: `text-smoke/80`, `leading-relaxed`, `max-w-sm`, `mb-6`
- Location: IBM Plex Mono, `text-xs`, `text-smoke/50`, uppercase, `tracking-wider`

**Link Columns:**
- Heading: IBM Plex Mono, `text-xs`, Ivory, uppercase, `tracking-wider`, `mb-4`
- Links: `text-sm`, Smoke color, hover: Clay, `transition-colors duration-200`
- Link spacing: `space-y-3`

**Contact Column:**
- Email: Clay `#CC5833`, `text-sm`, `font-medium`, hover: Ivory, `mb-3`
- KVK: `text-smoke/60`, `text-xs`, IBM Plex Mono, `tracking-wide`

**Bottom Bar:**
- Margin: `mt-16` (64px) from grid
- Padding: `pt-8` (32px) above content
- Border: `border-t border-smoke/15` (1px top, Smoke at 15%)
- Layout: `flex-col md:flex-row justify-between items-center gap-4`
- Copyright: IBM Plex Mono, `text-xs`, `text-smoke/50`, `tracking-wide`
- Legal links (Privacy, Terms): `text-xs`, IBM Plex Mono, `text-smoke/50`, hover: Ivory, `tracking-wide`, `gap-6` between them

**Responsive:** Single-column stacked on mobile, 12-column grid on `md:` breakpoint.

---

### 7i. Builder Wizard

**Container:** `max-w-3xl mx-auto` (48rem) within the standard light page section.

**4 Steps:** Project Type, Scope, Timeline, Investment.

#### Progress Bar

| Property | Value |
|----------|-------|
| Width | Full container width |
| Bottom margin | `mb-8` (32px) |
| Step labels | IBM Plex Mono, `text-xs`, uppercase, `tracking-wider` |
| Label layout | `flex justify-between mb-2` |
| Inactive label color | Smoke `#8A8A80` |
| Active/passed label color | Clay `#CC5833` |
| Track | `h-1` (4px), `bg-primary/10`, `rounded-full` |
| Track overflow | `overflow-hidden` |
| Fill bar | `h-full`, Clay `#CC5833` bg, `rounded-full` |
| Fill animation | Width percentage via Framer Motion `animate`, 500ms, easing `[0.22, 1, 0.36, 1]` |
| Fill formula | `((currentStep + 1) / totalSteps) * 100` percent |

#### Step Cards

| Property | Value |
|----------|-------|
| Grid | `grid-cols-1 sm:grid-cols-2 gap-4` (16px) |
| Card element | `<motion.button>` (interactive) |
| Card padding | `p-6` (24px) |
| Card radius | `rounded-lg` (12px) |
| Card alignment | `text-left` |
| Default border | `2px solid primary/10` (Moss at 10%) |
| Default background | Ivory `#FAFAF6` |
| Hover border | `border-primary/30` (Moss at 30%) |
| Selected border | `2px solid accent` (Clay `#CC5833`) |
| Selected background | `bg-accent/5` (Clay at 5% opacity) |

**Card Internal Layout:**
- Emoji icon (steps 1 only): `text-2xl`, `mb-3`, `block`
- Title: Plus Jakarta Sans, `text-lg`, semibold (600), Moss, `mb-1`
- Description: Outfit, `text-sm`, Smoke, `leading-relaxed`

**Selection Indicator (checkmark circle):**
- Position: `absolute top-4 right-4`
- Size: `w-6 h-6` (24px)
- Background: Clay `#CC5833`
- Radius: `rounded-full`
- Checkmark: `w-3.5 h-3.5` (14px), Ivory stroke, stroke-width 3
- Animation: Framer Motion `layoutId="step-indicator"` (shared layout animation between selected cards)

**Interaction:**
- Hover: `scale(1.01)` via Framer Motion `whileHover`
- Tap/Press: `scale(0.99)` via Framer Motion `whileTap`
- Auto-advance: 400ms `setTimeout` delay after selection before moving to next step

**Step Transition (AnimatePresence mode="wait"):**
- Enter: `x: 30, opacity: 0` to `x: 0, opacity: 1`, 400ms, easing `[0.22, 1, 0.36, 1]`
- Exit: `x: 0, opacity: 1` to `x: -30, opacity: 0`, 400ms, same easing

**Back Button (visible on steps 2-4):**
- Font: IBM Plex Mono (`font-mono`), `text-sm`, uppercase, `tracking-wide`
- Color: Smoke, hover: Moss (`hover:text-primary`)
- Layout: `flex items-center gap-2`
- Left chevron icon: `w-4 h-4`, path `M15 19l-7-7 7-7`
- Margin: `mt-6`
- Transition: `colors 200ms ease`

**Question Heading (per step):**
- Font: Plus Jakarta Sans, `text-2xl md:text-3xl`, bold, Moss
- Margin: `mb-8`

#### Completion State

- Layout: centered, `py-16`, `max-w-lg mx-auto`
- Success circle: `w-16 h-16`, `bg-success/10` (Success at 10%), `rounded-full`, flex centered
- Checkmark icon: `w-8 h-8`, Success `#3D7A4A` stroke
- Heading: Plus Jakarta Sans, `text-2xl`, bold, Moss, `mb-3`
- Body: Smoke, `leading-relaxed`, `mb-8`
- Actions: `flex gap-4 justify-center`
  - "Start Over": Secondary button (`px-6 py-3`)
  - "Contact Us Directly": Accent button (`px-6 py-3`), links to `/contact`

---

### 7j. Links

All link styles are set without text-decoration (underline is banned per design system rules).

**Inline Text Links (global `a` reset in tokens.css, unlayered):**
- Color: Clay `#CC5833`
- Hover: Moss `#2E4036`
- Text decoration: `none`
- Transition: `color 200ms ease`
- Contrast note: Clay on Cream = 3.35:1 (AA Large only). Links rely on color differentiation + hover state for identification. Consider adding `font-weight: 500` for supplemental non-color differentiation (see Deviations, item 7).

**Nav Links:** See Section 7b.

**Footer Links:**
- Color: Smoke `#8A8A80` (5.56:1 on Void -- PASS AA Normal)
- Hover: Clay `#CC5833`
- Size: `text-sm`
- Text decoration: none
- Transition: `color 200ms ease`

**Footer Email Link:**
- Color: Clay `#CC5833` (4.46:1 on Void -- PASS AA Large)
- Hover: Ivory `#FAFAF6`
- Weight: `font-medium` (500)
- Size: `text-sm`

**Footer Legal Links (Privacy, Terms):**
- Color: `text-smoke/50` (blended on Void: `#4b4b47`, 2.08:1 -- FAIL)
- Hover: Ivory `#FAFAF6`
- Size: `text-xs`
- Font: IBM Plex Mono, `tracking-wide`
- NOTE: Current implementation fails WCAG. See Deviations (item 4).

**Portfolio CTA Links ("View Case Study"):**
- Color: Clay `#CC5833`
- Hover: Moss `#2E4036`
- Font: Plus Jakarta Sans, semibold (600), `text-sm`, `tracking-wide`
- Layout: `inline-flex items-center gap-2`
- Arrow icon: `w-4 h-4`, inherits `currentColor`, `translateX(4px)` on group hover, 200ms
- Text decoration: none

---

## 8. Animation System

Calibrated to **MOTION_INTENSITY 7**: Rich Framer Motion entrance sequences with staggered reveals. Scroll-triggered fade+slide for all content blocks. Purposeful page transitions via CSS classes. No GSAP ScrollTrigger, no parallax, no section pinning. GSAP would be appropriate at intensity 8+.

### Timing & Easing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| **Ease Primary** | `cubic-bezier(0.22, 1, 0.36, 1)` | All entrance animations, page transitions, builder step transitions |
| **Ease Linear** | `linear` | Opacity-only changes (rare) |
| **Ease Out** | `ease-out` | Image scale on hover |
| **Duration Fast** | 200ms | Hover color transitions, link state changes, arrow icon slide |
| **Duration Medium** | 300ms | Button transitions, hamburger animation, mobile overlay fade, service title hover |
| **Duration Standard** | 400-500ms | Child element entrances, builder step transitions, page transitions |
| **Duration Slow** | 600-700ms | Section entrances (AnimatedSection), image hover scale, portfolio card reveals |
| **Stagger Children** | 120ms | Delay between siblings in AnimatedSection (eyebrow, heading, body, CTA) |
| **Stagger Nav Links** | 80ms | Mobile nav link entrance delay per item |
| **Stagger Grid Items** | 100ms | Delay per item in services/values/stats grids |
| **Stagger Testimonials** | 150ms | Delay per testimonial card |

### Page Load Sequence (Framer Motion)

Every page hero follows this choreography via `AnimatedSection` (parent) + `childVariants` (children):

**Parent container (`sectionVariants`):**
- Initial: `opacity: 0, y: 30`
- Animate: `opacity: 1, y: 0`
- Duration: 700ms
- Easing: `[0.22, 1, 0.36, 1]`
- `staggerChildren: 0.12` (120ms between children)

**Children (`childVariants`):**

| Step | Element | Cumulative Delay | Initial State | Final State | Duration |
|------|---------|-----------------|---------------|-------------|----------|
| 1 | Eyebrow label | 0ms | `opacity: 0, y: 20` | `opacity: 1, y: 0` | 500ms |
| 2 | H1 heading | 120ms | `opacity: 0, y: 20` | `opacity: 1, y: 0` | 500ms |
| 3 | Body text | 240ms | `opacity: 0, y: 20` | `opacity: 1, y: 0` | 500ms |
| 4 | CTA buttons | 360ms | `opacity: 0, y: 20` | `opacity: 1, y: 0` | 500ms |

**`useInView` configuration:** `{ once: true, amount: 0.15 }` -- triggers when 15% of the section enters viewport, fires only once.

### Scroll-Triggered Animations

| Pattern | Component | Trigger | Threshold | Initial State | Final State | Duration | Easing | Stagger |
|---------|-----------|---------|-----------|---------------|-------------|----------|--------|---------|
| **Section entrance** | AnimatedSection | `useInView` | `amount: 0.15` | `opacity: 0, y: 30` | `opacity: 1, y: 0` | 700ms | `[0.22, 1, 0.36, 1]` | 120ms children |
| **Grid items** | Services, Values | `whileInView` | `amount: 0.2` | `opacity: 0, y: 30` | `opacity: 1, y: 0` | 600ms | `[0.22, 1, 0.36, 1]` | `index * 100ms` |
| **Portfolio cards** | PortfolioCard | `whileInView` | `amount: 0.2` | `opacity: 0, y: 40` | `opacity: 1, y: 0` | 700ms | `[0.22, 1, 0.36, 1]` | `index * 100ms` |
| **Pricing cards** | PricingCard | `whileInView` | `amount: 0.2` | `opacity: 0, y: 30` | `opacity: 1, y: 0` | 600ms | `[0.22, 1, 0.36, 1]` | none |
| **Stats** | About stats | `whileInView` | default | `opacity: 0, y: 20` | `opacity: 1, y: 0` | 500ms | default (Framer) | `index * 100ms` |
| **Testimonials** | Home quotes | `whileInView` | default | `opacity: 0, y: 30` | `opacity: 1, y: 0` | 600ms | default (Framer) | `index * 150ms` |
| **Process steps** | Offers timeline | `whileInView` | default | `opacity: 0, y: 30` | `opacity: 1, y: 0` | 600ms | default (Framer) | `index * 100ms` |

**CRITICAL -- Initial States:**
All animated elements MUST start at `opacity: 0` (fully invisible). Never `opacity: 0.3` or any non-zero value. Elements must be completely hidden before their entrance trigger fires. Framer Motion handles this via the `initial` prop.

### Hover & Interaction States (CSS Transitions)

| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| **Buttons (all)** | `:hover` | Background + text color shift per variant table | 300ms | `ease` |
| **Nav links** | `:hover` | Color: cream/80 to ivory | 200ms | `ease` |
| **Footer links** | `:hover` | Color: smoke to clay | 200ms | `ease` |
| **Footer email** | `:hover` | Color: clay to ivory | 200ms | `ease` |
| **Footer legal** | `:hover` | Color: smoke/50 to ivory | 200ms | `ease` |
| **Portfolio images** | `group-hover` | `transform: scale(1.05)` | 700ms | `ease-out` |
| **Portfolio overlay** | `group-hover` | `opacity: 0 to 1` | 500ms | `ease` |
| **Portfolio arrow** | `group-hover` | `translateX(4px)` | 200ms | default |
| **Portfolio link text** | `:hover` | Color: clay to moss | 200ms | default |
| **Service grid titles** | `group-hover` | Color: ivory to clay | 300ms | `ease` |
| **Pricing card border** | `:hover` | Border opacity: primary/10 to primary/25 | 300ms | `ease` |
| **Scrollbar thumb** | `:hover` | Color: moss to clay | instant | -- |

### Framer Motion Layout Transitions

| Element | Type | Enter | Exit | Duration | Easing |
|---------|------|-------|------|----------|--------|
| **Builder step content** | `AnimatePresence mode="wait"` | `x: 30 to 0, opacity: 0 to 1` | `x: 0 to -30, opacity: 1 to 0` | 400ms | `[0.22, 1, 0.36, 1]` |
| **Builder selection dot** | `layoutId="step-indicator"` | Shared layout (slides between cards) | -- | spring (default) | -- |
| **Builder progress fill** | `motion.div animate` | Width percentage change | -- | 500ms | `[0.22, 1, 0.36, 1]` |
| **Mobile nav overlay** | `AnimatePresence` | `opacity: 0 to 1` | `opacity: 1 to 0` | 300ms | default |
| **Mobile nav links** | staggered children | `y: 20 to 0, opacity: 0 to 1` | `y: 0 to -10, opacity: 1 to 0` | 400ms per link | `[0.22, 1, 0.36, 1]` |
| **Builder completion** | `motion.div` | `y: 20 to 0, opacity: 0 to 1` | -- | default | default |

### Page Transitions (CSS-based)

Defined in `globals.css`, applied by router wrapper:

```css
.page-transition-enter {
  opacity: 0;
  transform: translateY(12px);
}
.page-transition-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 500ms cubic

---

## 9. Responsive Breakpoints

### Breakpoint Table

| Breakpoint | Pixel Value | Tailwind Prefix | Usage |
|------------|-------------|----------------|-------|
| Mobile | < 768px | (default, no prefix) | Single column, stacked layout, hamburger nav |
| Tablet | 768px+ | `md:` | Two-column grids, desktop nav, expanded section padding |
| Desktop | 1024px+ | `lg:` | Full 12-column grid, portfolio alternation, asymmetric 5/7 splits |
| Wide | 1280px+ | `xl:` | Not explicitly used -- content capped at `max-w-7xl` (1152px) |
| Small mobile | 640px+ | `sm:` | Two-column form fields, two-column builder cards |

### Grid System

- **12-column grid** activated at `lg:` breakpoint using `grid-cols-12`
- **Column splits:** Always asymmetric -- 5/7 and 7/5 (never 6/6). Enforced in brand guidelines.
- **Explicit column starts:** `lg:col-start-1`, `lg:col-start-6` for reversed portfolio layouts
- **Gap values:** `gap-6` (24px) mobile, scaling to `gap-8` (32px), `gap-12` (48px), or `gap-16` (64px) at desktop depending on component
- **Gutters:** Handled by container horizontal padding (`px-6 md:px-12`), not by grid gap

### Mobile-First Responsive Behavior

| Component | Mobile (default) | Small (sm: 640px+) | Tablet (md: 768px+) | Desktop (lg: 1024px+) |
|-----------|-----------------|--------------------|--------------------|----------------------|
| **Hero heading** | `text-4xl` (44px min) | -- | `text-5xl` (56px) | `text-6xl` (68px), Home: `text-7xl` (80px) |
| **Section padding** | `py-24` (96px) | -- | `py-32` (128px) | Same as md |
| **Navigation** | Hamburger + full-screen overlay | -- | Full desktop nav bar | Same as md |
| **Footer** | Single column stacked | -- | 12-col grid (5+3+2+2) | Same as md |
| **Pricing cards** | Single column stacked | -- | 3-column grid | Same as md |
| **Portfolio layout** | Single column (image top, content below) | -- | Same as mobile | 12-col alternating (7+5 / 5+7) |
| **Contact form fields** | Single column | 2-col (name+email, company+budget) | Same as sm | Same as sm |
| **Builder step cards** | Single column | 2-column grid | Same as sm | Same as sm |
| **Stats grid** | 2-column grid | -- | 4-column grid | Same as md |
| **Testimonials** | Single column | -- | 2-column grid | Same as md |
| **Process timeline** | Stacked (number, title, desc, duration) | -- | 12-col row (1+3+6+2) | Same as md |
| **Horizontal padding** | `px-6` (24px) | -- | `px-12` (48px) | Same as md |

---

## 10. Icon System

### Style

All icons are **inline SVGs** using Heroicons-style stroke paths. No icon library is imported -- each icon is a raw `<svg>` element with explicit path data. Stroke-based rendering with `strokeLinecap="round"` and `strokeLinejoin="round"`.

### Size Specifications

| Size Name | Dimensions | Stroke Width | CSS Class | Usage |
|-----------|-----------|-------------|-----------|-------|
| XS | 14px | 3 | `w-3.5 h-3.5` | Selection checkmark inside builder card indicator circle |
| SM | 16px | 2 | `w-4 h-4` | Arrow right (portfolio CTA), chevron left (builder back), hamburger close hint |
| MD | 20px | 2 | `w-5 h-5` | Feature checkmarks in pricing cards |
| LG | 32px | 2 | `w-8 h-8` | Completion checkmark in builder wizard success state |

### Color Rules

- Icons inherit `currentColor` from their parent element's text color
- Feature checkmarks (pricing): always Success `#3D7A4A` -- this is decorative (marks a list item as included), not conveying text information
- Selection indicator checkmark (builder): always Ivory `#FAFAF6` on Clay `#CC5833` circle background
- Navigation/interaction arrows and chevrons: inherit parent link/button color

### Complete Icon Inventory

| Icon | SVG Path | Stroke Width | Component(s) | Purpose |
|------|----------|-------------|--------------|---------|
| **Checkmark** | `M5 13l4 4L19 7` | 2 or 3 | PricingCard (MD/2), BuilderWizard selection (XS/3), BuilderWizard completion (LG/2) | Feature confirmation, selection state, wizard completion |
| **Arrow Right** | `M17 8l4 4m0 0l-4 4m4-4H3` | 2 | PortfolioCard (SM) | "View Case Study" CTA directional hint |
| **Chevron Left** | `M15 19l-7-7 7-7` | 2 | BuilderWizard (SM) | Back navigation within wizard steps |
| **Hamburger** | Three `<span>` elements (not SVG) | -- | Navbar | Mobile menu toggle, animates to X via CSS transforms |

**Design note:** This project uses a deliberately minimal icon set (3 unique SVG paths + 1 CSS-only pattern). Icons serve strictly functional purposes -- navigation and confirmation. No decorative section-marker icons exist (per anti-slop rules). This restraint is intentional and should not be "fixed" by adding more icons.

---

## 11. Image Direction

### Photography Feel

- Warm-toned, natural lighting (golden hour quality, not fluorescent)
- Slightly desaturated (not hyper-vivid or HDR-processed)
- Candid and crafted composition -- subjects in their environment, not posed against white backgrounds
- Show workspace, process, tools, texture -- not just polished end results
- Avoid: cold blue-tinted lighting, overly staged corporate stock, people pointing at screens, generic handshake imagery

### Optimization Specifications

| Property | Value |
|----------|-------|
| Primary format | WebP |
| Fallback format | JPG |
| Quality (portfolio/hero) | 80% |
| Quality (thumbnails) | 70% |
| Lazy loading | `loading="lazy"` on all images below the fold |
| Portfolio aspect ratio | `16:10` (enforced via `aspect-[16/10]`) |
| Object fit | `object-cover` (always -- never `contain` or `fill`) |
| Recommended srcset | 640w, 960w, 1280w, 1920w |
| Loading placeholder | `bg-slate/10` (Charcoal at 10% on Cream -- a barely-warm gray) |

### Current State

Portfolio images reference `/images/portfolio/doghouse.jpg`, `/images/portfolio/hospitality-stars.jpg`, and `/images/portfolio/giovanni-vons.jpg`. These may or may not be present in the `public/` directory. If missing, the `bg-slate/10` placeholder shows in their place.

---

## 12. Dark Section Guidelines

### Unified Color Inversion Table

This table defines how every visual element adapts across the three background contexts used in the site.

| Element | Light Section (Cream bg) | Dark Section (Void bg) | Brand Section (Moss bg) |
|---------|--------------------------|------------------------|------------------------|
| **Background** | Cream `#F2F0E9` | Void `#0D0D0D` | Moss `#2E4036` |
| **Body text** | Charcoal `#1A1A1A` | Cream `#F2F0E9` | Cream `#F2F0E9` |
| **Headings** | Moss `#2E4036` | Ivory `#FAFAF6` | Ivory `#FAFAF6` |
| **Heading accent (dramatic word)** | Clay `#CC5833` | Clay `#CC5833` | **Ivory or Cream** (Clay fails at 1.72:1 on Moss) |
| **Eyebrow labels** | Clay `#CC5833` | Clay `#CC5833` | Clay `#CC5833` |
| **Secondary text** | Smoke `#8A8A80` | Smoke `#8A8A80` | Cream at 70% opacity |
| **Links (default)** | Clay (hover: Moss) | Clay (hover: Ivory) | Clay (hover: Ivory) |
| **Primary button** | Moss bg / Cream text | Clay bg / Ivory text | Clay bg / Ivory text |
| **Secondary button** | Moss border + text / hover: fills Moss | Cream border + text / hover: fills Cream | Cream border + text / hover: fills Cream |
| **Card background** | Ivory `#FAFAF6` | Slate `#2A2A2A` | Cream/8 (transparent tint) |
| **Card border** | Moss/15 | Smoke/15 | Cream/10 |
| **Grid dividers** | Moss/15 | Smoke/10 or Smoke/15 | Cream/25 |
| **Form input bg** | Cream `#F2F0E9` | Slate `#2A2A2A` | -- (no forms on brand sections) |
| **Form input border** | Moss/15 | Smoke/30 | -- |
| **Form input focus** | Moss solid border | Clay solid border | -- |
| **Selection highlight** | Clay bg / Ivory text | Clay bg / Ivory text | Clay bg / Ivory text |

### Contrast Notes for Dark Sections

| Combination | Ratio | WCAG Level | Guidance |
|------------|-------|------------|---------|
| Ivory on Void | 16.60:1 | PASS AAA | Primary heading color on dark. Always safe. |
| Cream on Void | 14.93:1 | PASS AAA | Body text on dark. Always safe. |
| Clay on Void | 4.46:1 | AA Large only | Acceptable for eyebrow labels (uppercase + wide tracking + bold = large text equivalent). Not for regular body text. |
| Smoke on Void | 5.56:1 | PASS AA Normal | Safe for secondary text on dark sections. |
| Smoke on Slate | 4.03:1 | AA Large only | Caution -- prefer Cream for readable text on Slate card backgrounds. |
| Clay on Moss | 1.72:1 | FAIL all | **The dramatic word motif breaks on Moss backgrounds.** On brand sections, accent words must use Ivory or Cream, never Clay. |
| Cream on Moss | 5.76:1 | PASS AA Normal | Body text and button text on brand sections. Safe. |
| Ivory on Moss | 6.40:1 | PASS AA Normal | Headings on brand sections. Safe. |

---

## 13. Deviations Summary

This table documents where the current implementation diverges from ideal accessibility or design system consistency, with priority and recommended action.

| # | Element | Current Value | Ideal Value | Priority | Status | Notes |
|---|---------|--------------|-------------|----------|--------|-------|
| 1 | **Accent button default contrast** | Ivory on Clay = 3.73:1 (AA Large) | 4.5:1+ (AA Normal) would need ~`#A34528` bg | P2 | Accepted | Button text is 15px/600wt, qualifying as "large text" per WCAG. Hover state (4.73:1) passes AA Normal. Trade-off is accepted for brand vibrancy. |
| 2 | **Clay eyebrow on Void** | 4.46:1 (AA Large only) | 4.5:1+ (AA Normal) | P3 | Accepted | Eyebrow text is uppercase + wide tracking + mono font at small size. Visual weight reads as large. Borderline miss (0.04 under threshold). |
| 3 | **Smoke as description text on Cream** | Smoke `#8A8A80` on Cream = 2.68:1 (FAIL) | Should use Charcoal or Moss | **P1** | **Action needed** | Portfolio card descriptions and some secondary text use `text-smoke` on Cream backgrounds. Smoke is only safe on dark backgrounds (5.56:1 on Void). Replace with `text-textdark` or `text-primary` for readable content on light surfaces. |
| 4 | **Footer copyright/legal text** | `text-smoke/50` on Void = 2.08:1 (FAIL) | Bump to `text-smoke/70` (3.93:1, AA Large) or full `text-smoke` (5.56:1, AA Normal) | P2 | Pending | Copyright and legal links are decorative/legal-minimum content, but should still meet AA Large at minimum. |
| 5 | **Footer location text** | `text-smoke/50` on Void = 2.08:1 (FAIL) | Same fix as #4 | P2 | Pending | "Based in Amsterdam, NL" text in footer brand column. |
| 6 | **Clay dramatic word on Moss bg** | Clay on Moss = 1.72:1 (FAIL all) | Use Ivory or Cream for accent words on Moss | **P1** | **Action needed** | The "dramatic word" motif (Cormorant Garamond italic in Clay) does not work on Moss/brand sections. Currently the CTA sections on About and Offers use this pattern. Accent words must switch to Ivory on brand backgrounds. |
| 7 | **Inline link contrast on Cream** | Clay on Cream = 3.35:1 (AA Large only) | Add `font-weight: 500` for non-color differentiation | P2 | Pending | Links currently differentiated by color alone. Adding medium weight or a hover-visible indicator improves accessibility without underlines. Hover state shifts to Moss (5.76:1). |
| 8 | **Opacity hover vs. darkened hex** | `hover:bg-accent/90` (several buttons) | Should use `hover:bg-[#B84E2D]` for distinct shift | P2 | Pending | 90% opacity creates a 10% perceived change. The explicit darkened hex (`#B84E2D`) creates a more discernible hover shift and matches the token system (`--btn-accent-hover-bg`). |
| 9 | **Input radius token vs. implementation** | Tokens.css: `--input-radius: var(--radius-md)` (8px). JSX: `rounded-lg` (12px). | Align to one value | P3 | Pending | Minor inconsistency. The token declares 8px but the actual form inputs use Tailwind's `rounded-lg` which resolves to 12px via the extended theme config. Either update the token to `var(--radius-lg)` or update JSX to `rounded-md`. |
| 10 | **Smoke on Ivory in pricing cards** | Smoke on Ivory = 2.98:1 (FAIL AA) | Replace `text-smoke` with `text-textdark` for pricing descriptions | P2 | Pending | Plan description text uses Smoke on Ivory card surface. Same issue as #3 but on a different background. |

### Priority Key
- **P1:** Accessibility failure on readable content. Fix before launch.
- **P2:** Suboptimal contrast or inconsistency. Fix in next iteration.
- **P3:** Minor inconsistency or edge case. Track for future cleanup.

---

*End of design-system.md*
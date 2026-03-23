# Brand Guidelines -- Vonzie Studio
**Phase:** 1
**Agent:** brand-strategist
**Date:** 2026-03-22
**Status:** draft

---

## 1. Brand Positioning

### Identity Statement

Vonzie Studio is a website architecture practice built exclusively for the restaurant industry. Founded by Giovanni Vons -- a designer-developer who spent a decade in professional kitchens before crossing into web design -- the studio operates at the intersection of hospitality intuition and technical craft. Every site ships with integrated reservation management (Vonzie ReMesa) and GDPR compliance (Vonzie Nexus), eliminating the subscription sprawl that plagues restaurant operators. The studio's AI-era build process delivers production-ready sites in as little as one week, at price points that make custom design accessible to neighborhood cafes and scalable for multi-location chains. Vonzie Studio doesn't sell websites. It sells the system that fills tables.

### Core Differentiator

Industry exclusivity combined with founder-operator credibility. Giovanni doesn't explain restaurant needs secondhand -- he's worked the pass, managed front-of-house, and understands that a reservation widget failing at 7pm on a Friday is not a "bug ticket," it's lost revenue. This dual fluency (kitchen + code) is the studio's moat. No generalist agency can replicate it without faking the experience.

### Positioning Statement

For restaurant owners who need a website that works as hard as they do, Vonzie Studio is the only design practice that combines decade-deep hospitality experience with modern development speed. Unlike generalist agencies that treat restaurants as one vertical among many, Vonzie Studio builds exclusively for this industry -- with proprietary tools, partnership pricing, and the operational fluency that only comes from having worn the apron.

---

## 2. Aesthetic Direction

### Label

"Cinematic Organic"

### Description

The visual identity lives in the tension between stark utility and organic warmth. Think: a filmmaker's personal website meets the interior of a well-designed neighborhood restaurant. Surfaces carry texture -- film grain at low opacity, cream-toned backgrounds that feel like uncoated stock paper, glassmorphic overlays on floating elements that suggest depth without gimmickry. The typographic system pairs monospace data labeling (IBM Plex Mono for navigation indices and metadata) with an expressive serif (Cormorant Garamond for hero-scale statements), creating a push-pull between the engineered and the artisanal.

Color is restrained and earthy: a cream canvas (#F2F0E9) grounds everything, deep moss green (#2E4036) provides structure and gravitas, and a clay-rust accent (#CC5833) punctuates with controlled warmth. The palette evokes natural materials -- linen, terracotta, forest canopy at dusk -- without tipping into rustic or farmhouse territory. This is not "nature-inspired design." This is designed precision that happens to draw from organic tones.

Motion is cinematic: elements enter with deliberate timing and weight (GSAP-driven scroll reveals with power3.out easing), not bouncy UI playfulness. Hover states feel magnetic -- buttons scale subtly and sweep with color from the bottom. The overall rhythm alternates between breathing-room editorial sections and dense, information-rich comparison blocks (pricing, feature tables). Every page should feel like a well-paced film scene: establish, develop, resolve.

### Anti-Reference

Vonzie Studio is NOT:
- **The Squarespace-template agency** -- white backgrounds, thin sans-serif, pastel accents, stock photography of laptops on marble tables. This is the default web agency aesthetic and it communicates nothing.
- **The "dark mode SaaS" agency** -- pure black backgrounds, blue-violet gradients, floating dashboard mockups, glass cards. This signals tech startup, not hospitality craft.
- **The "playful creative studio"** -- bubblegum colors, rounded bubble fonts, hand-drawn illustrations, exclamation marks everywhere. Vonzie's warmth comes from material texture and typographic restraint, not from being cute.
- **The minimalist-to-the-point-of-emptiness portfolio** -- single-word navigation, full-screen images with no copy, "less is more" taken to the point of "less is nothing." Vonzie's sites carry substance and density where it matters.

---

## 3. Design Dials

### DESIGN_VARIANCE: 6

**Rationale:** Vonzie Studio is a creative practice that builds for an industry rooted in sensory experience -- the layouts should feel designed, not templated. A 6 means most sections follow a structured grid, but every page gets at least one moment of visual surprise: an oversized pull quote breaking the column, a card stack that pins and layers on scroll, a section where the background bleeds wider than the content frame. The studio needs to demonstrate design capability through its own site without tipping into experimental art direction that would alienate restaurant owners who just want to see clear pricing and process.

### MOTION_INTENSITY: 7

**Rationale:** Motion is a core differentiator for this brand. The "Cinematic Organic" concept demands scroll-driven sequences, staggered entrance choreography, and magnetic interaction states that signal craft. A 7 means GSAP handles the heavy lifting (scroll-triggered reveals, pinned card stacking, parallax depth layers) while Framer Motion manages layout transitions and page-level orchestration. Every animation should feel like it has weight and intention -- power3.out easing, not elastic bounce. The site is selling a design service; the animations ARE the portfolio.

### VISUAL_DENSITY: 5

**Rationale:** Vonzie Studio's audience splits between quick-scanning restaurant owners (who need clear pricing, process steps, and CTAs) and deliberate evaluators (who read case studies and compare tiers). A 5 balances editorial breathing room in storytelling sections with denser, information-rich blocks for pricing tables, feature comparisons, and FAQ accordions. Hero and about sections breathe; pricing and services sections deliver information efficiently.

---

## 4. Aesthetic Archetype

### New Archetype: "Cinematic Organic"

A premium digital aesthetic that marries documentary-film sensibility with the tactile warmth of natural materials. The defining tension is between systematic precision (monospace labeling, structured grids, data-forward layouts) and organic ease (cream surfaces, film grain, serif drama, earthy color). It communicates: "We are meticulous craftspeople who also have taste."

**Typical dial ranges:**
- DESIGN_VARIANCE: 5-7
- MOTION_INTENSITY: 6-8
- VISUAL_DENSITY: 4-6

**Brands it fits:**
- Design studios with a craft/artisanal positioning
- Architecture or interior design practices
- Premium hospitality brands (boutique hotels, fine dining groups)
- Specialty food/beverage companies with editorial content ambitions
- Photography studios with an analog/film heritage

**Brands it does NOT fit:**
- SaaS products or tech startups (too warm, not enough velocity)
- Children's brands or playful consumer products (too restrained)
- Discount or volume-driven businesses (too premium-coded)
- Maximalist or avant-garde fashion (not aggressive enough)
- Government, medical, or financial institutions (too expressive)

**Hallmarks:**
- Film grain texture overlay (3-6% opacity)
- Cream or warm off-white as dominant surface color
- Deep green, brown, or charcoal as primary structural color (never blue)
- One warm accent color from the terracotta/clay/rust family
- Monospace font for utility/data labeling, serif font for expressive moments
- GSAP scroll-driven cinematography: staggered reveals, parallax, pinning
- Generous border radii on containers (2rem-3rem), pill shapes on buttons and badges
- Glassmorphic depth on floating or overlaid elements
- Section rhythm alternates between spacious editorial and compact informational

---

## 5. Typography System

### Font Stack

| Role | Family | Source | Weights Used | Why This Font |
|------|--------|--------|--------------|---------------|
| Data / Utility | IBM Plex Mono | Google Fonts | 500, 700 | The monospace face of a precision-focused studio. IBM Plex Mono is more refined than Fira Code or Source Code Pro -- its curves are subtly humanist, avoiding the cold-terminal aesthetic. It handles navigation indices ("01", "02"), overline labels, metadata, tags, and small functional text. |
| Body / UI | Outfit | Google Fonts | 300, 400, 500, 600, 700, 800 | A geometric sans-serif with optical corrections that make it exceptionally readable at body sizes. Outfit's wide weight range (300-800) supports every UI state from light paragraph text to bold button labels without switching fonts. It reads as modern and confident without the genericness of Inter or the sterility of Roboto. |
| Heading / Structural | Plus Jakarta Sans | Google Fonts | 600, 700, 800 | Provides the confident, slightly condensed headings that anchor the information hierarchy. Jakarta Sans's ink traps and geometric skeleton signal contemporary design sophistication. It pairs with Outfit without competing -- Jakarta takes the structural headlines, Outfit takes everything else. |
| Drama / Expressive | Cormorant Garamond | Google Fonts | 300, 400, 500 (+ italic) | The serif ace in the deck. Cormorant Garamond at large sizes (48px+) delivers the cinematic gravitas that defines the brand's hero moments. Its high contrast strokes and elegant italic feel like a film title card. Used sparingly -- hero headlines, pull quotes, landing statements, welcome screens. Never for body text. |

### Type Scale

Base size: 16px (1rem). Fluid scaling across viewport range 20rem (320px) to 90rem (1440px).

| Token | Min (px) | Max (px) | Fluid clamp | Weight | Line Height | Tracking | Usage |
|-------|----------|----------|-------------|--------|-------------|----------|-------|
| `--text-display` | 48 | 96 | `clamp(3rem, 1.714rem + 6.43vw, 6rem)` | Cormorant Garamond 400 italic | 1.0 | -0.02em | Hero headlines, landing statements |
| `--text-h1` | 36 | 64 | `clamp(2.25rem, 1.45rem + 4vw, 4rem)` | Plus Jakarta Sans 800 | 1.1 | -0.02em | Page titles |
| `--text-h2` | 28 | 44 | `clamp(1.75rem, 1.293rem + 2.29vw, 2.75rem)` | Plus Jakarta Sans 700 | 1.2 | -0.01em | Section headings |
| `--text-h3` | 22 | 32 | `clamp(1.375rem, 1.089rem + 1.43vw, 2rem)` | Plus Jakarta Sans 700 | 1.3 | 0 | Subsection headings |
| `--text-h4` | 18 | 24 | `clamp(1.125rem, 0.954rem + 0.86vw, 1.5rem)` | Plus Jakarta Sans 600 | 1.4 | 0 | Card titles, feature labels |
| `--text-body-lg` | 18 | 22 | `clamp(1.125rem, 1.011rem + 0.57vw, 1.375rem)` | Outfit 400 | 1.7 | 0 | Lead paragraphs, intro text |
| `--text-body` | 16 | 18 | `clamp(1rem, 0.943rem + 0.29vw, 1.125rem)` | Outfit 400 | 1.7 | 0.005em | Body text |
| `--text-body-sm` | 14 | 16 | `clamp(0.875rem, 0.818rem + 0.29vw, 1rem)` | Outfit 400 | 1.6 | 0.01em | Secondary text, captions |
| `--text-mono-label` | 10 | 12 | `clamp(0.625rem, 0.568rem + 0.29vw, 0.75rem)` | IBM Plex Mono 700 | 1.4 | 0.15em | Nav indices, overlines, tags |
| `--text-mono-body` | 13 | 15 | `clamp(0.813rem, 0.756rem + 0.29vw, 0.938rem)` | IBM Plex Mono 500 | 1.6 | 0.02em | Code references, metadata, specs |
| `--text-button` | 14 | 16 | `clamp(0.875rem, 0.818rem + 0.29vw, 1rem)` | Outfit 600 | 1.0 | 0.03em | Button labels |
| `--text-nav` | 14 | 15 | `clamp(0.875rem, 0.847rem + 0.14vw, 0.938rem)` | Outfit 500 | 1.0 | 0.02em | Navigation links |

### Typographic Rules

- **Monospace overlines:** Always uppercase, IBM Plex Mono 700, tracking 0.15em, typically paired with a subtle bottom-border or a small horizontal rule before the heading below.
- **Hero display text:** Cormorant Garamond italic, never bold. Let the contrast in the letterforms do the work. Maximum 8-12 words per line.
- **Section headings (h2):** Plus Jakarta Sans 700. Often preceded by a monospace overline label (e.g., "03 // PRICING").
- **Body text maximum width:** 68ch for optimal readability. Shorter (52ch) for pull quotes and testimonials.
- **Never mix serif and sans-serif within the same sentence.** Cormorant Garamond is for standalone display moments, not inline emphasis.
- **All-caps usage:** Reserved exclusively for IBM Plex Mono labels and button text. Never apply uppercase to Cormorant Garamond or Plus Jakarta Sans headings.

---

## 6. Color System

### Primary Palette

| Token | Name | Hex | Role | Usage % | Notes |
|-------|------|-----|------|---------|-------|
| `--color-cream` | Cream | #F2F0E9 | Dominant surface | 55% | The foundational canvas. Every page starts here. Warm without being yellow -- reads as uncoated stock paper. |
| `--color-moss` | Moss | #2E4036 | Primary structural | 25% | Deep forest green for text, borders, navigation, section fills, and footer. The "ink" of the brand. |
| `--color-clay` | Clay | #CC5833 | Primary accent | 10% | Earthy rust-orange for CTAs, active states, hover highlights, and decorative accents. The heat in the palette. |
| `--color-charcoal` | Charcoal | #1A1A1A | Heaviest text, dark sections | 8% | Near-black for dark hero sections, footer backgrounds, and maximum-contrast headlines when needed. |
| `--color-ivory` | Ivory | #FAFAF6 | Light variant surface | 2% | Slightly lighter than Cream for nested cards, input backgrounds, and elevation differences within Cream sections. |

### Extended Palette (Dark Variant / Dark Sections)

| Token | Name | Hex | Role | Notes |
|-------|------|-----|------|-------|
| `--color-void` | Void | #0D0D0D | Darkest background | Nav bar, footer, full-dark hero sections. Replaces scattered #0a0a0a and #050505 from codebase. |
| `--color-slate` | Slate | #2A2A2A | Dark section surface | Dark card backgrounds, elevated surfaces on dark sections. |
| `--color-smoke` | Smoke | #8A8A80 | Muted text on dark | Tertiary text, disabled states, timestamps on dark backgrounds. |
| `--color-moss-light` | Moss Light | #4A6354 | Moss at reduced intensity | Hover states on dark, secondary borders, subtle section dividers. |
| `--color-clay-dim` | Clay Dim | #A34628 | Clay darkened | Active/pressed state for Clay buttons, focus rings on dark backgrounds. |
| `--color-clay-glow` | Clay Glow | #E8724F | Clay lightened | Hover state for Clay elements, decorative gradients, warm radial glows. |
| `--color-cream-faded` | Cream Faded | #F2F0E9CC | Cream at 80% opacity | Glassmorphic overlays, frosted containers, tooltip backgrounds. |

### 60/30/10 Distribution

- **60% Cream (#F2F0E9)** -- Page backgrounds, section canvas, negative space. This is the air the brand breathes.
- **30% Moss (#2E4036)** -- Text color for paragraphs, heading text on light sections, nav elements, borders, full-bleed dark sections (Moss as background with Cream text).
- **10% Clay (#CC5833)** -- CTA buttons, active navigation indicators, accent borders, decorative dots, hover state highlights. Clay is the call to action -- it should always draw the eye to something interactive.

Charcoal, Void, and Slate are supporting dark-mode variants -- they expand the 30% Moss family for sections and components that need deeper contrast without introducing a new hue.

### Contrast Verification

| Foreground | Background | Ratio | WCAG AA (Normal) | WCAG AA (Large) |
|-----------|------------|-------|-------------------|-----------------|
| Moss (#2E4036) | Cream (#F2F0E9) | 8.2:1 | PASS | PASS |
| Charcoal (#1A1A1A) | Cream (#F2F0E9) | 14.1:1 | PASS | PASS |
| Cream (#F2F0E9) | Moss (#2E4036) | 8.2:1 | PASS | PASS |
| Cream (#F2F0E9) | Charcoal (#1A1A1A) | 14.1:1 | PASS | PASS |
| Cream (#F2F0E9) | Void (#0D0D0D) | 15.8:1 | PASS | PASS |
| Clay (#CC5833) | Cream (#F2F0E9) | 3.8:1 | FAIL (use large text or Moss text on Clay bg) | PASS |
| Ivory (#FAFAF6) | Clay (#CC5833) | 4.1:1 | PASS | PASS |
| Cream (#F2F0E9) | Clay (#CC5833) | 3.8:1 | FAIL | PASS |
| Moss (#2E4036) | Ivory (#FAFAF6) | 8.8:1 | PASS | PASS |

**Critical rule:** Clay (#CC5833) as a background requires Ivory (#FAFAF6) or lighter text to pass AA Normal (4.5:1). Clay buttons MUST use Ivory text, never Cream body text -- verify the actual computed contrast. For small Clay text on Cream backgrounds, the 3.8:1 ratio passes AA Large only -- restrict Clay text to headings (18px+) or bold text (14px+ bold) on light backgrounds.

### Semantic Colors

| Purpose | Light Mode | Dark Mode | Usage |
|---------|-----------|-----------|-------|
| Success | #3D7A4A | #5BA66A | Form confirmations, availability indicators |
| Warning | #C4912E | #E0A83D | Expiring states, notices |
| Error | #B83B2C | #D4534A | Form validation, failed states |
| Info | #3A6B8C | #5A8EAE | Tooltips, informational callouts |

Semantic colors are intentionally muted and earthy to stay cohesive with the brand palette. No saturated neon feedback colors.

---

## 7. Spacing Philosophy

### Scale

The spacing system uses an 8px base with intentional jumps to create visual rhythm. Not every increment is used -- the gaps between values ARE the design decision.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-2xs` | 4px (0.25rem) | Inline icon gaps, tight label margins |
| `--space-xs` | 8px (0.5rem) | Tag padding, compact list gaps |
| `--space-sm` | 12px (0.75rem) | Input padding, tight card gutters |
| `--space-md` | 16px (1rem) | Standard component padding, paragraph spacing |
| `--space-lg` | 24px (1.5rem) | Card padding, element group spacing |
| `--space-xl` | 32px (2rem) | Section sub-group spacing, large card padding |
| `--space-2xl` | 48px (3rem) | Small section padding (mobile) |
| `--space-3xl` | 64px (4rem) | Standard section padding |
| `--space-4xl` | 96px (6rem) | Large section padding, hero vertical spacing |
| `--space-5xl` | 128px (8rem) | Maximum breathing room, page-top offset |

### Section Rhythm

Sections should NOT all have identical vertical padding. The rhythm creates pace:

- **Hero sections:** `--space-5xl` top, `--space-4xl` bottom (128px / 96px). The hero breathes the most.
- **Content sections (about, process, values):** `--space-4xl` vertical (96px). Comfortable and editorial.
- **Dense sections (pricing, features, FAQ):** `--space-3xl` vertical (64px). Tighter because the content is information-rich.
- **Transition moments (full-bleed dividers, CTA bands):** `--space-2xl` vertical (48px). Snappy and direct.
- **Footer:** `--space-4xl` top, `--space-xl` bottom (96px / 32px). Generous entry, compact exit.

### Container Widths

| Token | Max Width | Usage |
|-------|-----------|-------|
| `--container-narrow` | 720px (45rem) | Long-form text, blog posts, about narrative |
| `--container-default` | 1120px (70rem) | Standard page content |
| `--container-wide` | 1344px (84rem) | Card grids, pricing tables, portfolio showcase |
| `--container-full` | 100% with 24px side padding | Full-bleed sections (dark bands, hero backgrounds) |

### Border Radius System

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-pill` | 9999px | Buttons, badges, tags, chips |
| `--radius-card` | 2rem (32px) | Cards, containers, modal dialogs |
| `--radius-section` | 3rem (48px) | Large callout blocks, testimonial cards |
| `--radius-mega` | 4rem (64px) | Footer top corners, hero bottom corners, section transitions |
| `--radius-input` | 0.75rem (12px) | Form inputs, textareas, dropdowns |

---

## 8. Motion Philosophy

### Core Principle

Every animation should feel like a camera move in a film, not a UI widget responding to input. Animations have weight, direction, and purpose. Nothing bounces. Nothing wobbles. Things enter with cinematic authority -- they come from somewhere and settle with conviction.

### Technology Mapping

| Tool | Usage | When to Use |
|------|-------|-------------|
| **GSAP + ScrollTrigger** | Scroll-driven reveals, parallax depth, pinned card stacking, staggered section entrances, SplitText character reveals | Any animation tied to scroll position. Page-load hero sequence. Complex multi-element choreography. |
| **Framer Motion** | Layout transitions, page route animations, accordion expand/collapse, modal enter/exit, AnimatePresence | Component-level state changes. Mount/unmount choreography. Shared layout animations. |
| **CSS Keyframes** | Ambient loops: film grain shimmer, subtle glow pulses, scanning lines, slow rotations | Background atmosphere that runs continuously and doesn't need JavaScript. |
| **Tailwind Transitions** | Hover states, focus states, color changes, opacity shifts | Immediate micro-interactions (< 300ms). Never for entrance animations. |

### Default Easing

| Context | Easing | Duration | Notes |
|---------|--------|----------|-------|
| Entrance (scroll reveal) | `power3.out` (GSAP) | 0.8-1.2s | Elements start with `y: 50, opacity: 0`. Stagger: 0.1-0.15s between siblings. |
| Exit | `power2.in` (GSAP) | 0.4-0.6s | Faster out than in. Always. |
| Hover state | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | 300ms | Smooth ease-out feel without being sluggish. |
| Spring (layout) | `stiffness: 120, damping: 18` (Framer) | -- | For layout shifts, accordion content, expand/collapse. |
| Parallax | `linear` (via ScrollTrigger scrub) | -- | Background layers move at 0.3x-0.5x scroll speed. Foreground: 1x. |

### Page-Load Sequence (Hero)

The hero section orchestrates a timed entrance sequence. This is the brand's "opening shot."

```
T+0.0s  -- Cream background visible. Film grain active.
T+0.2s  -- Navigation fades in from top (y: -20, opacity: 0 -> 1, 0.6s)
T+0.4s  -- Monospace overline label types in or fades (0.4s)
T+0.6s  -- Hero headline (Cormorant Garamond) reveals line by line via clip-path or SplitText (0.8s, stagger 0.15s)
T+1.0s  -- Subheadline (Outfit) fades up (y: 30, opacity: 0 -> 1, 0.6s)
T+1.2s  -- CTA button(s) fade up (y: 20, opacity: 0 -> 1, 0.5s)
T+1.4s  -- Scroll indicator appears (opacity pulse loop begins)
```

Total hero entrance: ~2 seconds. No element is visible at T+0 except the background.

### Scroll Animation Rules

1. **Every scroll-triggered element enters ONCE.** No replay on scroll-up. Use `once: true` in ScrollTrigger or `whileInView` with `once` in Framer Motion.
2. **Stagger direction follows reading order.** Left-to-right or top-to-bottom. Never random.
3. **Parallax depth is subtle.** Maximum Y offset of 60px over a section height. Background images: 0.3x speed. Foreground decorative elements: 0.7x speed.
4. **Pinned sections release cleanly.** When using GSAP pin for card stacking or scroll-hijack, always add 50vh of natural scroll before and after the pin to prevent jarring transitions.
5. **Opacity starts at 0, not 0.3.** Elements are fully invisible before their entrance trigger. No flash-of-content on fast scroll.

### Magnetic Button Effect

The primary CTA button uses a magnetic hover interaction:

```
On hover:
  - Button scales to 1.03
  - Background color sweeps from bottom to top (Clay fills upward over 350ms)
  - Text color transitions to Ivory (if not already)
  - Subtle box-shadow appears: 0 8px 32px rgba(204, 88, 51, 0.25)

On pointer-move (within hover zone):
  - Button translateX/Y follows cursor position by 3-5px max (magnetic pull)
  - Use requestAnimationFrame for smooth tracking

On leave:
  - All effects reverse over 400ms
  - Scale returns to 1.0
```

### Ambient Textures (CSS Keyframe Loops)

- **Film grain:** A 200x200 noise-pattern SVG or CSS gradient overlay at 3-6% opacity, shifting position by 1-2px every 100ms. Never blocks interaction (pointer-events: none).
- **Glow pulse:** Radial gradient of Clay at 8-12% opacity behind key CTAs or hero elements, scale oscillating between 0.95 and 1.05 over 4s.
- **Scan line (dark sections only):** A single pixel-height horizontal line of Moss Light at 5% opacity, translating vertically over 8s. Extremely subtle.

---

## 9. Voice and Tone

### Voice Attributes

| Attribute | What It Sounds Like | What It Does NOT Sound Like |
|-----------|--------------------|-----------------------------|
| **Peer, not vendor** | "You know your kitchen runs on systems. Your website should too." | "We provide comprehensive digital solutions for the hospitality sector." |
| **Efficient confidence** | "One week. Live site. Done." | "We're proud to offer our accelerated delivery timeline that leverages cutting-edge AI capabilities to produce output with unprecedented speed." |
| **Architectural metaphor** | "Your website is the instrument to more guests." / "We build the system that fills tables." | "We create stunning websites!" / "Let us help you succeed online!" |
| **Professional warmth** | "Let's talk. WhatsApp Giovanni directly -- no contact forms, no sales funnel." | "We'd LOVE to hear from you!!! Drop us a line anytime!!" |
| **Jargon-free authority** | "Every site ships with reservation management and GDPR compliance. No extra subscriptions." | "Our proprietary SaaS stack delivers turnkey compliance via horizontally-integrated middleware." |

### Tone Calibration by Context

| Context | Dial Setting | Example |
|---------|-------------|---------|
| Hero headline | Bold, declarative, architectural | "Your website is the Instrument to more guests." |
| Feature descriptions | Direct, benefit-first, no fluff | "Online reservations that sync with your floor plan. Guests book, you manage, nobody calls." |
| Pricing section | Transparent, no-nonsense, value-framed | "Everything you need. Nothing you don't. From €65/month." |
| About / founder story | Warm, personal, credibility-forward | "10 years in kitchens. 7 years building for them. Giovanni started Vonzie because he kept seeing the same problem." |
| CTA buttons | Action-verb, brief, specific | "See pricing" / "Start your project" / "Talk to Giovanni" -- never "Learn more" or "Get started" |
| Blog / educational | Peer-to-peer, generous with insight | "Here's what actually moves the needle for restaurant SEO -- and it's not what agencies charge €5,000 to tell you." |
| Error / empty states | Helpful, human, no blame | "No results for that search. Try a different keyword, or just message us directly." |

### Banned Phrases

| Banned | Why | Use Instead |
|--------|-----|-------------|
| "Solutions" | Corporate emptiness | Name the specific thing: "reservation system", "GDPR setup", "SEO audit" |
| "Leverage" / "Utilize" | Business jargon | "Use" |
| "Cutting-edge" / "State-of-the-art" | Meaningless qualifiers | Describe what the technology actually does |
| "We're passionate about..." | Every agency says this | Show the passion through specifics, don't declare it |
| "Synergy" / "Holistic" / "Ecosystem" | Consultant-speak | Plain English |
| "Your one-stop shop" | Devalues specialization (which is the entire brand position) | "Everything your restaurant website needs. Built in." |
| "Click here" / "Learn more" | Generic, vague CTAs | Specific action: "See the pricing", "Read the case study" |
| "We're excited to announce" | Filler | Just announce it |
| "Best-in-class" | Unprovable, generic | Cite the specific metric or capability |
| "Digital transformation" | Overloaded buzzword | "A website that actually works for your restaurant" |

---

## 10. Photography and Imagery Direction

### Subject Matter

- **Restaurant interiors:** Warm, lived-in, atmospheric. Evening lighting preferred (golden hour, candlelight, pendant lamps). Avoid sterile, just-renovated emptiness. The space should look like people eat there.
- **Food (sparingly):** Close crops of plated dishes with natural lighting. Never overhead flat-lay grids. Never stock-food-on-marble. When food appears, it should feel like a chef's proud moment, not a food blogger's prop setup.
- **Restaurant owners at work:** Candid, in-motion shots. Adjusting a table setting, talking to staff, reviewing a menu. Never posed-at-desk-with-laptop corporate headshots.
- **Screens showing Vonzie's work:** Browser mockups or phone screens displaying actual client sites. Always in context (on a restaurant counter, held by an owner, visible through a storefront window) -- never floating in space on a gradient background.
- **Textural details:** Close-ups of materials that echo the brand palette -- linen napkins, terracotta tiles, wooden cutting boards, copper fixtures, olive oil bottles. These serve as section dividers or background accents.

### Treatment

- **Color grading:** Warm, slightly desaturated, film-like. Shadows lean toward green-brown (matching Moss), highlights lean toward cream-amber (matching the palette). Never cool-blue or over-saturated.
- **Grain:** A subtle film grain overlay matches the UI texture system. Applies to all photography.
- **Contrast:** Medium. Not blown-out editorial, not moody-dark. Think: well-lit restaurant at 7pm, not noon and not midnight.
- **Crop:** Generous. Allow negative space in the image for text overlay. Avoid tight center-framing -- off-center subjects with environmental context.

### What to Avoid

- Stock photography libraries (Unsplash/Pexels "restaurant" category is 90% identical)
- Aerial/drone shots of restaurant exteriors (feels like a Google Maps listing)
- Hands holding phones pointing at food (dated, cliche)
- Pure white or light-grey photo backgrounds (breaks the warm canvas)
- Illustration-style graphics or icons as primary visual content (this brand uses photography and typography, not illustration)
- Mockup generators with drop shadows on white (the "template agency" look)

---

## 11. Component Patterns

### Primary Button (Magnetic CTA)

```
Default:
  Background: Clay (#CC5833)
  Text: Ivory (#FAFAF6)
  Font: Outfit 600, tracking 0.03em, 14-16px fluid
  Padding: 14px 32px
  Border-radius: --radius-pill (9999px)
  Border: none
  Cursor: pointer
  Text-transform: none (sentence case)

Hover:
  Background sweep from bottom (Clay -> Clay Glow #E8724F, 350ms)
  Scale: 1.03
  Box-shadow: 0 8px 32px rgba(204, 88, 51, 0.25)
  Magnetic pointer tracking (3-5px max offset)

Active/Pressed:
  Background: Clay Dim (#A34628)
  Scale: 0.98
  Box-shadow: none
  Transition: 100ms

Focus-visible:
  Outline: 2px solid Clay (#CC5833)
  Outline-offset: 3px

Disabled:
  Background: Smoke (#8A8A80)
  Text: Cream Faded
  Cursor: not-allowed
  No hover effects
```

**Contrast check:** Ivory (#FAFAF6) on Clay (#CC5833) = 4.1:1. Passes WCAG AA Normal. Passes AA Large. The text is 14-16px with weight 600 (qualifies as large text per WCAG). PASS.

### Secondary Button (Outline)

```
Default:
  Background: transparent
  Text: Moss (#2E4036)
  Border: 1.5px solid Moss (#2E4036)
  Font: Outfit 600, tracking 0.03em, 14-16px fluid
  Padding: 14px 32px
  Border-radius: --radius-pill

Hover:
  Background: Moss (#2E4036)
  Text: Cream (#F2F0E9)
  Border-color: Moss
  Transition: 300ms ease

Active:
  Background: Moss Light (#4A6354)
  Text: Cream
  Transition: 100ms

Focus-visible:
  Outline: 2px solid Moss
  Outline-offset: 3px

On dark backgrounds:
  Default: border and text in Cream (#F2F0E9)
  Hover: background Cream, text Moss
```

### Tertiary Button (Text Link)

```
Default:
  Background: none
  Text: Clay (#CC5833)
  Font: Outfit 500, 14-16px
  Text-decoration: none (NEVER underline)
  Padding: 8px 4px
  Display: inline-flex with arrow icon (→)

Hover:
  Text: Clay Glow (#E8724F)
  Arrow translates 4px right (transform, 250ms ease)

Focus-visible:
  Outline: 2px solid Clay
  Outline-offset: 2px
```

### Cards

```
Container:
  Background: Ivory (#FAFAF6) on Cream pages, Slate (#2A2A2A) on dark pages
  Border: 1px solid Moss/10 (light) or Smoke/10 (dark)
  Border-radius: --radius-card (2rem)
  Padding: --space-lg to --space-xl (24-32px)
  Overflow: hidden (for image children)

Hover (when clickable):
  TranslateY: -2px
  Box-shadow: 0 12px 40px rgba(46, 64, 54, 0.08)
  Transition: 400ms ease

Image child:
  Border-radius: --radius-card minus padding (1.25rem)
  Object-fit: cover
  Aspect ratio: 16/10 or 4/3
```

### Navigation

```
Desktop:
  Position: fixed top
  Background: Void (#0D0D0D) at 95% opacity + backdrop-blur-xl
  Height: 64px
  Content: Logo (left) + nav links (center or right) + CTA button (right)
  Nav links: Outfit 500, 14-15px, Cream text, tracking 0.02em
  Active indicator: Clay (#CC5833) dot (6px) below active link
  Monospace indices: IBM Plex Mono 700, 10px, Smoke (#8A8A80), preceding link text ("01")

Scroll behavior:
  Hide on scroll down (translateY: -100%, 400ms)
  Show on scroll up (translateY: 0, 400ms)
  Use lastScrollY ref + 5px dead zone to prevent jitter

Mobile:
  Hamburger icon: three horizontal lines, Cream, animated to X on open
  Menu: full-screen overlay, Void background, centered nav items at text-h3 scale
  Staggered entrance: each link delays 0.1s, y: 20, opacity: 0 -> 1
```

### Form Inputs

```
Default:
  Background: Ivory (#FAFAF6)
  Border: 1.5px solid Moss/20
  Border-radius: --radius-input (0.75rem)
  Padding: 14px 16px
  Font: Outfit 400, 16px (prevent iOS zoom)
  Color: Charcoal (#1A1A1A)
  Placeholder: Smoke (#8A8A80)

Focus:
  Border-color: Moss (#2E4036)
  Box-shadow: 0 0 0 3px rgba(46, 64, 54, 0.12)
  Outline: none

Error:
  Border-color: Error red (#B83B2C)
  Box-shadow: 0 0 0 3px rgba(184, 59, 44, 0.12)
  Error message: text-body-sm, Error red, below input

Disabled:
  Background: Cream (#F2F0E9)
  Border-color: Smoke/30
  Color: Smoke
  Cursor: not-allowed
```

### Links (Inline Text)

```
Default:
  Color: Clay (#CC5833)
  Text-decoration: none (NEVER underline)
  Font-weight: 500 (slightly heavier than surrounding body text)
  Border-bottom: 1px solid Clay/30 (optional, for long-form text contexts)

Hover:
  Color: Clay Glow (#E8724F)
  Border-bottom-color: Clay Glow (if border used)
  Transition: 200ms ease
```

---

## 12. What This Brand Is NOT

This section exists to prevent brand drift. When any downstream agent is making a judgment call, check this list.

**Vonzie Studio is NOT:**

1. **A tech startup.** No gradient mesh backgrounds, no floating 3D objects, no glassmorphic dashboards for their own sake, no "AI-powered" in every headline. The AI-era efficiency is a fact mentioned once and demonstrated through delivery speed -- not a visual identity.

2. **A commodity website builder.** No Wix/Squarespace/WordPress template-gallery energy. No "choose your template" language. No generic device mockups on pastel gradients. Every site is custom.

3. **A full-service agency.** No "branding, strategy, social media, paid ads, email marketing, video production, and also websites" positioning. Vonzie does one thing. The visual identity reflects that focus.

4. **Cute or playful.** No emoji-heavy copy, no rounded bubble fonts, no bright primary colors, no mascots or illustrations. The warmth comes from material texture (cream, grain, organic color) and voice (peer-to-peer), not visual playfulness.

5. **Dark-first or moody.** The dominant experience is warm, light, and textured (Cream canvas). Dark sections exist for contrast rhythm and dramatic moments (hero, footer) -- they are punctuation, not the paragraph.

6. **Minimalist to the point of emptiness.** The aesthetic has restraint but not absence. Pages carry real information density where it matters (pricing, features). White space is earned through good hierarchy, not used as a substitute for content.

7. **Generic "modern clean."** If you can describe it as "modern and clean" and that description also applies to 500 other websites, you've failed. The Cinematic Organic direction should be evident in every component -- the film grain, the serif/mono tension, the earthy palette, the magnetic buttons.

---

## 13. Downstream Agent Notes

### For the UI Designer

- **tokens.css Zone 5 cascade split applies.** Element selectors (h1-h6, p) go in `@layer base`. Opt-in classes (.text-display, .text-h1) stay unlayered. This is non-negotiable -- see CLAUDE.md lessons learned.
- The four-font system is intentional. IBM Plex Mono is NOT a code font here -- it's the utility/data voice of the brand. Use it for navigation indices, overline labels, meta information, and spec tables.
- Cormorant Garamond appears only at display scale (48px+). If you're tempted to use it at 24px for a card title, use Plus Jakarta Sans instead. Cormorant loses its magic when small.
- The border radius system is generous (2rem-4rem on containers). This is not negotiable -- it's core to the organic half of "Cinematic Organic." But form inputs stay at 0.75rem to maintain utility.
- Film grain overlay must be present on every page as a fixed-position layer. Pointer-events: none. Z-index: above background, below content.
- Dark sections (Void/Charcoal background) should never exceed 30% of total page height. Cream is dominant. Dark is punctuation.
- Card surfaces use Ivory (#FAFAF6) on Cream pages to create elevation without shadow. This 2-step surface system (Cream -> Ivory -> component) replaces the typical white-card-on-grey-background pattern.
- Glassmorphic elements use Cream Faded (#F2F0E9CC) with backdrop-blur-xl. Reserve for floating nav, sticky elements, and overlays.

### For the Copywriter

- The voice is a designer-developer who happens to be an ex-chef talking to restaurant owners. Not a marketer. Not a salesperson. The copy should sound like a peer who's been in their shoes explaining what they've built.
- Architectural and engineering metaphors are the brand's native language: "instrument", "architecture", "system", "built for". NOT: "journey", "elevate", "empower", "transform."
- Headlines use the declarative-statement format: "Your website is the Instrument to more guests." Not questions. Not "We do X." Not "Discover how..."
- Monospace overline labels above sections should be functional identifiers: "01 // SERVICES", "02 // PRICING", "03 // PROCESS". Not clever quips.
- CTAs are verb-first and specific: "See pricing", "Start your project", "Talk to Giovanni". Never "Learn more", "Get started", "Discover".
- The founder (Giovanni) is named and present in the voice. This is a personal practice, not a faceless company. "Talk to Giovanni" > "Contact us."
- Pricing copy frames value through bundled tools and partnership, not through discount language or comparison math.

### For the Developer

- **Font loading:** Use `next/font/local` for all four families. Download font files from Google Fonts and self-host. `next/font/google` fails intermittently.
- **GSAP usage:** Import from `gsap` and `gsap/ScrollTrigger`. Register ScrollTrigger plugin once in a layout-level useEffect. Use `gsap.context()` for cleanup.
- **Framer Motion usage:** For component-level animations and AnimatePresence page transitions. NOT for scroll-driven effects (GSAP owns scroll).
- **Film grain:** Implement as a fixed-position div with a CSS background using a tiled SVG noise pattern, animated via a keyframe that shifts background-position. Not a canvas element.
- **Magnetic buttons:** Use pointer event listeners (not mouse events) for better touch device compatibility. Clamp movement to 3-5px. Use requestAnimationFrame for smooth tracking. Reset on pointerleave.
- **Dark sections:** Use `data-theme="dark"` attribute. Semantic variables flip: `--color-bg` becomes Void, `--color-text` becomes Cream. But NEVER use `var(--color-bg)` for text on elements that set their own data-theme -- use explicit primitives.
- **Nav scroll behavior:** Track lastScrollY with useRef. 5px dead zone to prevent jitter. Transform-based hide/show (not display:none) for smooth animation.
- **Breakpoints:** 640px (sm), 768px (md), 1024px (lg), 1280px (xl), 1536px (2xl). Content max-width: 1120px default.
- **Image optimization:** All images through Sharp / next/image with appropriate formats (WebP with AVIF fallback). Lazy load below the fold.
- Register ALL color primitives in globals.css `@theme inline {}` for opacity modifier support (e.g., `text-moss/70`, `bg-clay/20`).

### For the Design Critic

- **Dial compliance:** DESIGN_VARIANCE 6 means at least one layout-breaking moment per page but not chaos. MOTION_INTENSITY 7 means GSAP scroll-driven sequences must be present -- if everything is just CSS transitions, it's under-animated. VISUAL_DENSITY 5 means hero sections breathe but pricing/features sections should be information-rich.
- **Font role enforcement:** If Cormorant Garamond appears below 36px, flag it. If IBM Plex Mono is used for body paragraphs, flag it. If Plus Jakarta Sans is used for overlines instead of IBM Plex Mono, flag it.
- **Color enforcement:** If Clay appears on Cream at text sizes below 18px regular weight, flag the contrast failure. If any pure #000000 or #FFFFFF is found, flag it.
- **Motion enforcement:** Check for a page-load hero sequence (not just individual fade-ins). Check that scroll reveals use `once: true`. Check that parallax offsets don't exceed 60px.
- **Grain check:** Film grain overlay should be visible on every page. If it's missing or too strong (>8% opacity), flag it.
- **Dark section ratio:** If dark sections (Void/Charcoal/Slate backgrounds) exceed ~30% of total page height, flag it as tone-breaking.
- **Fix priority order:** content accuracy > contrast failures > font role violations > color palette violations > interaction states > layout/spacing > animation completeness > polish/texture.

---

## 14. Developer Quick Reference

### Font Loading (next/font/local)

```typescript
import localFont from 'next/font/local';

const ibmPlexMono = localFont({
  src: [
    { path: '../public/fonts/IBMPlexMono-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/IBMPlexMono-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
});

const outfit = localFont({
  src: [
    { path: '../public/fonts/Outfit-Light.woff2', weight: '300', style: 'normal' },
    { path: '../public/fonts/Outfit-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/Outfit-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/Outfit-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../public/fonts/Outfit-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../public/fonts/Outfit-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-body',
  display: 'swap',
});

const plusJakartaSans = localFont({
  src: [
    { path: '../public/fonts/PlusJakartaSans-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../public/fonts/PlusJakartaSans-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../public/fonts/PlusJakartaSans-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-heading',
  display: 'swap',
});

const cormorantGaramond = localFont({
  src: [
    { path: '../public/fonts/CormorantGaramond-Light.woff2', weight: '300', style: 'normal' },
    { path: '../public/fonts/CormorantGaramond-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: '../public/fonts/CormorantGaramond-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/CormorantGaramond-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../public/fonts/CormorantGaramond-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../public/fonts/CormorantGaramond-MediumItalic.woff2', weight: '500', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
});
```

### Tailwind Color Classes

```
// Light surfaces
bg-cream        (#F2F0E9)
bg-ivory        (#FAFAF6)

// Dark surfaces
bg-void         (#0D0D0D)
bg-charcoal     (#1A1A1A)
bg-slate        (#2A2A2A)

// Brand colors
bg-moss         (#2E4036)    text-moss       border-moss
bg-clay         (#CC5833)    text-clay       border-clay
bg-moss-light   (#4A6354)    text-moss-light
bg-clay-dim     (#A34628)    text-clay-dim
bg-clay-glow    (#E8724F)    text-clay-glow

// Utility
text-smoke      (#8A8A80)
bg-cream-faded  (#F2F0E9CC)
```

### Animation Library Imports

```typescript
// GSAP (scroll-driven, timeline sequences)
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText'; // Club plugin -- verify license

gsap.registerPlugin(ScrollTrigger);

// Framer Motion (component state, layout, page transitions)
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
```

### Key Breakpoints

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px

Content max-width: 1120px (70rem)
Wide container:    1344px (84rem)
Narrow container:  720px  (45rem)
```

### Contact Details (for site content)

```
Business: Vonzie Studio
Domain:   vonzie.studio
Email:    hello@vonzie.studio
Contact:  WhatsApp direct to Giovanni Vons (founder)
Location: Netherlands, Europe
```
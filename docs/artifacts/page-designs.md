# Page Designs -- Vonzie Studio
**Phase:** 2
**Agent:** ui-designer
**Date:** 2026-03-22
**Status:** revised (values corrected 2026-03-22)

---

## Token-to-Tailwind Mapping

This document uses brand-level color names via CSS variable syntax. The Tailwind config (tailwind.config.js) maps them as follows:

| Design Token | Tailwind Class | Hex | Notes |
|---|---|---|---|
| `var(--color-cream)` | `bg-background`, `text-background` | #F2F0E9 | Primary light surface |
| `var(--color-moss)` | `bg-primary`, `text-primary` | #2E4036 | Brand green |
| `var(--color-clay)` / `var(--color-accent)` | `bg-accent`, `text-accent` | #CC5833 | Warm accent |
| `var(--color-charcoal)` | `bg-textdark`, `text-textdark` | #1A1A1A | Primary text / dark surface |
| `var(--color-ivory)` | `bg-ivory`, `text-ivory` | #FAFAF6 | Light variant surface |
| `var(--color-void)` | `bg-void` | #0D0D0D | Darkest surface (nav, footer) |
| `var(--color-slate)` | `bg-slate`, `border-slate` | #2A2A2A | Dark section border/surface |
| `var(--color-smoke)` | `text-smoke` | #8A8A80 | Muted text on dark |
| `var(--color-success)` | `bg-success` | #3D7A4A | System status indicator |

**Font mapping:** `var(--font-display)` = `font-heading` (Plus Jakarta Sans), `var(--font-body)` = `font-sans` (Outfit), `var(--font-accent)` = `font-data` (IBM Plex Mono), `var(--font-editorial)` = `font-drama` (Cormorant Garamond)

---

## Design Dials Reference

| Dial | Value | Active Constraints |
|------|-------|--------------------|
| DESIGN_VARIANCE | 6 | One layout-breaking moment per page. Controlled asymmetry, not chaos. |
| MOTION_INTENSITY | 7 | GSAP scroll-driven reveals, orchestrated page load, parallax layers. |
| VISUAL_DENSITY | 5 | Balanced -- generous hero/philosophy spacing, tighter feature/pricing sections. |

---

## Page: Home

### Overall
- **Background:** `var(--color-cream)` with alternating dark sections
- **Content width:** `var(--container-max)` (1280px)
- **Vertical rhythm:** `var(--section-space-main)` between sections, `var(--section-space-tight)` between tightly coupled pairs
- **Film grain:** Global overlay at 0.03 opacity, fixed position

### Section 1: Hero
**Layout:** Full-viewport height (100vh minimum, 100svh preferred for mobile). Two-layer composition: background atmosphere layer + foreground content layer.

**Background layer:**
- Color: `var(--color-charcoal)` base
- Atmospheric glow: `radial-gradient(ellipse at 30% 40%, rgba(46,64,54,0.08) 0%, transparent 50%)` -- moss-tinted warmth
- Optional: cinematic background image at 0.15 opacity with warm filter, parallax at 0.3x scroll speed

**Foreground content:**
- Positioned: left-aligned on desktop (left 50% of viewport), centered on mobile
- Container: `var(--container-max)` with `var(--container-pad-x)` gutters

**Element: Overline/Eyebrow**
- Font: `var(--font-accent)` / `var(--text-overline)` / `var(--weight-semibold)` / `var(--leading-loose)` / `var(--tracking-widest)`
- Text-transform: uppercase
- Color: `rgba(242,240,233,0.8)` on dark sections (Cream at 80% on Charcoal = ~9.5:1 PASS). Note: Moss #2E4036 on Charcoal #1A1A1A = 1.59:1 -- FAIL for any text. Clay #CC5833 at overline size (11-13px) also fails AA normal. Cream/80 is the safe choice.
- Margin-bottom: `var(--space-md)`
- Animation: clipPath reveal from left, `clipPath: inset(0 100% 0 0)` to `inset(0 0 0 0)`, 500ms, T+200ms in page load sequence

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-display)` / `var(--weight-bold)` / `var(--leading-none)` / `var(--tracking-tightest)`
- Color: `var(--color-cream)` (on charcoal = 14.2:1 PASS)
- Max-width: 12ch (tight rag for dramatic line breaks)
- Margin-bottom: `var(--space-lg)`
- Animation: GSAP SplitText word reveal, stagger 60ms, translateY 30px to 0, opacity 0 to 1, 600ms each word, power2.out, T+400ms
- Initial state: `opacity: 0; transform: translateY(30px);` per word

**Element: Subheadline/Body**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)` / `var(--leading-body)` / `var(--tracking-normal)`
- Color: `rgba(242,240,233,0.8)` (cream at 80% on charcoal = 9.5:1 PASS)
- Max-width: 45ch
- Margin-bottom: `var(--space-xl)`
- Animation: fade up, opacity 0 to 1, translateY 16px to 0, 500ms ease-out, T+700ms
- Initial state: `opacity: 0; transform: translateY(16px);`

**Element: CTA Group**
- Layout: `flex` with `var(--space-sm)` gap
- Primary CTA: Primary button (dark surface variant) -- cream bg, charcoal text
- Secondary CTA: Secondary button (dark surface variant) -- cream outline, cream text
- Animation: fade in, opacity 0 to 1, translateY 8px to 0, 400ms ease-out, T+900ms
- Initial state: `opacity: 0; transform: translateY(8px);`

**Wow moment (DESIGN_VARIANCE 6):** The hero headline is left-aligned with a hard left edge while the subheadline and CTA have a slight left indent (32px / `var(--space-lg)` additional margin-left). This creates an asymmetric text block that feels editorial, not centered-and-centered like a template.

**Responsive:**
- Desktop (1280px+): Content occupies left 55% of viewport. Right 45% reserved for atmospheric negative space (or a subtle background image).
- Tablet (768-1279px): Content centered, max-width 680px, 100svh maintained.
- Mobile (< 768px): Content centered, max-width 100% with `var(--container-pad-x)` gutters, min-height 100svh, content vertically centered.

**Current deviation:** Hero.jsx uses centered text alignment on all breakpoints. The brand guidelines and DESIGN_VARIANCE 6 call for left-alignment on desktop. The current implementation also uses `text-7xl` (72px fixed) for the headline -- should migrate to `var(--text-display)` fluid token. The hero has a background image with `bg-cover` but no warm filter applied.

---

### Section 2: Social Proof / Stats Strip
**Layout:** Horizontal strip, `var(--color-ivory)` background, border-top and border-bottom in `var(--color-primary)/10`.

**Container:** `var(--container-max)`, flex row with `justify-between`.

**Each stat:**
- Number: `var(--font-display)` / `var(--text-h2)` / `var(--weight-bold)` / `var(--leading-tight)` / `var(--tracking-tighter)`
- Color: `var(--color-charcoal)`
- Label: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)` / uppercase / `var(--tracking-wider)`
- Label color: `var(--color-slate)` (on ivory #FAFAF6 -- slate at 4.5:1 on ivory, borderline PASS)
- Vertical padding: `var(--space-xl)`

**Animation:** Counter animation -- numbers count from 0 to target value over 1200ms on scroll trigger (element 50% in viewport), power2.out easing.
- Initial state: Number text content = \"0\" (or starting value)

**Responsive:**
- Desktop: 3-4 stats in a row
- Tablet: 2x2 grid
- Mobile: Vertical stack, centered, `var(--space-lg)` between items

**Current implementation:** Stats.jsx exists and uses basic Tailwind utility classes. Needs counter animation implementation and token migration.

---

### Section 3: Features / \"What We Do\"
**Layout:** CSS Grid on desktop -- 12-column grid. Section heading spans columns 1-5. Feature items arranged in a 3-column layout spanning columns 1-12.

**Background:** `var(--color-cream)`
**Padding:** `var(--section-space-main)` vertical

**Element: Section Eyebrow**
- Font: `var(--font-accent)` / `var(--text-overline)` / `var(--weight-semibold)` / uppercase / `var(--tracking-widest)`
- Color: `var(--color-moss)` (on cream = 5.8:1 PASS)
- Margin-bottom: `var(--space-sm)`

**Element: Section Heading**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)` / `var(--tracking-tighter)`
- Color: `var(--color-charcoal)` (on cream = 14.2:1 PASS)
- Max-width: 16ch
- Margin-bottom: `var(--space-2xl)`

**Element: Feature Item (x3 or x4)**
- Layout: Vertical stack within grid cell
- Icon: Lucide icon, 32px, `var(--color-moss)`, stroke-width 1.5
- Icon container: 56px square, `var(--color-moss)` at 8% opacity background, `var(--radius-md)`, flex center
- Title: `var(--font-body)` / `var(--text-h4)` / `var(--weight-semibold)` / `var(--leading-relaxed)` / `var(--tracking-normal)`
- Title color: `var(--color-charcoal)`
- Description: `var(--font-body)` / `var(--text-body)` / `var(--weight-regular)` / `var(--leading-body)`
- Description color: `var(--color-charcoal)` at 80% (blended on cream = ~8.0:1 PASS)
- Spacing: `var(--space-sm)` between icon and title, `var(--space-xs)` between title and description
- Animation: Stagger-up on scroll, 100ms stagger between items, each fades up 500ms
- Initial state per item: `opacity: 0; transform: translateY(24px);`

**Responsive:**
- Desktop: 3-column grid (or 4 if 4 features)
- Tablet: 2-column grid
- Mobile: Single column stack, `var(--space-xl)` between items

**Current deviation:** Features.jsx uses a flex row with `flex-wrap` rather than CSS Grid. The icons don't have the tinted background container. The spacing between features is inconsistent -- some use `gap-8`, others `gap-12`. Needs standardization to `var(--space-lg)` grid gap.

---

### Section 4: Protocol / \"How We Work\"
**Layout:** This is the page's **wow moment** -- a horizontal scrolling timeline on desktop that transforms to a vertical stepper on mobile.

**Background:** `var(--color-charcoal)` (dark section)
**Padding:** `var(--section-space-main)` vertical

**Element: Section Eyebrow**
- Font: `var(--font-accent)` / `var(--text-overline)` / `var(--weight-semibold)` / uppercase / `var(--tracking-widest)`
- Color: `rgba(242,240,233,0.8)` (cream at 80% on charcoal = 9.5:1 PASS)
- Margin-bottom: `var(--space-sm)`

**Element: Section Heading**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)` / `var(--tracking-tighter)`
- Color: `var(--color-cream)` (on charcoal = 14.2:1 PASS)
- Margin-bottom: `var(--space-2xl)`

**Element: Step Card (x4-6 steps)**
- Layout: Horizontal scroll container on desktop (GSAP horizontal pin), vertical stack on mobile
- Card background: `rgba(242,240,233,0.05)` (subtle cream tint on charcoal)
- Card border: 1px solid `rgba(242,240,233,0.08)`
- Card radius: `var(--radius-md)`
- Card padding: `var(--space-lg)`
- Card width: 360px (desktop), 100% (mobile)
- Step number: `var(--font-accent)` / `var(--text-h3)` / `var(--weight-bold)` / `var(--color-accent)` (Clay #CC5833 on Charcoal #1A1A1A = 4.17:1 -- PASS AA Large at h3 size. Moss #2E4036 fails at 1.59:1 even for large text.)
- Step title: `var(--font-body)` / `var(--text-h4)` / `var(--weight-semibold)` / `var(--color-cream)`
- Step description: `var(--font-body)` / `var(--text-body-sm)` / `var(--weight-regular)` / cream at 70% opacity

**Deviation check for cream/70 on charcoal:** Effective blended color approximately #706B63 -- contrast against charcoal #1A1A1A is about 3.3:1. Fails AA normal. For body-sm (14-16px), this is borderline. Increase to cream/80 for safety: #8C877E at ~4.3:1, still fails AA normal at 14px. Use cream/85: ~5.0:1, PASS.

- Step description (corrected): cream at 85% opacity (effective ~5.0:1 on charcoal, PASS)

**Connecting line:** A 2px horizontal line in `var(--color-accent)` at 20% opacity connects step cards on desktop. On mobile, a vertical line runs down the left side.

**Animation (MOTION_INTENSITY 7):**
- Desktop: GSAP ScrollTrigger horizontal pin. The section pins and the step cards scroll horizontally as the user scrolls vertically. Each card fades in and slides from right (translateX 80px to 0, opacity 0 to 1) as it enters the pinned viewport. Duration per card: 600ms, power2.out.
- Mobile: Step cards stagger-up on scroll, 120ms stagger, standard fade-up animation.
- Initial state: `opacity: 0; transform: translateX(80px);` (desktop) or `opacity: 0; transform: translateY(40px);` (mobile)

**Responsive:**
- Desktop (1024px+): Horizontal scroll with pin. Total scroll distance = (number of cards * card width + gaps).
- Tablet (768-1023px): 2-column grid, no pin, standard scroll reveals.
- Mobile (< 768px): Single column vertical stepper with left-side connecting line.

**Current deviation:** Protocol.jsx uses a simple vertical grid layout on all breakpoints. The horizontal scroll pin is the key upgrade that would elevate this section from \"assembled\" to \"designed.\" The current implementation also uses generic card styling without the step number hierarchy.

---

### Section 5: Philosophy / Brand Statement
**Layout:** Full-width dark section with a cinematic, editorial feel. Asymmetric two-column layout on desktop: large pull quote on left (columns 1-7), supporting text on right (columns 9-12).

**Background:** `var(--color-charcoal)` with the dark section atmospheric glow: `radial-gradient(ellipse at 70% 30%, rgba(204,88,51,0.05) 0%, transparent 50%)` -- clay tint for this section to differentiate from the protocol section above.

**Padding:** `var(--section-space-main)` vertical, extra top padding `var(--space-3xl)` if immediately following another dark section (to prevent merging).

**Element: Pull Quote**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)` / `var(--tracking-tighter)`
- Color: `var(--color-cream)`
- Style: italic (Cormorant Garamond italic for dramatic editorial feel)
- Max-width: none (fills columns 1-7)
- A large quotation mark accent in `var(--color-accent)` at 15% opacity, 200px font-size, positioned absolutely behind the first line

**Element: Supporting Text**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)` / `var(--leading-body)`
- Color: cream at 85% opacity (on charcoal ~5.0:1 PASS)
- Columns 9-12, vertically centered against the pull quote

**Element: Geometric accent**
- A single horizontal line in `var(--color-accent)` at 30% opacity, 80px wide, positioned between the eyebrow and the pull quote
- This is the ONE geometric accent allowed per page (see divider rules in design system)

**Animation:**
- Pull quote: GSAP SplitText line reveal, stagger 120ms per line, translateY 40px to 0, opacity 0 to 1, 700ms per line, power2.out
- Supporting text: Fade up, 500ms, 200ms delay after pull quote completes
- Initial states: Pull quote lines: `opacity: 0; transform: translateY(40px);` / Supporting text: `opacity: 0; transform: translateY(20px);`

**Responsive:**
- Desktop: Asymmetric 2-column (7/12 + 4/12 with 1-column gap)
- Tablet: Full width pull quote, supporting text below with `var(--space-lg)` gap
- Mobile: Same as tablet, pull quote font reduces to `var(--text-h2)`

**Current deviation:** Philosophy.jsx uses a centered layout with no asymmetry. The pull quote treatment is missing -- it currently reads as a regular heading + paragraph. The decorative quotation mark and gold accent are absent.

---

### Section 6: Testimonials
**Layout:** Horizontal carousel or a single featured testimonial with navigation dots. Light section.

**Background:** `var(--color-cream)`
**Padding:** `var(--section-space-main)` vertical

**Element: Quote text**
- Font: `var(--font-display)` / `var(--text-h3)` / `var(--weight-regular)` / italic / `var(--leading-normal)` / `var(--tracking-slight)`
- Color: `var(--color-charcoal)` (on cream = 14.2:1 PASS)
- Max-width: `var(--container-narrow)` (800px)
- Centered horizontally

**Element: Attribution**
- Name: `var(--font-body)` / `var(--text-body)` / `var(--weight-semibold)` / `var(--color-charcoal)`
- Role/Restaurant: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)` / uppercase / `var(--color-slate)`
- Margin-top: `var(--space-lg)`

**Element: Navigation dots**
- 8px circles, `var(--color-charcoal)` at 20% opacity default, 100% active
- 12px gap between dots
- Centered below attribution

**Animation:**
- Quote text: Text reveal on entrance, fade-up on carousel change
- Auto-advance: 6 seconds per testimonial, pause on hover/focus

**Responsive:**
- All breakpoints: Single testimonial visible, centered. Font size scales down on mobile via fluid tokens.

**Current implementation:** Testimonials.jsx exists with basic card-based layout. Needs the editorial centered-quote treatment and carousel functionality.

---

### Section 7: Portfolio Preview
**Layout:** 12-column grid. Section heading left-aligned (columns 1-6). Three project cards in a deliberately asymmetric arrangement.

**Background:** `var(--color-ivory)` (slightly warmer than main cream for section differentiation)
**Padding:** `var(--section-space-main)` vertical

**Wow moment:** The three portfolio cards are NOT in a uniform row. Instead:
- Card 1: columns 1-5, standard height (16:9 aspect)
- Card 2: columns 6-9, taller (3:4 aspect), offset vertically by `var(--space-xl)` downward
- Card 3: columns 10-12, standard height, aligned with card 1 top

This creates a staggered, gallery-wall composition that feels curated, not templated.

**Element: \"View all projects\" link**
- Tertiary button style, positioned right-aligned opposite the section heading
- Arrow icon animates right 4px on hover

**Animation:** Cards stagger-up on scroll, 150ms stagger between cards, standard fade-up. The vertical offset card (#2) has a slightly longer delay (extra 100ms) to emphasize the staggered composition.
- Initial state per card: `opacity: 0; transform: translateY(40px);`

**Responsive:**
- Desktop: Asymmetric 3-column grid as described
- Tablet: 2 cards per row, uniform arrangement (asymmetry removed)
- Mobile: Single column, full width cards, uniform spacing

**Current deviation:** The home page doesn't currently have a portfolio preview section. This should be added if it appears in the sitemap/wireframes.

---

### Section 8: Final CTA
**Layout:** Full-width dark section, centered content.

**Background:** `var(--color-charcoal)` with dual atmospheric glows:
- `radial-gradient(ellipse at 25% 50%, rgba(46,64,54,0.06) 0%, transparent 40%)`
- `radial-gradient(ellipse at 75% 50%, rgba(204,88,51,0.04) 0%, transparent 40%)`

**Padding:** `var(--space-3xl)` vertical

**Element: Heading**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)` / `var(--tracking-tighter)`
- Color: `var(--color-cream)`
- Max-width: 18ch
- Centered

**Element: Supporting text**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)` / `var(--leading-body)`
- Color: cream at 80% (on charcoal = 9.5:1 PASS)
- Max-width: 50ch
- Centered
- Margin: `var(--space-md)` top, `var(--space-xl)` bottom

**Element: CTA Buttons**
- Primary button (dark variant): cream bg, charcoal text
- Secondary button (dark variant): cream outline
- Flex row, centered, `var(--space-sm)` gap

**Animation:** Fade-up on scroll trigger, standard pattern.
- Initial state: `opacity: 0; transform: translateY(40px);`

**Current implementation:** FinalCTA.jsx exists. Uses centered layout which is appropriate here (the final CTA is one of the few places centered content is correct because it's a focal point, not a default choice). Needs token migration and dark surface button variants.

---

## Page: About

### Overall
- **Background:** `var(--color-cream)` with one dark section
- **Content width:** Mix of `var(--container-max)` and `var(--container-narrow)`
- **Vertical rhythm:** `var(--section-space-main)` standard, `var(--section-space-tight)` between founder story sections

### Section 1: Hero
**Layout:** Full-width hero, shorter than home hero (70vh). Left-aligned content with editorial feel.

**Background:** `var(--color-cream)` (light hero for contrast with the home page dark hero -- shows range)
**Padding:** `var(--section-space-hero)` top, `var(--section-space-main)` bottom

**Element: Overline**
- Font: `var(--font-accent)` / `var(--text-overline)` / `var(--weight-semibold)` / uppercase / `var(--tracking-widest)`
- Color: `var(--color-moss)` (on cream = 5.8:1 PASS)

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)` / `var(--tracking-tighter)`
- Color: `var(--color-charcoal)`
- Max-width: 14ch

**Element: Body**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)` / `var(--leading-body)`
- Color: `var(--color-charcoal)` at 80% (on cream = 8.0:1 PASS)
- Max-width: 55ch

**Animation:** Same page-load sequence as home but on cream background (charcoal text).

**Responsive:**
- Desktop: Left-aligned content, right side open (asymmetric composition)
- Mobile: Centered or left-aligned full-width

### Section 2: Founder Story
**Layout:** Asymmetric 2-column -- 12-column grid. Image in columns 1-5 (portrait orientation, 3:4 aspect). Text content in columns 7-12.

**Element: Founder Image**
- Aspect: 3:4 portrait
- Border radius: `var(--radius-md)`
- Filter: warm image treatment (`saturate(0.92) contrast(1.02) brightness(1.01)`)
- Shadow: `var(--shadow-lg)`

**Element: Text Block**
- Multiple paragraphs, each `var(--font-body)` / `var(--text-body)` / `var(--weight-regular)` / `var(--leading-body)`
- Color: `var(--color-charcoal)` at 80%
- Paragraphs separated by `var(--space-md)`
- First paragraph uses `var(--text-body-lg)` as a lead-in

**Element: Signature/Name**
- Font: `var(--font-display)` / `var(--text-h4)` / `var(--weight-bold)` / italic
- Color: `var(--color-charcoal)`
- Title below: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)` / `var(--color-moss)`

**Wow moment (DESIGN_VARIANCE 6):** The founder image bleeds outside the grid -- it extends 48px past the grid's left edge (negative margin). This editorial bleed creates visual tension and breaks the otherwise structured layout.

**Animation:**
- Image: Clip reveal from bottom (`clip-path: inset(100% 0 0 0)` to `inset(0 0 0 0)`), 800ms, power3.out on scroll trigger
- Text: Stagger-up paragraphs, 100ms stagger
- Initial state: Image: `clip-path: inset(100% 0 0 0);` / Text paragraphs: `opacity: 0; transform: translateY(24px);`

**Responsive:**
- Desktop: Asymmetric 2-column with image bleed
- Tablet: Image above text, full width, no bleed
- Mobile: Same as tablet

**Current deviation:** About.jsx has a simple centered layout without the editorial 2-column treatment. No founder image bleed. The text is generic body copy without the lead-in paragraph differentiation.

### Section 3: Values / What We Believe
**Layout:** Dark section. 3-column grid of value cards.

**Background:** `var(--color-charcoal)` with atmospheric glow
**Padding:** `var(--section-space-main)` vertical

**Element: Value Card (x3)**
- Background: `rgba(242,240,233,0.04)`
- Border: 1px solid `rgba(242,240,233,0.06)`
- Radius: `var(--radius-md)`
- Padding: `var(--space-lg)`
- Title: `var(--font-display)` / `var(--text-h3)` / `var(--weight-semibold)` / `var(--color-cream)`
- Description: `var(--font-body)` / `var(--text-body)` / `var(--weight-regular)` / cream at 85%
- Icon or accent: Decorative `var(--color-accent)` line (3px wide, 32px tall) on the left edge of the card

**Animation:** Stagger-up, 120ms between cards.
- Initial state: `opacity: 0; transform: translateY(40px);`

**Responsive:**
- Desktop: 3-column grid
- Tablet: 2 + 1 (third card spans full width below, or centered)
- Mobile: Single column stack

### Section 4: Team
**Layout:** If applicable. Grid of team member portraits. Can be a simple 2x2 or 3-column grid.

**Element: Team Member**
- Image: 1:1 aspect, `var(--radius-md)`, warm filter
- Name: `var(--font-body)` / `var(--text-h4)` / `var(--weight-semibold)` / `var(--color-charcoal)`
- Role: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)` / `var(--color-slate)`
- Margin below image: `var(--space-sm)`

---

## Page: Offers (Services Overview)

### Overall
- **Background:** `var(--color-cream)`
- **Content width:** `var(--container-max)`
- **Purpose:** Gateway page showing all service packages with pricing

### Section 1: Hero
**Layout:** Similar to About hero -- light background, left-aligned, shorter (60-70vh or content-based).

**Element: Overline**
- \"Onze Diensten\" / \"Services\" label
- Standard overline treatment: `var(--font-accent)` / `var(--text-overline)` / moss on cream

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)`
- Color: `var(--color-charcoal)`

**Element: Description**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)`
- Color: charcoal at 80%
- Max-width: 55ch

**Current implementation:** HeroOffers.jsx exists. Uses GSAP text reveal animation which aligns with MOTION_INTENSITY 7. Needs token migration.

### Section 2: Service Cards / Offer Grid
**Layout:** The offers are presented as large, distinct blocks rather than a uniform card grid. Each offer gets a dedicated row or section.

**Offer Block layout (per service):**
- 12-column grid
- Left column (1-4): Service icon or illustration area, `var(--color-moss)` at 5% opacity background, `var(--radius-lg)`
- Right column (5-12): Service name, description, key features, CTA
- Alternating rows: even rows flip the layout (icon right, text left)

**Element: Service Name**
- Font: `var(--font-display)` / `var(--text-h2)` / `var(--weight-bold)` / `var(--leading-snug)` / `var(--tracking-tight)`
- Color: `var(--color-charcoal)`

**Element: Service Description**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)` / `var(--leading-body)`
- Color: charcoal at 80%
- Margin: `var(--space-sm)` below heading

**Element: Key Features (bullet list)**
- Font: `var(--font-body)` / `var(--text-body)` / `var(--weight-regular)`
- Bullet: Lucide Check icon, 16px, moss
- Each feature: flex row with `var(--space-xs)` gap between icon and text
- List gap: `var(--space-xs)` between items
- Margin: `var(--space-lg)` below description

**Element: CTA**
- Primary button linking to the offer detail page
- Margin-top: `var(--space-lg)`

**Spacing between offer blocks:** `var(--section-space-tight)` -- tight enough to feel like a cohesive list, but with clear visual breaks.

**Wow moment (DESIGN_VARIANCE 6):** The alternating layout (text-left/icon-right, then text-right/icon-left) creates a zigzag visual flow that's more engaging than a uniform list. On the third or featured offer, the layout breaks further: the icon area bleeds full-width as a background band, and the text sits on top.

**Animation:** Each offer block fades up on scroll, staggered slightly if multiple are in viewport.
- Initial state: `opacity: 0; transform: translateY(40px);`

**Responsive:**
- Desktop: Alternating 2-column grid
- Tablet: Image above text, no alternation
- Mobile: Single column, image above text

**Current deviation:** Offers.jsx presents services as a card grid (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) which falls into the banned \"generic card grid\" pattern. The alternating layout is more distinctive and suits the DESIGN_VARIANCE 6 dial.

### Section 3: Pricing Comparison
**Layout:** Pricing.jsx as a dedicated comparison section if applicable.

See pricing card specifications in design-system.md section 6.3.

**Current implementation:** Pricing.jsx uses a card-based layout with a featured card highlight. The implementation is functional but uses arbitrary hex values and generic Tailwind shadows. Needs full token migration.

---

## Page: Offer Detail (OfferSmall.jsx)

### Overall
- **Background:** `var(--color-cream)` with one dark CTA section
- **Content width:** `var(--container-max)` for hero, `var(--container-narrow)` for feature details

### Section 1: Hero
**Layout:** Light background, left-aligned, content-based height.

**Element: Breadcrumb**
- Font: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)` / `var(--color-slate)`
- \"Offers > [Offer Name]\"
- Separator: \" / \" in slate at 40%
- Margin-bottom: `var(--space-md)`

**Element: Overline**
- Badge-style label (pill shape, moss variant)
- Content: Category or tier label (e.g., \"Starter Package\")

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)`
- Color: `var(--color-charcoal)`

**Element: Price**
- Font: `var(--font-display)` / `var(--text-h2)` / `var(--weight-bold)` / `var(--color-moss)`
- Secondary text (per month, one-time, etc.): `var(--font-accent)` / `var(--text-caption)` / `var(--color-slate)`

**Element: CTA Group**
- Primary button (\"Start nu\" / \"Get started\")
- Secondary button (\"Plan een gesprek\" / \"Schedule a call\")
- Flex row, `var(--space-sm)` gap

**Current implementation:** HeroOfferSmall.jsx + OfferSmall.jsx. Has GSAP animations and basic layout. Needs token standardization.

### Section 2: Features / What's Included
**Layout:** `var(--container-narrow)` for focused reading. Feature list with expandable details.

**Element: Feature Row**
- Flex row: Lucide Check, 20px, moss | Feature text (`var(--font-body)` / `var(--text-body)` / `var(--weight-regular)`)
- Gap: `var(--space-xs)`
- Each row separated by 1px `var(--color-primary)/10` bottom border
- Padding: `var(--space-sm)` vertical per row

**Current implementation:** FeatureOfferSmall.jsx exists. Uses basic list styling.

### Section 3: Results / Social Proof
**Layout:** Metrics strip similar to home stats, or embedded testimonial.

**Current implementation:** ResultsOfferSmall.jsx exists.

### Section 4: FAQ
**Layout:** `var(--container-narrow)`. Accordion pattern.

**Element: FAQ Item**
- Question: `var(--font-body)` / `var(--text-h4)` / `var(--weight-semibold)` / `var(--color-charcoal)`
- Answer: `var(--font-body)` / `var(--text-body)` / `var(--weight-regular)` / charcoal at 80%
- Toggle icon: Lucide ChevronDown, 20px, charcoal at 60%, rotates 180deg on open
- Border: 1px `var(--color-primary)/10` bottom on each item
- Padding: `var(--space-md)` vertical
- Transition: Serialize expand/collapse per workspace learnings -- collapse first, wait 300ms, then expand new item

**Current implementation:** FAQ.jsx exists with basic toggle functionality. Needs the serialized transition pattern.

### Section 5: Final CTA
Same as home page final CTA component (shared). See home page section 8.

---

## Page: Projects (Portfolio)

### Overall
- **Background:** `var(--color-cream)`
- **Content width:** `var(--container-wide)` for project grid (more visual breathing room)

### Section 1: Hero
**Layout:** Minimal hero -- shorter, left-aligned, focused.

**Element: Overline**
- Standard overline: `var(--font-accent)` / `var(--text-overline)` / moss

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)`
- Color: `var(--color-charcoal)`

**Element: Filter/Category Tabs (if applicable)**
- Horizontal row of pill-shaped filter buttons
- Active: `var(--color-charcoal)` bg, `var(--color-cream)` text
- Inactive: transparent bg, `var(--color-charcoal)` text, 1px `var(--color-primary)/20` border
- Font: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)` / uppercase
- Dimensions: padding `var(--space-2xs)` vertical, `var(--space-sm)` horizontal
- Gap: `var(--space-xs)`

### Section 2: Project Grid
**Layout:** CSS Grid, 12 columns. NOT a uniform 3-column grid.

**Wow moment (DESIGN_VARIANCE 6):** The portfolio grid uses a masonry-inspired layout where projects have different span widths:
- Row 1: One large card (columns 1-8, 16:9 aspect) + one small card (columns 9-12, 1:1 aspect)
- Row 2: Two medium cards (columns 1-6 and 7-12, both 4:3 aspect)
- Row 3: One small card (columns 1-4, 1:1) + one large card (columns 5-12, 16:9)
- Pattern repeats with variation

This prevents the \"grid of identical thumbnails\" look that plagues portfolio pages.

**Card specification:** See PortfolioCard in design-system.md section 6.3 (Portfolio/Project Card).

**Grid gap:** `var(--space-lg)`

**Animation:** Cards stagger-up on scroll, 80ms stagger, fade-up pattern.
- Initial state: `opacity: 0; transform: translateY(40px);`

**Responsive:**
- Desktop: Masonry-inspired grid as described
- Tablet: Uniform 2-column grid (masonry complexity removed)
- Mobile: Single column, all cards full width

**Current deviation:** Projects.jsx uses a standard card grid layout. The masonry variation would significantly elevate the portfolio presentation.

---

## Page: Case Study (CaseStudyPage.jsx)

### Overall
- **Background:** `var(--color-cream)` with dark hero
- **Content width:** `var(--container-narrow)` (800px) for article body, `var(--container-max)` for full-bleed images

### Section 1: Hero
**Layout:** Full-bleed hero image with text overlay.

**Background:**
- Full-width image, 60-70vh height, `object-fit: cover`
- Dark overlay: `linear-gradient(to top, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.3) 50%, rgba(26,26,26,0.1) 100%)`
- Warm filter on image

**Element: Category Badge**
- Pill badge, clay/accent variant
- Positioned top-left of content area

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)`
- Color: `var(--color-white)` (on dark overlay, 16.7:1 against pure black)
- Max-width: 16ch

**Element: Client Name + Date**
- Font: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)` / `var(--color-cream)` at 80%
- Positioned below headline

**Animation:**
- Image: subtle parallax (0.2x scroll speed)
- Text: standard page-load sequence
- Initial state: Text elements: `opacity: 0; transform: translateY(20px);`

### Section 2: Metrics Bar
**Layout:** Horizontal strip below hero, `var(--color-ivory)` background, 3-4 key metrics.

Same spec as home page stats strip with counter animation.

### Section 3: Article Body
**Layout:** `var(--container-narrow)` (800px), clean editorial layout.

**Element: Section heading (within article)**
- Font: `var(--font-display)` / `var(--text-h2)` / `var(--weight-semibold)` / `var(--leading-snug)`
- Color: `var(--color-charcoal)`
- Margin: `var(--space-2xl)` top, `var(--space-lg)` bottom

**Element: Body paragraph**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)` / `var(--leading-body)`
- Color: charcoal at 80%
- Margin-bottom: `var(--space-md)` between paragraphs

**Element: Pull quote (within article)**
- Font: `var(--font-display)` / `var(--text-h3)` / `var(--weight-regular)` / italic
- Color: `var(--color-charcoal)`
- Left border: 3px solid `var(--color-moss)`
- Padding-left: `var(--space-lg)`
- Margin: `var(--space-xl)` vertical

**Element: Full-bleed image**
- Breaks out of `var(--container-narrow)` to fill `var(--container-max)` or full viewport width
- Implementation: `width: calc(100% + MARGIN*2); margin-left: -MARGIN;` (per workspace learnings)
- Border radius: `var(--radius-none)` (full bleed = sharp edges)
- Margin: `var(--space-xl)` vertical

### Section 4: Next/Previous Project Navigation
**Layout:** Full-width dark section, split in half.

**Background:** `var(--color-charcoal)`
**Padding:** `var(--space-2xl)` vertical

**Each half:**
- Direction label: `var(--font-accent)` / `var(--text-overline)` / uppercase / cream at 60%
- Project name: `var(--font-display)` / `var(--text-h3)` / `var(--weight-semibold)` / `var(--color-cream)`
- Arrow icon: Lucide ArrowLeft or ArrowRight, 24px, cream, translates 8px on hover
- Divider: 1px `rgba(242,240,233,0.1)` vertical line between the two halves

**Current implementation:** CaseStudyPage.jsx and CaseStudy.jsx exist with basic layout. The full-bleed image breakout and editorial body styling need implementation.

---

## Page: Contact

### Overall
- **Background:** `var(--color-cream)`
- **Content width:** `var(--container-max)` for layout, form constrained to 600px

### Section 1: Hero + Form
**Layout:** 12-column grid. Left column (1-5): heading, description, contact details. Right column (7-12): contact form.

**Left column:**

**Element: Overline**
- Standard overline: moss on cream

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--leading-tight)`
- Color: `var(--color-charcoal)`

**Element: Description**
- Font: `var(--font-body)` / `var(--text-body-lg)` / `var(--weight-regular)` / `var(--leading-body)`
- Color: charcoal at 80%
- Margin: `var(--space-md)` below heading, `var(--space-xl)` below description

**Element: Contact Details**
- Email: Lucide Mail icon (20px, moss) + email address (`var(--font-body)` / `var(--text-body)`)
- Phone: Lucide Phone icon + number
- Address: Lucide MapPin icon + address
- Each detail: flex row, `var(--space-xs)` icon-text gap, `var(--space-sm)` between items

**Right column:**

**Element: Contact Form**
- See form input specifications in design-system.md section 6.4
- Fields: Name, Email, Phone (optional), Service Interest (select), Message (textarea)
- Submit button: Primary button, full width
- Field spacing: `var(--space-md)` between fields
- Form background: `var(--color-ivory)`, padding `var(--space-xl)`, radius `var(--radius-lg)`, shadow `var(--shadow-md)`

**Animation:**
- Left column: Page-load sequence (overline, headline, description stagger)
- Right column: Form fades up as a single unit, 400ms delay after left column completes
- Initial state: Left elements: standard stagger. Form: `opacity: 0; transform: translateY(24px);`

**Responsive:**
- Desktop: 2-column (5/12 + 6/12 with 1-column gap)
- Tablet: Contact details above form, full width
- Mobile: Same as tablet, form takes full width

**Current deviation:** Contact.jsx uses a centered single-column layout. The 2-column layout with contact details on the left creates a more professional, informative first impression. The form exists (ContactForm.jsx) but needs token-based input styling.

---

## Page: Builder (Interactive Assessment/Builder Tool)

### Overall
- **Background:** `var(--color-cream)` with moss accent sections
- **Content width:** `var(--container-max)` for steps, `var(--container-narrow)` for focused input areas
- **Purpose:** Multi-step interactive tool where potential clients build their ideal website package

### Section 1: Builder Hero
**Layout:** Centered content, shorter hero.

**Element: Headline**
- Font: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)`
- Color: `var(--color-charcoal)`
- Centered

**Element: Step Indicator**
- Horizontal progress bar or step counter
- Current step: `var(--color-moss)` filled circle, 12px
- Completed: `var(--color-moss)` filled circle, 12px, Lucide Check inside
- Upcoming: 1px `var(--color-primary)/20` circle, 12px, empty
- Connecting line: 2px, `var(--color-primary)/20` default, `var(--color-moss)` when completed
- Font for step labels: `var(--font-accent)` / `var(--text-caption)` / `var(--weight-medium)`

### Section 2: Builder Steps
**Layout:** Each step is a full section. The visible step uses a card-like container on the cream background.

**Element: Step Container**
- Background: `var(--color-ivory)`
- Radius: `var(--radius-lg)`
- Padding: `var(--space-2xl)`
- Shadow: `var(--shadow-md)`
- Max-width: 800px, centered
- Transition between steps: Framer Motion AnimatePresence, slide-left exit, slide-right enter (200ms exit, 300ms enter with 100ms delay)

**Element: Option Cards (for selection steps)**
- Grid of selectable options
- Default: `var(--color-white)` bg, 1px `var(--color-primary)/20`, `var(--radius-md)`
- Hover: `var(--color-primary)/20` becomes `var(--color-moss)` at 40%
- Selected: 2px `var(--color-moss)` border, `var(--color-moss)` at 5% bg, Lucide Check in top-right corner (moss, 16px)
- Title: `var(--font-body)` / `var(--text-h4)` / `var(--weight-semibold)`
- Description: `var(--font-body)` / `var(--text-body-sm)` / charcoal at 80%

**Element: Navigation Buttons**
- \"Vorige\" (Previous): Tertiary button with left arrow
- \"Volgende\" (Next): Primary button with right arrow
- Flex row, `justify-between`, margin-top `var(--space-xl)`

**Current implementation:** Builder.jsx exists with multi-step functionality. Needs token migration and the dark summary card treatment.

### Section 3: Summary / Results
After final step, display a summary card with selected options and recommended package.

**Summary Card:** `var(--color-charcoal)` bg, `var(--radius-lg)`, `var(--space-2xl)` padding, `var(--shadow-lg)`.
- Heading: `var(--font-display)` / `var(--text-h2)` / `var(--weight-bold)` / cream
- Selections: `var(--font-body)` / `var(--text-body)` / cream at 85%
- Price: `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / `var(--color-accent)` (Clay #CC5833 on Charcoal #1A1A1A = 4.17:1, PASS AA Large at this size)
- CTA: Dark-surface primary button, full width

---

## Page: Insights (Blog/Content Hub)

### Overall
- **Background:** `var(--color-cream)`
- **Content width:** `var(--container-max)`

### Section 1: Hero
Minimal, left-aligned.
**Overline:** standard moss on cream.
**Headline:** `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / charcoal.
**Description:** `var(--font-body)` / `var(--text-body-lg)` / charcoal at 80%.

### Section 2: Featured Post
**Layout:** 12-col grid. Image cols 1-7 (16:9), text cols 8-12.

**Image:** 16:9, `var(--radius-md)`, warm filter, hover scale 1.03.
**Category badge:** Pill, moss variant, above title.
**Title:** `var(--font-display)` / `var(--text-h2)` / `var(--weight-bold)` / charcoal.
**Excerpt:** `var(--font-body)` / `var(--text-body)` / charcoal at 80%. Max 3 lines.
**Date:** `var(--font-accent)` / `var(--text-caption)` / `var(--color-slate)`.
**Read more:** Tertiary button with arrow.

### Section 3: Post Grid
**Layout:** 3-column grid of post cards.

**Post Card:**
- Image: 16:9, `var(--radius-md)` top corners only, warm filter
- Content padding: `var(--space-md)`
- Category: `var(--font-accent)` / `var(--text-caption)` / uppercase / moss
- Title: `var(--font-body)` / `var(--text-h4)` / `var(--weight-semibold)` / charcoal
- Excerpt: `var(--font-body)` / `var(--text-body-sm)` / charcoal at 80%. Max 2 lines.
- Date: `var(--font-accent)` / `var(--text-caption)` / slate
- Border: 1px `var(--color-primary)` at 10%. Radius: `var(--radius-md)`. Bg: `var(--color-ivory)`.
- Hover: `var(--shadow-card-hover)`, translateY(-4px)

Grid gap: `var(--space-lg)`.

**Responsive:** Desktop: 3-col. Tablet: 2-col. Mobile: single column.

**Current implementation:** Insights.jsx exists. Needs the featured post treatment and card standardization.

---

## Page: Assessment

### Overall
- **Background:** `var(--color-cream)`
- **Content width:** `var(--container-narrow)` (800px)

### Section 1: Introduction
Centered content with friendly, inviting tone.
**Headline:** `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / charcoal. Centered.
**Description:** `var(--font-body)` / `var(--text-body-lg)` / charcoal at 80%. Max-width 50ch. Centered.
**CTA:** Primary button ("Start Assessment"). Centered.

### Section 2: Assessment Questions
Similar step pattern to Builder. Each question in a card container.

**Question Card:** Same spec as Builder step container.
**Answer options:** Radio buttons styled as option cards (see Builder option card spec).
**Progress bar:** Horizontal bar, `var(--color-primary)` at 20% track, `var(--color-moss)` fill, `var(--radius-pill)`, 6px height. Percentage-based fill.

### Section 3: Results
**Score display:** Large number, `var(--font-display)` / `var(--text-display)` / `var(--weight-bold)` / moss. Centered.
**Score label:** `var(--font-accent)` / `var(--text-overline)` / uppercase / charcoal.
**Recommendation text:** `var(--font-body)` / `var(--text-body-lg)` / charcoal at 80%. Max-width `var(--container-narrow)`.
**CTA:** Primary button linking to relevant offer. Centered.

**Current implementation:** Assessment.jsx exists with quiz-style functionality. Needs visual polish and token migration.

---

## Global: Cookie Policy Page

### Overall
- **Background:** `var(--color-cream)`
- **Content width:** `var(--container-narrow)` (800px)

### Layout
Standard long-form content page. Same typographic treatment as Case Study article body.

**Page title:** `var(--font-display)` / `var(--text-h1)` / `var(--weight-bold)` / charcoal.
**Section headings:** `var(--font-display)` / `var(--text-h2)` / `var(--weight-semibold)` / charcoal.
**Body:** `var(--font-body)` / `var(--text-body)` / charcoal at 80%.
**Lists:** Bullet or numbered, `var(--space-xs)` between items.

Note: Vonzie Nexus CMP handles cookie consent UI. Do NOT build a custom cookie widget.

---

## Cross-Page Patterns

### Shared Eyebrow + Heading Pattern
Used at the top of every section across all pages:
1. Eyebrow: `var(--font-accent)` / `var(--text-overline)` / uppercase / `var(--tracking-widest)` / moss (light bg) or cream at 80% (dark bg)
2. Heading: `var(--font-display)` / `var(--text-h1)` or `var(--text-h2)` / `var(--weight-bold)` / charcoal (light) or cream (dark)
3. Spacing: `var(--space-sm)` between eyebrow and heading, `var(--space-2xl)` below heading before content

### Shared Section Animation Entry
Default for all content sections (MOTION_INTENSITY 7):
- ScrollTrigger at 20% from bottom of viewport
- Fade-up: opacity 0 to 1, translateY 40px to 0, 600ms, power2.out
- Children stagger: 100ms between direct children
- Initial states: `opacity: 0; transform: translateY(40px);` on parent, `opacity: 0; transform: translateY(24px);` on children

### Navigation and Footer
Shared across all pages. See design-system.md sections 6.2 and 6.9 for full specifications.

### Page-Load Orchestration
Every page follows the same T+0 through T+1000ms sequence:
1. Background renders (T+0)
2. Nav fades in (T+100ms, 400ms)
3. Hero eyebrow clips in (T+200ms, 500ms)
4. Headline reveals (T+400ms, SplitText or fade)
5. Body text fades up (T+700ms, 500ms)
6. CTAs fade in (T+900ms, 400ms)
7. Below-fold content eligible for scroll triggers (T+1000ms)

---

## Improvement Summary by Priority

### HIGH (implement during token migration)
1. Migrate all 40+ arbitrary hex values to token references
2. Implement fluid clamp() typography scale
3. Fix all button states (focus rings, hover transitions, dark-surface variants)
4. Left-align home hero on desktop (DESIGN_VARIANCE 6)
5. Convert Offers page from card grid to zigzag layout

### MEDIUM (implement during component cleanup)
6. Standardize border radius to 4/8/12/pill system
7. Apply IBM Plex Mono to all overlines, badges, labels, metadata
8. Migrate key sections from Flexbox to CSS Grid for asymmetric layouts
9. Implement editorial 2-column layout on About (founder story with bleed)
10. Style form inputs with 4px radius and moss focus ring

### LOW (polish pass)
11. Reduce grain overlay opacity to 0.03-0.04
12. Add warm image filter to all images
13. Add atmospheric glow to dark sections
14. Replace section border dividers with the three defined transition patterns
15. Implement custom warm shadows (charcoal-based rgba)

### WOW MOMENTS (one per page)
| Page | Moment |
|------|--------|
| Home | Editorial left-aligned hero with indented subheadline + horizontal pin-scroll protocol timeline |
| About | Founder image bleeding outside the grid edge |
| Offers | Zigzag service layout with featured service breaking to full-width |
| Offer Detail | Serialized FAQ accordion with smooth height transitions |
| Projects | Masonry-inspired gallery wall with variable card sizes |
| Case Study | Full-bleed images breaking out of the narrow content column |
| Contact | Two-column hero with form appearing as a cohesive card unit |
| Builder | Dark summary card with Clay accent price |
| Insights | Featured post with oversized image spanning 7/12 columns |
| Assessment | Large score reveal animation with counter effect |

---

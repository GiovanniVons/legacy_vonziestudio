# Wireframes
**Phase:** 1
**Agent:** ux-architect
**Date:** 2026-03-22
**Status:** draft

---

## Global Elements

### Header / Navbar

**Desktop (>= 1024px):**
- Fixed position, full-width bar
- Left: Logo (links to `/`)
- Center: Navigation links -- Home | About | Offers | Projects | Contact
- Right: Primary CTA button -- "Start Your Project" (links to `/builder`)
- Background: Transparent over hero sections, transitions to solid (dark) on scroll
- Behavior: Hides on scroll down, reappears on scroll up (threshold-based with dead zone to prevent jitter)
- Height: Approximately 64-80px

**Tablet (768px - 1023px):**
- Logo left, hamburger icon right
- CTA button may be visible next to hamburger or inside mobile menu
- Same scroll hide/show behavior

**Mobile (< 768px):**
- Logo left, hamburger icon right
- Hamburger opens full-screen overlay menu
- Menu shows all nav links vertically + "Start Your Project" CTA button at bottom
- Menu close button (X) in top-right
- No scroll hide/show when menu is open (menu is fixed overlay)

### Footer

**Desktop:**
- Full-width dark background section
- 4-column grid:
  - Column 1: Logo + brief tagline/description
  - Column 2: Company links (About, Projects, Insights, Contact)
  - Column 3: Services links (Essential, Performance, Multi-Location)
  - Column 4: Tools links (Website Audit, Project Builder, Restaurant Assessment)
- Below grid: Legal links (Terms, Privacy) | Social icons (Instagram, LinkedIn) | Copyright
- Contact info: Email + phone number

**Mobile:**
- Single column, stacked sections
- Each column becomes an accordion or simply stacks vertically
- Social icons and legal links at bottom
- Contact info remains prominent and tappable

---

## Page: Home (`/`)

### Section 1: Hero

**Layout approach:** Full-viewport height, cinematic atmosphere

**Content:**
- Headline: Bold positioning statement (performance architecture for restaurants)
- Subheadline: Value proposition elaboration
- Primary CTA: "Start Your Project" button (-> Builder)
- Secondary CTA: "See Our Work" or "Explore Offers" (-> Projects or Offers)
- Background: Atmospheric visual treatment (gradient, texture, or imagery -- per brand guidelines "Cinematic Organic" direction)

**Desktop:** Headline and CTAs centered or left-aligned against atmospheric background. Large typography dominates.
**Mobile:** Stacked vertically -- headline, subheadline, CTAs. Full-width buttons. Background adapts (simplified or repositioned).

**Interaction:** Subtle scroll indicator at bottom. Hero elements may animate in on page load (per MOTION_INTENSITY 6).

### Section 2: Problem/Positioning Statement

**Content:**
- Short text block establishing the problem Vonzie solves
- Contrast between "typical restaurant websites" and Vonzie's approach
- May include a visual comparison or before/after concept

**Desktop:** Contained width, centered text or asymmetric layout with visual element.
**Mobile:** Single column, text-focused.

### Section 3: Service Tiers Overview

**Content:**
- Three cards or columns representing Essential, Performance, Multi-Location
- Each shows: tier name, brief description, target audience, starting price (if shown), CTA to tier detail page
- Visual hierarchy emphasizes Performance as the "recommended" tier

**Desktop:** 3-column grid, cards may have hover interactions.
**Tablet:** 3-column grid (compressed) or horizontal scroll.
**Mobile:** Stacked vertically, full-width cards.

**Interaction:** Cards may have hover lift/scale. Each card links to its respective `/offers/` page.

### Section 4: Featured Projects

**Content:**
- 2-3 featured case study cards showing project screenshots, client name, brief description
- "View All Projects" link to `/projects`

**Desktop:** Asymmetric grid or masonry layout (per DESIGN_VARIANCE 7). Featured project may be larger.
**Mobile:** Single column, full-width project cards stacked.

**Interaction:** Cards link to individual case study pages. May include subtle parallax or reveal animations on scroll.

### Section 5: Social Proof / Trust Signals

**Content:**
- Client testimonials or review quotes
- Possibly partner logos, certifications, or metrics (number of projects completed, etc.)

**Desktop:** Horizontal arrangement or testimonial carousel.
**Mobile:** Stacked cards or simplified carousel (swipeable).

### Section 6: Process Overview (Brief)

**Content:**
- 3-4 step summary of how Vonzie works (Discovery -> Design -> Build -> Launch)
- Brief descriptions per step
- CTA: "Learn More About Our Process" (-> About or a process section)

**Desktop:** Horizontal timeline or numbered steps in a row.
**Mobile:** Vertical timeline, stacked steps.

### Section 7: Insights Preview

**Content:**
- 2-3 recent or featured Insight article cards
- "View All Insights" link to `/insights`

**Desktop:** 3-column card grid.
**Mobile:** Horizontal scroll cards or stacked.

### Section 8: Final CTA Section

**Content:**
- Strong closing headline (e.g., "Ready to build a website that works as hard as your kitchen?")
- Primary CTA: "Start Your Project" (-> Builder)
- Secondary CTA: "Get a Free Audit" (-> Audit) or "Talk to Us" (-> Contact)

**Desktop:** Full-width section with atmospheric background, centered text and CTAs.
**Mobile:** Same layout, stacked CTAs, full-width buttons.

---

## Page: About (`/about`)

### Section 1: Page Header

**Content:**
- Page title: "About Vonzie" or similar
- Brief intro line establishing the page's narrative direction

**Desktop:** Left-aligned or centered hero area, smaller than Home hero. May include an atmospheric background element.
**Mobile:** Stacked, text-focused.

### Section 2: Founder Story

**Content:**
- Giovanni Vons's background and why he started Vonzie
- Personal narrative (not corporate -- per brand voice guidelines)
- Photo of founder (if available)

**Desktop:** Two-column layout -- text on one side, photo on the other. Asymmetric split (per DESIGN_VARIANCE 7).
**Mobile:** Photo stacks above text, full-width.

### Section 3: Philosophy / Approach

**Content:**
- What makes Vonzie different from template agencies and freelancers
- The "performance architecture" philosophy explained
- Why restaurants specifically

**Desktop:** Contained text block with pull quotes or highlighted phrases. May include a visual metaphor or diagram.
**Mobile:** Single column text with highlighted elements.

### Section 4: Process Explanation (Detailed)

**Content:**
- Step-by-step build process (more detailed than the Home page overview)
- Each step: name, description, what the client experiences, timeline
- Possibly linked to `/machinery-blueprint` for the deep-dive

**Desktop:** Vertical timeline or numbered sections with alternating left/right layout.
**Mobile:** Vertical stack, each step as a card or block.

### Section 5: Values / Principles

**Content:**
- 3-4 core values or operating principles
- Brief descriptions for each

**Desktop:** Card grid or iconographic list.
**Mobile:** Stacked cards.

### Section 6: CTA Section

**Content:**
- "Ready to work together?" or similar
- Primary CTA: "Start Your Project" (-> Builder)
- Secondary CTA: "See Our Work" (-> Projects)

**Desktop:** Full-width atmospheric section.
**Mobile:** Stacked CTAs.

---

## Page: Offers Overview (`/offers`)

### Section 1: Page Header

**Content:**
- Title establishing the offers section
- Brief positioning text: "Choose the tier that fits your venue"

**Desktop:** Centered or left-aligned header.
**Mobile:** Full-width text.

### Section 2: Tier Comparison

**Content:**
- Three offer tiers presented side by side:
  - **Essential** -- cafes, small restaurants
  - **Performance** -- full-service restaurants
  - **Multi-Location** -- franchise/chain operators
- Each tier shows: name, target audience, key features/inclusions, price range (if shown), CTA button
- Performance tier visually emphasized as the "most popular" or "recommended" option

**Desktop:** 3-column comparison grid. Performance column may be taller/highlighted. Sticky header row with tier names if the comparison is long.
**Tablet:** 3-column (compressed) or tabbed view.
**Mobile:** Stacked vertically (Essential first, Performance second, Multi-Location third) or tabbed/accordion. Each tier is a full-width card.

**Interaction:** Each tier's CTA links to the detail page (`/offers/essential`, `/offers/performance`, `/offers/multi-location`).

### Section 3: "Not Sure Which Tier?" Helper

**Content:**
- Brief guidance text helping visitors self-select
- May link to the Assessment tool for personalized recommendation
- Or a simple 2-3 question inline quiz

**Desktop:** Contained text block with CTA to Assessment.
**Mobile:** Same, stacked.

### Section 4: Social Proof

**Content:**
- Testimonial or metric reinforcing trust
- "X restaurants built" or similar

**Desktop:** Horizontal bar or card.
**Mobile:** Full-width card.

### Section 5: FAQ Section

**Content:**
- Common questions about offers, pricing, process, timeline
- Accordion format

**Desktop:** Contained width, centered accordion.
**Mobile:** Full-width accordion. Tap to expand.

---

## Page: Offer Detail -- Essential (`/offers/essential`)

### Section 1: Tier Hero

**Content:**
- Tier name: "Essential"
- Target audience: "For cafes and small restaurants"
- Brief value proposition
- Price (if shown)
- Primary CTA: "Start Your Project" (-> Builder)

**Desktop:** Left-aligned text with visual element on right (mockup, illustration, or atmospheric graphic).
**Mobile:** Stacked -- text, visual, CTA. Full-width button.

### Section 2: What's Included

**Content:**
- Detailed feature list or capability breakdown
- Organized by category (design, development, SEO, launch support, etc.)
- Each item with brief description

**Desktop:** Two-column grid of feature blocks, or single column with icon + text rows.
**Mobile:** Single column, stacked feature cards.

### Section 3: Case Study Spotlight

**Content:**
- 1-2 relevant case studies (small venue builds)
- Screenshot + brief description + link to full case study

**Desktop:** Horizontal card layout.
**Mobile:** Stacked cards.

### Section 4: Process for This Tier

**Content:**
- Timeline specific to Essential tier (shorter, simpler)
- What the client needs to provide, what Vonzie delivers, key milestones

**Desktop:** Horizontal timeline or step blocks.
**Mobile:** Vertical timeline.

### Section 5: Comparison with Other Tiers

**Content:**
- "Need more?" section showing how Performance and Multi-Location differ
- Brief comparison encouraging tier exploration without undermining the current page

**Desktop:** Compact comparison table or cards.
**Mobile:** Stacked comparison cards.

### Section 6: Final CTA

**Content:**
- "Ready to get started?" headline
- Primary CTA: "Start Your Project" (-> Builder)
- Secondary CTA: "Talk to Us" (-> Contact)

**Desktop:** Full-width atmospheric section.
**Mobile:** Stacked CTAs, full-width buttons.

---

## Page: Offer Detail -- Performance (`/offers/performance`)

**Same structural pattern as Essential tier, with these differences:**
- Section 1: Emphasizes "full-service restaurants" positioning, may include a "most popular" badge
- Section 2: More extensive feature list (broader scope than Essential)
- Section 3: Showcases full-service restaurant case studies
- Section 4: Longer timeline with more phases
- Section 6: CTA may be more prominent (this is the flagship tier)

All responsive behaviors mirror the Essential page pattern.

---

## Page: Offer Detail -- Multi-Location (`/offers/multi-location`)

**Same structural pattern with these differences:**
- Section 1: Emphasizes "franchise and chain" positioning, enterprise-grade language
- Section 2: Features focused on scalability, brand consistency, multi-site management
- Section 3: China Star Group case study featured prominently
- Section 4: Consultative process with discovery phase emphasis
- Section 6: CTA routes to Contact (not Builder) -- enterprise sales require conversation

All responsive behaviors mirror the Essential page pattern.

---

## Page: Projects Overview (`/projects`)

### Section 1: Page Header

**Content:**
- Title: "Projects" or "Our Work"
- Brief intro text

**Desktop:** Centered or left-aligned header.
**Mobile:** Full-width text.

### Section 2: Project Grid

**Content:**
- All 5 case studies displayed as cards
- Each card: project screenshot/thumbnail, client name, brief description, industry/tier tag
- Cards link to individual case study pages

**Desktop:** Masonry grid or 2-3 column grid. Cards may vary in size for visual interest (per DESIGN_VARIANCE 7).
**Tablet:** 2-column grid.
**Mobile:** Single column, full-width cards.

**Interaction:** Cards have hover effects (scale, overlay reveal, or color shift). Click leads to case study page.

### Section 3: CTA Section

**Content:**
- "Want to see your restaurant here?"
- Primary CTA: "Start Your Project" (-> Builder)

**Desktop:** Full-width section.
**Mobile:** Stacked, full-width button.

---

## Page: Individual Case Study (`/projects/:slug`)

### Section 1: Case Study Hero

**Content:**
- Project name and client
- Hero image (full-width screenshot or atmospheric project photo)
- Quick stats: industry type, tier, timeline, key result metric

**Desktop:** Full-bleed hero image with text overlay or text below.
**Mobile:** Image above text, full-width. Stats as horizontal scroll chips or stacked.

### Section 2: Project Overview

**Content:**
- The challenge: what the client needed
- The approach: how Vonzie solved it
- Brief narrative form

**Desktop:** Two-column (text + supporting visuals) or single-column editorial layout.
**Mobile:** Single column, text then images.

### Section 3: Design Showcase

**Content:**
- Multiple screenshots showing key pages of the built website
- Desktop and mobile views
- Annotations or captions explaining design decisions

**Desktop:** Large screenshots with captions, alternating layout (image left/right).
**Mobile:** Full-width screenshots stacked vertically.

### Section 4: Results / Outcomes

**Content:**
- Measurable results if available (traffic, conversion, load time, search ranking)
- Client testimonial quote
- Before/after comparison if applicable

**Desktop:** Metrics cards + testimonial block.
**Mobile:** Stacked metrics, testimonial below.

### Section 5: Related Projects (RECOMMENDED -- Currently Missing)

**Content:**
- 2-3 other case study cards
- "See more work" link to Projects overview

**Desktop:** 3-column card grid.
**Mobile:** Horizontal scroll or stacked.

### Section 6: Final CTA

**Content:**
- "Want results like these?"
- Primary CTA: "Start Your Project" (-> Builder)
- Secondary CTA: "Get a Free Audit" (-> Audit)

**Desktop:** Full-width atmospheric section.
**Mobile:** Stacked CTAs.

---

## Page: Contact (`/contact`)

### Section 1: Page Header

**Content:**
- Title: "Contact" or "Let's Talk"
- Brief intro: what to expect when reaching out

**Desktop:** Left-aligned header with supportive text.
**Mobile:** Full-width text.

### Section 2: Contact Form + Info

**Content:**
- Form fields: Name, Email, Phone (optional), Company/Restaurant, Message, possibly a "What are you interested in?" dropdown
- Alongside or below: Direct contact info (email, phone as `tel:` link)
- Social links (Instagram, LinkedIn)
- Response time expectation ("We typically respond within 24 hours")

**Desktop:** Two-column -- form on left (60%), contact info on right (40%). Or form centered with contact info below.
**Tablet:** Same two-column (compressed).
**Mobile:** Contact info stacks above or below the form. Full-width form fields. Large submit button.

### Section 3: Alternative CTAs

**Content:**
- "Not ready to talk? Try these instead:"
- Link to Builder (for project configuration)
- Link to Audit (for free value)
- Link to Assessment (for self-evaluation)

**Desktop:** Three cards or inline links below the form.
**Mobile:** Stacked links or cards.

---

## Page: Builder (`/builder`)

### Section 1: Builder Header

**Content:**
- Title explaining the tool: "Configure Your Project" or "Project Builder"
- Brief instruction: what the user will do and how long it takes

**Desktop:** Contained header, centered.
**Mobile:** Full-width text.

### Section 2: Multi-Step Form

**Content:**
- Step-by-step configurator (the exact steps depend on current implementation, but typically):
  - Step 1: Restaurant type / venue details
  - Step 2: Current website situation (have one, starting fresh, etc.)
  - Step 3: Desired features and functionality
  - Step 4: Budget range / timeline
  - Step 5: Contact information
- Progress indicator (step X of Y, or progress bar)

**Desktop:** Centered form container (max-width ~720px), progress bar at top, step content below, back/next buttons at bottom.
**Tablet:** Same layout, slightly wider form.
**Mobile:** Full-width form. Steps should use large tap targets (radio buttons as cards, not small circles). Progress bar simplified to step dots. Back/Next buttons full-width.

**Interaction:** Smooth transitions between steps (fade or slide). Validation feedback inline. Possibly animated progress indicator.

### Section 3: Trust Elements (Sidebar or Footer)

**Content:**
- "No commitment required"
- Response time expectation
- Possibly a client testimonial or "as featured in" badge

**Desktop:** Sidebar next to form, or small trust badges below the form.
**Mobile:** Below the form submit area.

---

## Page: Insights Hub (`/insights`)

### Section 1: Page Header

**Content:**
- Title: "Insights" or "Restaurant Website Intelligence"
- Brief intro establishing the content theme

**Desktop:** Centered or left-aligned header.
**Mobile:** Full-width text.

### Section 2: Featured Article

**Content:**
- The most important or recent article displayed prominently
- Large card with image, title, excerpt, read time

**Desktop:** Full-width featured card with image on one side, text on the other.
**Mobile:** Image stacked above text, full-width.

### Section 3: Article Grid

**Content:**
- Remaining articles displayed as cards
- Each card: title, excerpt, category tag, read time
- May include filtering by category (strategy, technical, tier-specific)

**Desktop:** 2-3 column grid.
**Tablet:** 2-column grid.
**Mobile:** Single column, full-width cards.

### Section 4: Email Capture (RECOMMENDED -- Currently Missing)

**Content:**
- "Get restaurant website insights in your inbox"
- Email input + subscribe button
- Frequency expectation ("Monthly, no spam")

**Desktop:** Horizontal form (email input + button inline).
**Mobile:** Stacked -- input above button, full-width.

### Section 5: CTA Section

**Content:**
- "Ready to apply these insights to your restaurant?"
- Primary CTA: "Start Your Project" (-> Builder)
- Secondary CTA: "Get a Free Audit" (-> Audit)

**Desktop:** Full-width section.
**Mobile:** Stacked CTAs.

---

## Page: Individual Insight Article (`/insights/:slug`)

### Section 1: Article Header

**Content:**
- Title (large, prominent)
- Publication date, read time, category tag
- Hero image or atmospheric header

**Desktop:** Centered or left-aligned, max-width ~720px for readability.
**Mobile:** Full-width, text-focused.

### Section 2: Article Body

**Content:**
- Long-form article content
- Subheadings, paragraphs, pull quotes, images, possibly data visualizations
- Mid-article CTA (contextual -- links to relevant offer tier or tool)

**Desktop:** Single column, max-width ~720px, centered. Images may break out to wider width.
**Mobile:** Full-width, images scale down. Mid-article CTA as full-width card.

### Section 3: Author/Company Attribution

**Content:**
- Brief author bio (Giovanni / Vonzie)
- Link to About page

**Desktop:** Horizontal card below article.
**Mobile:** Full-width card.

### Section 4: Related Articles

**Content:**
- 2-3 related article cards
- "See All Insights" link

**Desktop:** 3-column card grid.
**Mobile:** Horizontal scroll or stacked.

### Section 5: Terminal CTA

**Content:**
- Contextual CTA based on article topic
- May link to relevant offer tier, Builder, or Audit

**Desktop:** Full-width section.
**Mobile:** Full-width CTA button.

---

## Page: Website Audit (`/audit`)

### Section 1: Page Header

**Content:**
- Title: "Free Website Audit" or "How Does Your Restaurant Website Score?"
- Value proposition: what the user gets from the audit
- Trust element: "Takes 2 minutes, no commitment"

**Desktop:** Centered header with atmospheric background.
**Mobile:** Full-width text, stacked.

### Section 2: Audit Form

**Content:**
- Input fields: Restaurant name, current website URL, email address
- Possibly additional fields: what concerns you most about your current site (optional)
- Submit button with clear value language ("Get My Free Audit")

**Desktop:** Centered form, max-width ~600px.
**Mobile:** Full-width form, large inputs and submit button.

### Section 3: What to Expect

**Content:**
- Brief explanation of what the audit covers (speed, SEO, mobile, design)
- Timeline for receiving results
- Sample audit preview or screenshot

**Desktop:** Below form, 3-4 column feature/benefit blocks.
**Mobile:** Stacked blocks.

---

## Page: Restaurant Assessment (`/assessment`)

### Section 1: Assessment Header

**Content:**
- Title: "Restaurant Digital Assessment" or "How Ready Is Your Restaurant?"
- Brief explanation of the assessment purpose and length

**Desktop:** Centered header.
**Mobile:** Full-width text.

### Section 2: Assessment Questionnaire

**Content:**
- Multi-step questionnaire (similar pattern to Builder)
- Questions about current digital presence, goals, challenges
- Progress indicator
- Each question: large, clear options (card-based selection preferred over small radio buttons)

**Desktop:** Centered form container, card-based answer options.
**Mobile:** Full-width cards for each answer option. Large tap targets. Step dots for progress.

### Section 3: Results / Recommendation

**Content:**
- After completion: personalized score or summary
- Recommended tier based on answers
- CTA to the recommended offer page or Builder
- Option to receive results via email (email capture)

**Desktop:** Results card with visual score, recommendation below, CTAs.
**Mobile:** Stacked -- score, recommendation, CTAs. Full-width buttons.

---

## Page: Terms & Conditions (`/terms`)

### Section 1: Page Header

**Content:**
- Title: "Terms & Conditions"
- Last updated date

### Section 2: Legal Content

**Content:**
- Standard legal text, organized by sections with headings
- No CTAs or conversion elements needed

**Desktop:** Single column, max-width ~720px, centered.
**Mobile:** Full-width text.

---

## Page: Success (`/success`)

### Section 1: Confirmation

**Content:**
- Success icon or animation
- Headline: "Thank You!" or "We've Got Your Project Details"
- What happens next (response timeline, next steps)
- Secondary actions: "While you wait, explore our projects" (-> Projects) or "Read our insights" (-> Insights)

**Desktop:** Centered content block.
**Mobile:** Same, stacked.

---

## Standalone: Marketing Landing Page -- Dutch (`/marketing/restaurant-website`)

**No nav/footer. Self-contained funnel page.**

### Section 1: Hero

**Content:**
- Dutch-language headline targeting restaurant owners
- Value proposition
- Primary CTA: "Plan een gesprek" (Schedule a conversation)

### Section 2: Problem/Agitation

**Content:**
- Pain points specific to Dutch restaurant market
- What bad websites cost restaurants

### Section 3: Solution/Offer

**Content:**
- What Vonzie builds and why it works
- Key differentiators

### Section 4: Social Proof

**Content:**
- Client results or testimonials
- Project screenshots

### Section 5: CTA Section

**Content:**
- Reinforced CTA
- Links to contact (NOTE: currently links to main `/contact` which includes full nav -- this breaks the standalone funnel pattern)

**Responsive:** All sections stack vertically on mobile. Full-width elements. Large CTA buttons.

---

## Standalone: Ads Landing Pages (`/ads/*`)

**No nav/footer. Self-contained funnel.**

### `/ads/restaurant-website`
- Hero with paid-traffic-optimized headline
- Social proof (compressed)
- Single CTA to `/ads/assessment` or `/ads/contact`
- Minimal scroll depth -- everything above the fold

### `/ads/assessment`
- Simplified assessment form (fewer steps than main Assessment)
- Focused on quick qualification
- Submits to `/ads/success`

### `/ads/contact`
- Simplified contact form
- Essential fields only
- Submits to `/ads/success`

### `/ads/success`
- Confirmation with next steps
- No links back to main site (keeps the funnel closed)

**Responsive:** All ads pages are mobile-first by necessity (most ad traffic is mobile). Full-width layouts, large buttons, minimal scrolling.

---

## Structural Recommendations (Wireframe-Specific)

### W1: Consistent Section Rhythm Across Pages

Currently, pages likely have varying section patterns. Establish a consistent rhythm:
- Every page starts with a header/hero section
- Every page ends with a CTA section (except legal/success pages)
- Content sections follow a predictable density pattern (dense -> breathing room -> dense -> CTA)

### W2: Mobile CTA Visibility

On long-scroll pages (case studies, offer details, insight articles), the primary CTA is only visible at the bottom. Implement one of:
- A sticky bottom CTA bar on mobile (compact, appears after scrolling past the first section)
- Mid-content CTA insertions every 3-4 sections
- A floating "Start Your Project" button (subtle, bottom-right)

### W3: Offer Page Comparison Enhancement

The Offers overview currently requires clicking into each tier to understand differences. Add a comparison table or matrix to the overview page itself showing key differences at a glance (features, price range, timeline, best for). This reduces clicks for price-sensitive visitors.

### W4: Case Study Page Template Consistency

All 5 case studies should follow the same wireframe template (hero -> overview -> design showcase -> results -> related projects -> CTA). Currently, the structural consistency across case studies is unclear. Standardize the template.

### W5: Insights Article Template Enhancement

Every article should follow a consistent template:
- Header (title, meta, hero)
- Body (with mid-article contextual CTA)
- Author attribution
- Related articles (3 cards)
- Terminal CTA (relevant to article topic)

The mid-article CTA is critical -- it catches readers who won't scroll to the bottom.

### W6: Assessment Results as Conversion Bridge

The Assessment results section should be designed as a conversion bridge:
- Visual score/rating that creates urgency ("Your digital readiness: 4/10")
- Specific weaknesses identified
- Recommended tier with direct link
- "Get a detailed audit" secondary CTA
- Email capture to send results

This transforms a passive educational tool into an active conversion mechanism.
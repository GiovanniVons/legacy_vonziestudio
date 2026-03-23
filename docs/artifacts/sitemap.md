# Sitemap
**Phase:** 1
**Agent:** ux-architect
**Date:** 2026-03-22
**Status:** draft

---

## Current Site Architecture

### Core Pages (Inside Layout -- Shared Nav + Footer)

| URL | Page | Purpose | Primary CTA |
|-----|------|---------|-------------|
| `/` | Home | Hero entry point, establish positioning, route to offers/projects | "Start Your Project" -> Builder |
| `/about` | About | Build trust, tell the founder story, differentiate from agencies | "Start a Project" -> Builder |
| `/offers` | Offers Overview | Present three service tiers, help self-select | Tier-specific CTAs -> individual offer pages |
| `/offers/essential` | Essential Tier | Sell the Essential package to cafes/small restaurants | "Start Your Project" -> Builder |
| `/offers/performance` | Performance Tier | Sell the Performance package to full-service restaurants | "Start Your Project" -> Builder |
| `/offers/multi-location` | Multi-Location Tier | Sell to franchise/chain operators | "Get Your Blueprint" -> Contact |
| `/projects` | Projects Overview | Social proof through case studies | Individual project links |
| `/projects/the-dog-house-bali` | Case Study | Detailed build story + results | "Start Your Project" -> Builder |
| `/projects/plaza-de-vogel` | Case Study | Detailed build story + results | "Start Your Project" -> Builder |
| `/projects/remesa` | Case Study | Detailed build story + results | "Start Your Project" -> Builder |
| `/projects/olympiana-creamery` | Case Study | Detailed build story + results | "Start Your Project" -> Builder |
| `/projects/china-star-group` | Case Study | Detailed build story + results | "Start Your Project" -> Builder |
| `/contact` | Contact | Direct contact form for custom/enterprise inquiries | Form submission |
| `/audit` | Website Audit | Free audit tool -- lead capture + value demonstration | Audit form submission |
| `/builder` | Project Builder | Multi-step project configurator -- primary conversion endpoint | Builder completion -> submission |
| `/assessment` | Restaurant Assessment | Self-assessment questionnaire -- educational lead capture | Assessment completion |
| `/insights` | Insights Hub | Content marketing index, SEO entry points | Article clicks, CTA to Builder |
| `/insights/:slug` | Insight Article | Individual content piece (12 articles) | Contextual CTAs to Builder/offers |
| `/insights/build-journal/remesa/:slug` | Build Journal Entry | Behind-the-scenes project documentation | CTA to Projects/Builder |
| `/terms` | Terms & Conditions | Legal page | None |
| `/success` | Success Confirmation | Post-submission thank you | None (terminal page) |

### Standalone Pages (Outside Layout -- No Nav/Footer)

| URL | Page | Purpose | Primary CTA |
|-----|------|---------|-------------|
| `/machinery-blueprint` | Machinery Blueprint | Visual process explanation (standalone experience) | None visible |
| `/marketing/restaurant-website` | Dutch Marketing LP | Dutch-language landing page for organic/social traffic | "Plan een gesprek" -> Contact |
| `/ads/restaurant-website` | English Ads LP | English ads landing page for paid traffic | Assessment CTA |
| `/ads/assessment` | Ads Assessment | Simplified assessment for ad traffic | Form submission |
| `/ads/contact` | Ads Contact | Contact form for ad traffic | Form submission |
| `/ads/success` | Ads Success | Post-submission for ads funnel | None (terminal page) |

---

## Navigation Structure

### Primary Navigation (Navbar)

**Desktop:** Logo (left) | Home | About | Offers | Projects | Contact | "Start Your Project" button (right)

**Mobile:** Hamburger menu -> full-screen overlay with same links + CTA button

**Behavior:**
- Navbar hides on scroll down, reappears on scroll up (threshold-based)
- Transparent on hero sections, solid on scroll
- Logo links to `/`
- "Start Your Project" button is the persistent conversion CTA in the nav

**Current observation:** The navbar links are: Home, About, Offers, Projects, Contact. Five items plus the CTA button. The Insights hub, Audit tool, Builder, and Assessment are NOT in the primary nav -- they are discoverable only through in-page links or the footer.

### Footer Navigation

The footer contains:
- **Company column:** About, Projects, Insights, Contact
- **Services column:** Offers (Essential, Performance, Multi-Location)
- **Tools column:** Website Audit, Project Builder, Restaurant Assessment
- **Legal:** Terms & Conditions, Privacy Policy
- **Social links:** Instagram, LinkedIn
- **Contact info:** Email, phone

### Persistent CTAs

- Navbar "Start Your Project" button (always visible on desktop, in mobile menu)
- Various in-page CTAs route to `/builder` or `/contact`

---

## Content Types and Relationships

### 1. Service Pages (Offers Cluster)
```
/offers (overview -- tier selector)
  ├── /offers/essential (cafes, small restaurants)
  ├── /offers/performance (full-service restaurants)
  └── /offers/multi-location (franchise/chain)
```
Each tier page cross-links to the others via a comparison section or "not the right fit?" prompt. All terminate at Builder or Contact.

### 2. Case Studies (Projects Cluster)
```
/projects (grid overview)
  ├── /projects/the-dog-house-bali
  ├── /projects/plaza-de-vogel
  ├── /projects/remesa
  ├── /projects/olympiana-creamery
  └── /projects/china-star-group
```
Case studies are referenced from the Home page (featured projects section), Offers pages (social proof), and Insights articles. Each case study links back to Builder.

### 3. Content Marketing (Insights Cluster)
```
/insights (hub -- article grid)
  ├── /insights/restaurant-performance-architecture
  ├── /insights/digital-menu-vs-pdf
  ├── /insights/aesthetic-architecture
  ├── /insights/cafe-architecture
  ├── /insights/ai-search-infrastructure
  ├── /insights/three-pillars-restaurant-architecture
  ├── /insights/google-ads-venue-architecture
  ├── /insights/essential-tier-value
  ├── /insights/performance-tier-value
  ├── /insights/systematic-speed
  ├── /insights/website-clarity
  ├── /insights/webflow-performance-architecture
  └── /insights/build-journal/remesa/:slug (journal sub-cluster)
```
Insight articles internally link to offer pages and case studies. Two articles (`essential-tier-value`, `performance-tier-value`) are sales-support content disguised as educational articles.

### 4. Conversion Tools
```
/builder (primary conversion -- multi-step configurator)
/audit (lead capture -- free value exchange)
/assessment (educational lead capture -- self-evaluation)
/contact (direct inquiry -- fallback conversion)
```
These four pages represent different conversion paths for different intent levels:
- **High intent:** Builder (ready to start)
- **Medium intent:** Contact (has questions)
- **Low intent:** Audit (wants free value), Assessment (exploring)

### 5. Paid Traffic Funnels (Standalone)
```
/ads/restaurant-website (landing page)
  ├── /ads/assessment (simplified conversion)
  ├── /ads/contact (direct contact)
  └── /ads/success (confirmation)

/marketing/restaurant-website (Dutch organic/social landing)
```
These operate as self-contained funnels with no nav -- visitors cannot escape to the main site. The ads pages have their own success page separate from the main `/success` page.

---

## Internal Linking Patterns

### Strong Internal Linking
- **Home -> Offers:** Clear tier presentation with links to each offer page
- **Home -> Projects:** Featured case studies with links to full case study pages
- **Offers -> Builder:** Every offer page terminates at the Builder
- **Case Studies -> Builder:** Every case study ends with a "Start Your Project" CTA
- **Navbar -> Builder:** Persistent "Start Your Project" button

### Weak Internal Linking
- **Insights -> Offers:** Some articles link to relevant offer pages, but not consistently
- **Insights -> Projects:** Minimal cross-linking to relevant case studies
- **Case Studies -> Related Case Studies:** No "related projects" section -- dead end after the CTA
- **Offers -> Case Studies:** Limited "see this in action" links to relevant projects
- **Assessment -> Offers:** Assessment results could route to recommended tiers but unclear if they do
- **Audit -> Offers:** Audit results could recommend a tier but unclear if they do

### Orphaned/Underlinked Pages
- **`/machinery-blueprint`:** No incoming links from the main site navigation or footer. Only accessible via direct URL. Purpose unclear from navigation perspective.
- **`/assessment`:** Not in primary nav. Reachable from footer "Tools" section and some in-page CTAs, but could be more prominent for low-intent visitors.
- **`/audit`:** Not in primary nav. Same discoverability issue as Assessment.
- **Build Journal entries:** Nested under `/insights/build-journal/remesa/` -- deeply buried. Only discoverable if a user navigates to a specific case study or the Insights hub links to them.

---

## User Flows

### Flow 1: "I Need a Restaurant Website" (High Intent -- Organic Search)

```
Google search ("restaurant website design")
  -> Home (or Insights article via SEO)
    -> Offers overview (self-select tier)
      -> Offer detail page (confirm fit + pricing)
        -> Builder (configure project)
          -> Success page
```

**Friction points:**
- 4 clicks from Home to Builder completion. The Offers overview is an intermediate step that could be shortened.
- The Builder is a multi-step form -- adds cognitive load. But this is intentional (qualifies leads).
- If entering via an Insight article, the path to Offers requires navigating back to the main nav.

**Current click count from Home to conversion:** 3-4 clicks (Home -> Offers -> Offer Detail -> Builder)

### Flow 2: "Is Vonzie Legit?" (Trust-Building -- Social/Referral Traffic)

```
Instagram/LinkedIn link or referral
  -> Home
    -> About (founder story, process, values)
      -> Projects (see the work)
        -> Individual case study (detailed proof)
          -> Builder or Contact
```

**Friction points:**
- 4-5 clicks from entry to conversion. This is acceptable for trust-seekers -- they need the journey.
- About page currently builds strong trust (founder story, philosophy, process explanation).
- No testimonials/reviews aggregation page -- social proof is scattered across case studies.

### Flow 3: "What Does This Cost?" (Price-Sensitive -- Direct Search)

```
Google search ("restaurant website cost")
  -> Home (or Insight article about pricing)
    -> Offers (looking for pricing)
      -> Offer detail page (pricing section)
        -> Builder (if price is acceptable)
```

**Friction points:**
- Pricing transparency on offer pages is critical. If prices are hidden or vague, this user bounces.
- No quick pricing comparison visible on the Offers overview -- must click into each tier.

### Flow 4: "I'm Just Exploring" (Low Intent -- Content Discovery)

```
Google search (informational query about restaurant websites)
  -> Insight article
    -> Related insight or Offers link within article
      -> Offers or Audit (free value exchange)
        -> Builder (later, after nurture)
```

**Friction points:**
- Insight articles need consistent CTAs to capture low-intent visitors (audit offer, assessment, newsletter).
- No email capture mechanism visible -- once a low-intent visitor leaves, there is no re-engagement path.
- Build journal entries are too buried to serve as effective content marketing entry points.

### Flow 5: Paid Traffic (Ads Funnel)

```
Google/Meta ad
  -> /ads/restaurant-website (landing page)
    -> /ads/assessment or /ads/contact
      -> /ads/success
```

**Friction points:**
- Self-contained funnel with no nav escape. This is intentional and correct for paid traffic.
- The Dutch marketing page (`/marketing/restaurant-website`) routes to the main `/contact` page, which breaks the standalone funnel pattern -- the visitor suddenly sees the full nav.

### Flow 6: Multi-Location/Enterprise (Consultative Sale)

```
Direct referral or search
  -> Home
    -> Offers -> Multi-Location tier
      -> Contact (enterprise inquiries bypass Builder)
```

**Friction points:**
- Multi-location page correctly routes to Contact instead of Builder (higher-touch sale).
- No dedicated enterprise/case study content for multi-location operators.
- The China Star Group case study could be prominently featured on the multi-location page but may not be.

---

## Content Requirements

### Content Assets Currently Present
- [x] Founder story and philosophy (About page)
- [x] Service tier descriptions with pricing structure (Offer pages)
- [x] 5 case studies with project details (Projects)
- [x] 12 insight articles (Insights)
- [x] Build journal entries (Insights sub-section)
- [x] Multi-step project configurator (Builder)
- [x] Website audit tool (Audit)
- [x] Restaurant self-assessment (Assessment)
- [x] Terms and conditions (Legal)
- [x] Contact form (Contact)

### Content Gaps
- [ ] Client testimonials/reviews page or section (social proof is scattered)
- [ ] FAQ page or section (common questions about process, pricing, timeline)
- [ ] Process/methodology page (how Vonzie works, step by step -- currently buried in About)
- [ ] Email capture for low-intent visitors (newsletter, resource download)
- [ ] Video content integration (process walkthrough, client testimonials)
- [ ] Results/metrics section in case studies (before/after performance data)

---

## Structural Recommendations

### Priority 1: Navigation Clarity

**R1.1 -- Add "Insights" to primary navigation.**
The Insights hub is the primary SEO entry point and content marketing engine, but it is hidden from the main nav. Visitors who land on an Insight article via search have no clear way to find more content without scrolling to the footer. Add "Insights" as a primary nav item, or create a dropdown under a "Resources" label that includes Insights, Audit, and Assessment.

**R1.2 -- Evaluate the Offers overview as a necessary intermediate step.**
Currently: Home -> Offers -> Offer Detail -> Builder (3 clicks). The Offers overview page primarily functions as a tier selector. If the three tiers were presented directly on the Home page (or the Offers page itself contained enough detail to eliminate the need for separate tier pages), one click could be removed. However, the individual tier pages contain substantial persuasion content, so the intermediate step may be justified. Recommendation: ensure the Offers overview communicates enough differentiation that users can confidently self-select without needing all three tier pages open.

**R1.3 -- Surface conversion tools (Audit, Assessment) more prominently.**
The Audit and Assessment tools are powerful lead capture mechanisms for low-intent visitors, but they are only discoverable through the footer "Tools" section and scattered in-page CTAs. Consider adding them to a "Resources" dropdown in the nav, or featuring them prominently in the Home page funnel as alternative CTAs for visitors not ready to start the Builder.

### Priority 2: Internal Linking Gaps

**R2.1 -- Add "Related Projects" sections to case study pages.**
Each case study currently ends with a Builder CTA but no cross-links to other case studies. A visitor who finishes reading one case study and is not yet ready to convert has nowhere to go except back to the Projects grid. Add a "Related Projects" section (2-3 cards) at the bottom of each case study, before the final CTA.

**R2.2 -- Standardize Insight article CTAs.**
Insight articles should consistently include: (a) a mid-article CTA relevant to the content (e.g., an article about cafe websites should link to the Essential tier), (b) a "Related Articles" section at the bottom, and (c) a terminal CTA to the Builder or Audit tool. Currently, CTA placement appears inconsistent across articles.

**R2.3 -- Cross-link Offers and Projects.**
Each offer tier page should feature 1-2 case studies of that tier in action. The Essential page should showcase The Dog House Bali or similar small-venue builds. The Performance page should showcase full-service restaurant builds. The Multi-Location page should prominently feature China Star Group.

**R2.4 -- Fix the Dutch marketing page funnel break.**
`/marketing/restaurant-website` routes visitors to the main `/contact` page, which includes the full site navigation. This breaks the standalone funnel pattern. Either create a `/marketing/contact` page (like the ads funnel has `/ads/contact`) or use query parameters to suppress the nav when coming from the marketing page.

### Priority 3: Content Structure

**R3.1 -- Create a consolidated social proof section or page.**
Testimonials, review snippets, and client results are currently scattered across case study pages. Either (a) create a dedicated "/reviews" or "/results" page aggregating all social proof, or (b) add a persistent "What Clients Say" section to the Home page, Offers overview, and About page. For a service business, concentrated social proof dramatically impacts conversion.

**R3.2 -- Add FAQ content to Offers pages or as a standalone section.**
Common objections (timeline, process, what's included, what happens after launch, pricing details) should be addressed in a FAQ format. This can live as accordion sections at the bottom of each offer tier page, or as a standalone `/faq` page linked from the footer. FAQ content also serves as an SEO opportunity for long-tail queries.

**R3.3 -- Elevate the process/methodology explanation.**
Vonzie's build process (the "machinery" concept referenced in the brand guidelines and the `/machinery-blueprint` page) is a key differentiator. Currently the process explanation is fragmented across the About page, individual offer pages, and the standalone Blueprint page. Consider making the process explanation a prominent section on the Home page, and either integrating `/machinery-blueprint` into the main site navigation or absorbing its content into the About or Offers pages.

**R3.4 -- Clarify the purpose of `/machinery-blueprint`.**
This standalone page has no incoming links from the main navigation or footer. It exists outside the Layout (no nav/footer). If it is meant for sharing in sales conversations (a "leave-behind" link), document that intent. If it should be discoverable by site visitors, add it to the navigation. If it is deprecated, remove it.

### Priority 4: Conversion Funnel Optimization

**R4.1 -- Implement tiered CTAs based on visitor intent level.**
The current site has one primary CTA pattern ("Start Your Project" -> Builder). This works for high-intent visitors but loses low-intent ones. Every major page should offer three CTA tiers:
- **High intent:** "Start Your Project" (-> Builder)
- **Medium intent:** "Get a Free Audit" (-> Audit) or "Talk to Us" (-> Contact)
- **Low intent:** "Take the Assessment" (-> Assessment) or email capture

**R4.2 -- Add an email capture mechanism.**
There is no newsletter signup, downloadable resource, or other email capture visible on the site. For content marketing to work as a nurture funnel, Vonzie needs a way to re-engage visitors who read Insights content but are not ready to convert. Add email capture to the Insights hub and individual articles.

**R4.3 -- Review Assessment -> Offer routing.**
The Restaurant Assessment should, upon completion, recommend a specific offer tier based on the user's answers. This creates a natural bridge from low-intent exploration to offer consideration. Verify that this routing exists and is clear.

**R4.4 -- Add micro-conversions to case study pages.**
Case studies are trust-building content, but they currently only offer one exit: the Builder CTA. Add secondary micro-conversions: "Get a free audit of your current site" or "See pricing for a similar build" that route to the Audit tool or relevant Offer page.

### Priority 5: Mobile-Specific Concerns

**R5.1 -- Verify Builder usability on mobile.**
The Builder is a multi-step configurator that likely involves form inputs, selections, and possibly file uploads. This is the primary conversion tool. Ensure the mobile experience is frictionless -- large tap targets, progress indication, and the ability to save progress.

**R5.2 -- Ensure phone number is tappable.**
Restaurant owners researching on mobile may want to call directly. The Contact page and footer should have the phone number as a `tel:` link. Verify this exists.

**R5.3 -- Review scroll-to-CTA distances on mobile.**
On pages with long content (case studies, insight articles, offer detail pages), the primary CTA may be far below the fold on mobile. Consider adding sticky bottom CTAs or mid-content CTA breaks on longer pages.
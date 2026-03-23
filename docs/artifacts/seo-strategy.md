# SEO and Findability Strategy
**Phase:** 2
**Agent:** findability-expert
**Date:** 2026-03-22
**Status:** draft

---

## Executive Summary

Vonzie Studio is a restaurant-specialist website agency competing against well-funded platforms (BentoBox, Owner.com), niche agencies (FlavorPlate, Happy Diners, Restaurant Web Design), and generalist agencies with restaurant verticals (WebFX, LYFE Marketing). The site runs as a Vite+React SPA with React Router -- the single biggest SEO liability. This strategy addresses that technical constraint while building a content and structured data foundation that makes the business discoverable across Google, AI search engines (ChatGPT, Perplexity, Gemini), and voice assistants.

**Top 3 priorities by impact:**
1. **Pre-rendering** -- Without it, 21 pages are invisible to most crawlers. (Impact: Critical / Effort: Medium)
2. **Structured data overhaul** -- Current schema is minimal and inconsistent. Full Organization, Service, Article, FAQ, and BreadcrumbList schemas unlock rich results and LLM entity recognition. (Impact: High / Effort: Medium)
3. **Content depth on insight articles** -- 12 articles exist but most need updating (dated 2024), internal linking enrichment, and FAQ sections to capture long-tail and question-based queries. (Impact: High / Effort: Medium)

---

## 1. Technical SEO Audit

### 1.1 SPA Rendering Limitations (CRITICAL)

**Current state:** The site is a client-side rendered Vite+React SPA. All routing is handled by React Router (`BrowserRouter`). Pages are lazy-loaded via `React.lazy()`. The `<SEO>` component uses `react-helmet-async` to inject per-page meta tags at runtime.

**Problem:** While Googlebot can render JavaScript (it runs an evergreen Chromium instance), rendering is a two-phase process: crawl, then render queue. JavaScript-rendered content enters a delayed indexing pipeline. More critically:
- Bing, Yandex, and DuckDuckGo have limited or no JS rendering capability
- ChatGPT (via Bing index), Perplexity, and other LLM crawlers typically parse static HTML
- Social media crawlers (Facebook, Twitter, LinkedIn) do NOT execute JavaScript -- all og:meta tags injected by react-helmet-async are invisible to share previews
- Googlebot's rendering has a crawl budget cost -- each page consumes 2x the budget of a static page

**Recommendation: Implement pre-rendering** (Impact: Critical / Effort: Medium)

Two viable approaches for a Vite+React SPA:

**Option A: `vite-plugin-prerender` (Recommended)**
- Build-time pre-rendering via Puppeteer
- Generates static HTML for each route at build time
- Zero runtime overhead, zero infrastructure change
- Works with existing React Router setup
- All meta tags, structured data, and content baked into HTML

**Option B: `prerender.io` service**
- Cloud-based pre-rendering middleware
- Detects bot user agents and serves pre-rendered HTML
- Requires ongoing subscription ($15-99/mo)
- Better for sites with frequent content changes (not the case here since articles are hardcoded)

**Decision: Option A.** Articles are hardcoded in source, so build-time pre-rendering is sufficient and free.

### 1.2 Sitemap.xml (MISSING)

**Current state:** No `sitemap.xml` exists in `public/`.

**Recommendation:** Generate a static `sitemap.xml` at build time and place it in `public/`.

```xml
<?xml version=\"1.0\" encoding=\"UTF-8\"?>
<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">
  <url>
    <loc>https://vonziestudio.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/offers</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/offers/small</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/offers/performance</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/offers/enterprise</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/boost-restaurant-revenue</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/website-as-salesperson</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/customer-journey-mapping</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/essential-pages</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/seo-visibility</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/brand-identity-online</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/mobile-optimization</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/menu-engineering</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/online-ordering</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/social-media-integration</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/local-seo</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/insights/website-analytics</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://vonziestudio.com/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
```

**Note:** Exclude `/privacy` and `/terms` from the sitemap (low SEO value, legal pages). Submit the sitemap to Google Search Console and Bing Webmaster Tools after deployment.

### 1.3 Robots.txt (MISSING)

**Current state:** No `robots.txt` exists.

**Recommendation:** Create `public/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /privacy
Disallow: /terms

Sitemap: https://vonziestudio.com/sitemap.xml
```

### 1.4 Canonical URLs

**Current state:** The `<SEO>` component supports canonical URLs via the `canonical` prop, constructing `https://vonziestudio.com{canonical}`. Most pages pass a canonical prop.

**Issues found:**
- The canonical URL pattern does NOT include trailing slashes, which is correct -- maintain this
- Verify that the hosting platform (Netlify/Vercel) does not add trailing slashes or create duplicate URL patterns
- Add a `_redirects` file (Netlify) or equivalent to enforce consistent URL format

**Recommendation:** Add to `public/_redirects`:
```
/* /index.html 200
```

And configure hosting to strip trailing slashes (Netlify does this by default with `pretty_urls = false` in `netlify.toml`).

### 1.5 Page Speed Considerations

**Current state:** The SPA uses `React.lazy()` for code splitting, which is good. Font loading uses Google Fonts via CDN with `preconnect`. The bundle includes Framer Motion.

**Issues:**
- Google Fonts CSS blocks rendering (render-blocking resource)
- Framer Motion adds ~30KB gzipped to the JS bundle
- No image optimization strategy (placeholder gradients used instead of real images currently)
- No `<link rel=\"preload\">` for critical assets

**Recommendations:**
- Add `&display=swap` to the Google Fonts URL (already present, confirmed)
- Add `<link rel=\"preload\" as=\"style\" href=\"...fonts...\">` for the font CSS
- When real images are added, use `loading=\"lazy\"` on below-fold images and explicit `width`/`height` attributes for CLS prevention
- Consider self-hosting fonts via `@fontsource` packages to eliminate the Google Fonts render-blocking request
- Add a `<link rel=\"preload\">` for the hero section's critical JS chunk

### 1.6 Mobile-First Indexing

**Current state:** The site uses Tailwind CSS responsive utilities (`md:`, `lg:` prefixes), indicating mobile-first design approach. The viewport meta tag is correctly set.

**Status:** PASS. No issues detected. The responsive implementation follows mobile-first conventions.

### 1.7 Core Web Vitals Targets

| Metric | Target | Risk Area |
|--------|--------|-----------|
| LCP (Largest Contentful Paint) | < 2.5s | Hero section text render depends on font load + JS hydration |
| FID/INP (Interaction to Next Paint) | < 200ms | Low risk -- minimal interactivity on initial load |
| CLS (Cumulative Layout Shift) | < 0.1 | Font swap could cause shift; lazy-loaded images without dimensions will cause shift |

### 1.8 index.html Head Audit

**Issues found in `index.html`:**
- Font loaded: Space Grotesk, Inter, JetBrains Mono -- but brand guidelines specify Clash Display (display), General Sans (body), JetBrains Mono (accent). **The fonts in index.html don't match the brand guidelines.** Space Grotesk and Inter are being loaded but Clash Display and General Sans are the specified fonts.
- No `<meta name=\"theme-color\">` tag
- No `<link rel=\"apple-touch-icon\">` tag
- No `manifest.json` for PWA
- Missing `<meta name=\"author\">`
- Missing `<link rel=\"alternate\" hreflang=\"en\" href=\"...\">` (optional, but good for international targeting)

**Recommendations:**
- Align font imports with actual brand fonts being used
- Add `<meta name=\"theme-color\" content=\"#1A1A1A\">`
- Add `<link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\">`
- Add `<meta name=\"author\" content=\"Vonzie Studio\">`
- Create and link a `manifest.json` for basic PWA metadata

---

## 2. Keyword Map

### 2.1 Primary Keywords

| Keyword | Monthly Search Volume (est.) | Intent | Target Page | Priority | Current Ranking |
|---------|------------------------------|--------|-------------|----------|-----------------|
| restaurant website design | 1,600-2,400 | Transactional | Home | HIGH | Unknown (new site) |
| restaurant web design agency | 400-800 | Transactional | Home | HIGH | Unknown |
| restaurant website cost | 800-1,200 | Informational/Transactional | Offers Hub | HIGH | Unknown |
| restaurant website builder | 2,000-3,000 | Transactional | Home (differentiate vs builders) | MEDIUM | Unknown |
| restaurant SEO | 1,200-1,800 | Informational | /insights/seo-visibility | HIGH | Unknown |
| restaurant online ordering website | 600-1,000 | Transactional | /insights/online-ordering | MEDIUM | Unknown |

### 2.2 Long-Tail Keywords

| Keyword | Monthly Search Volume (est.) | Intent | Target Page | Priority |
|---------|------------------------------|--------|-------------|----------|
| custom restaurant website design | 200-400 | Transactional | /offers/small | HIGH |
| restaurant website design cost europe | 50-150 | Transactional | /offers | HIGH |
| how to build a restaurant website | 600-900 | Informational | /insights/essential-pages | MEDIUM |
| restaurant menu website design | 300-500 | Transactional | /insights/menu-engineering | MEDIUM |
| restaurant website conversion optimization | 100-200 | Informational | /insights/boost-restaurant-revenue | MEDIUM |
| mobile website for restaurant | 400-600 | Informational | /insights/mobile-optimization | MEDIUM |
| local SEO for restaurants | 500-800 | Informational | /insights/local-seo | HIGH |
| restaurant website analytics tracking | 100-200 | Informational | /insights/website-analytics | LOW |
| restaurant brand identity design | 200-400 | Informational | /insights/brand-identity-online | MEDIUM |
| restaurant customer journey | 100-200 | Informational | /insights/customer-journey-mapping | LOW |
| social media integration restaurant website | 200-300 | Informational | /insights/social-media-integration | LOW |
| restaurant website for multiple locations | 100-200 | Transactional | /offers/enterprise | MEDIUM |
| restaurant web design Netherlands | 50-100 | Transactional | Home / About | HIGH |
| hospitality website specialist | 50-100 | Transactional | Home | HIGH |
| restaurant digital marketing agency | 400-600 | Transactional | Home (secondary) | MEDIUM |

### 2.3 Question-Based Queries (Critical for LLM Search)

These are the exact queries people type into ChatGPT, Perplexity, and Google's \"People Also Ask\":

| Question | Target Page | Content Action Required |
|----------|-------------|------------------------|
| How much does a restaurant website cost? | /offers | Ensure pricing is visible, clear, in plain text (not just in component props) |
| What pages should a restaurant website have? | /insights/essential-pages | Article exists -- ensure it comprehensively answers this |
| How do I get my restaurant to show up on Google? | /insights/local-seo | Article exists -- add step-by-step actionable content |
| Should I use a website builder or hire an agency for my restaurant? | NEW ARTICLE NEEDED | Compare DIY vs agency with honest assessment |
| What is restaurant menu engineering? | /insights/menu-engineering | Article exists -- ensure it defines the concept clearly |
| How long does it take to build a restaurant website? | /offers/small FAQ | FAQ exists -- ensure it's in plain HTML, not just accordion JS |
| What is a good restaurant website? | NEW ARTICLE NEEDED | Showcase examples and criteria |
| How to increase restaurant reservations online? | /insights/boost-restaurant-revenue | Article exists -- add specific reservation-optimization section |
| Do restaurants need SEO? | /insights/seo-visibility | Article exists -- add ROI data |
| How to integrate online ordering into a restaurant website? | /insights/online-ordering | Article exists |

---

## 3. On-Page SEO: Per-Page Optimization

### 3.1 Home (`/`)

**Current title:** \"Restaurant Website Agency | Vonzie Studio\" (via SEO component)
**Current description:** \"Vonzie Studio builds conversion-driven websites exclusively for restaurants. From single-location bistros to multi-unit groups, we create digital experiences that fill tables.\"

**Recommended title:** `Restaurant Website Design Agency | Vonzie Studio` (52 chars)
**Recommended description:** `We build conversion-driven websites exclusively for restaurants. Custom designs from EUR 2,500 that drive reservations, orders, and revenue. Based in the Netherlands, serving Europe.` (159 chars)
**H1:** \"Your restaurant deserves a website that fills tables\" (current -- GOOD, keep it)
**Target primary keyword:** restaurant website design agency
**Target secondary keywords:** restaurant web design, hospitality website agency, restaurant digital experience

**Content gaps:**
- No explicit mention of geographic service area in visible copy (only in schema)
- The entity statement is buried in schema JSON -- add a clear, factual paragraph visible on the page
- Missing \"as seen in\" or client logo strip for entity authority
- No explicit list of services in crawlable text (currently only in React component data)

**Internal linking opportunities:**
- Hero CTA links to /offers (GOOD)
- Featured insights link to articles (GOOD)
- Add contextual text links within Problem-Solution section to relevant insight articles
- Add a link to /about within the social proof section

### 3.2 About (`/about`)

**Current title:** \"About Us -- Restaurant Website Specialists | Vonzie Studio\"
**Current description:** \"Learn why Vonzie Studio focuses exclusively on restaurants. Our deep hospitality expertise means every website we build is designed to fill tables, not just look pretty.\"

**Recommended title:** `About Vonzie Studio -- Restaurant Website Specialists` (53 chars)
**Recommended description:** `Founded in the Netherlands, Vonzie Studio builds websites exclusively for restaurants. 5+ years of hospitality expertise, custom web design from EUR 2,500 across Europe.` (158 chars)
**H1:** \"Why restaurants? Because we get it.\" (current -- GOOD)
**Target primary keyword:** restaurant website specialist
**Target secondary keywords:** hospitality web design agency, restaurant digital agency Netherlands

**Content gaps:**
- Founder name (Giovanni Vons) is only in schema, not in visible copy -- LLMs and Google need this in crawlable text
- No mention of specific technologies or capabilities
- No case study references or portfolio examples
- The \"5+ years in hospitality\" claim on the home page should be reinforced here with specific background

**Internal linking opportunities:**
- Process section should link to individual offer tier pages at each step
- Philosophy principles should link to relevant insight articles (e.g., \"Performance is not optional\" links to /insights/mobile-optimization)

### 3.3 Offers Hub (`/offers`)

**Current title:** \"Restaurant Website Packages & Pricing | Vonzie Studio\"
**Current description:** \"Choose the right website package for your restaurant. From essential single-location sites to enterprise multi-unit platforms. Transparent pricing, hospitality expertise.\"

**Recommended title:** `Restaurant Website Packages & Pricing | From EUR 2,500` (55 chars)
**Recommended description:** `Three restaurant website packages: Essential (EUR 2,500), Performance (EUR 6,500), and Enterprise (custom). Custom designs, hospitality expertise, conversion-focused.` (155 chars)
**H1:** \"Find your perfect fit\" (current -- too generic for SEO)
**Recommended H1:** \"Restaurant Website Packages & Pricing\"
**Target primary keyword:** restaurant website cost
**Target secondary keywords:** restaurant website pricing, restaurant web design packages, how much does a restaurant website cost

**Content gaps:**
- Prices are inside React component data but the pre-rendered HTML should make these crawlable
- Missing a comparison table in semantic HTML (currently rendered via React map)
- No anchor links for each tier to improve in-page navigation
- Missing \"starting from EUR 2,500\" in a visible, crawlable heading or paragraph

**Internal linking opportunities:**
- Each tier card links to its detail page (GOOD)
- Decision helper scenarios should include links to relevant insight articles
- Add \"See our process\" link to /about

### 3.4 Essential Offer (`/offers/small`)

**Current title:** \"Essential Restaurant Website -- From EUR 2,500 | Vonzie Studio\"
**Current description:** \"A professional, custom-designed restaurant website for single-location restaurants. 5-7 pages, mobile-first design, menu integration, and basic SEO. Starting from EUR 2,500.\"

**Status:** Title and description are GOOD. Well-optimized.
**H1:** \"Your digital foundation\" (too vague for SEO)
**Recommended H1:** \"Essential Restaurant Website -- From EUR 2,500\"
**Target primary keyword:** restaurant website design cost
**Target secondary keywords:** custom restaurant website, small restaurant website, restaurant website EUR 2500

**Internal linking opportunities:**
- FAQ answers should link to relevant insight articles (e.g., \"Is the website SEO-friendly?\" answer should link to /insights/seo-visibility)
- \"You might need Performance if\" section should link to /offers/performance
- Add related insights section at the bottom (exists in wireframe, verify implementation)

### 3.5 Performance Offer (`/offers/performance`)

**Recommended title:** `Performance Restaurant Website -- From EUR 6,500 | Vonzie Studio` (60 chars)
**Recommended description:** `Conversion-optimized restaurant website with ongoing strategy. A/B testing, advanced SEO, online ordering integration, and monthly analytics. From EUR 6,500.` (153 chars)
**H1 recommendation:** \"Performance Restaurant Website -- Growth Engine\"
**Target primary keyword:** restaurant conversion optimization
**Target secondary keywords:** restaurant website strategy, restaurant online ordering website, restaurant growth

### 3.6 Enterprise Offer (`/offers/enterprise`)

**Recommended title:** `Enterprise Restaurant Website -- Multi-Location Platform | Vonzie Studio` (68 chars -- trim to 60)
**Revised title:** `Enterprise Restaurant Website for Groups | Vonzie Studio` (56 chars)
**Recommended description:** `Multi-location restaurant websites with custom integrations, centralized content management, dedicated strategy, and 24/7 support. Built for restaurant groups.` (156 chars)
**H1 recommendation:** \"Enterprise Restaurant Website Platform\"
**Target primary keyword:** multi-location restaurant website
**Target secondary keywords:** restaurant group website, enterprise hospitality website

### 3.7 Insights Hub (`/insights`)

**Current title:** \"Restaurant Website Insights & Strategy | Vonzie Studio\"
**Current description:** \"Expert insights on restaurant website design, digital strategy, SEO, and conversion optimization. Practical advice for restaurant owners who want their website to drive revenue.\"

**Status:** GOOD. Well-targeted.
**H1:** \"Knowledge that fills tables\" (brand-voice, not SEO-optimized)
**Recommended H1:** \"Restaurant Website Insights & Strategy\"
**Target primary keyword:** restaurant website tips
**Target secondary keywords:** restaurant digital strategy, restaurant marketing blog

### 3.8 Individual Insight Articles

Each of the 12 articles needs the following SEO structure. I have documented the most impactful ones:

#### /insights/boost-restaurant-revenue
**Recommended title:** `How a Professional Website Boosts Restaurant Revenue` (52 chars)
**Recommended description:** `Discover how strategic restaurant website design drives reservations, increases order values, and reduces third-party commission fees. Data-backed insights.` (152 chars)
**Target keyword:** restaurant website ROI
**Secondary:** restaurant revenue website, professional restaurant website benefits

#### /insights/local-seo
**Recommended title:** `Local SEO for Restaurants -- The Complete Guide` (47 chars)
**Recommended description:** `Dominate local search results with this restaurant local SEO playbook. Google Business Profile optimization, citations, reviews, and map pack strategies.` (151 chars)
**Target keyword:** local SEO for restaurants (500-800 searches/mo)
**Secondary:** restaurant Google ranking, restaurant map pack, restaurant Google Business Profile

#### /insights/seo-visibility
**Recommended title:** `Restaurant SEO -- Getting Found by Hungry Diners` (49 chars)
**Recommended description:** `A practical restaurant SEO guide covering on-page optimization, structured data, mobile performance, and Google Business Profile setup. No jargon, just results.` (157 chars)
**Target keyword:** restaurant SEO (1,200-1,800 searches/mo)
**Secondary:** restaurant search engine optimization, how to rank restaurant on Google

#### /insights/menu-engineering
**Recommended title:** `Digital Menu Engineering -- From PDF to Profit` (46 chars)
**Recommended description:** `Stop losing customers to PDF menus. Learn how interactive digital menus increase restaurant orders and average ticket size with strategic menu engineering.` (153 chars)
**Target keyword:** restaurant menu engineering (300-500 searches/mo)
**Secondary:** digital menu design, restaurant menu website, interactive restaurant menu

#### /insights/essential-pages
**Recommended title:** `Essential Pages Every Restaurant Website Needs` (47 chars)
**Recommended description:** `The 7 must-have pages for any restaurant website. From your homepage to your menu, contact, and about page -- what to include and why each page matters.` (149 chars)
**Target keyword:** restaurant website pages (200-400 searches/mo)
**Secondary:** what pages does a restaurant website need, restaurant website structure

#### /insights/mobile-optimization
**Recommended title:** `Mobile Restaurant Websites -- Why Speed Kills or Converts` (57 chars)
**Recommended description:** `75% of restaurant searches happen on mobile. Learn mobile optimization techniques that reduce bounce rates and increase reservations for your restaurant.` (151 chars)
**Target keyword:** mobile restaurant website (400-600 searches/mo)
**Secondary:** restaurant mobile optimization, restaurant website speed

#### /insights/online-ordering
**Recommended title:** `Online Ordering for Restaurants -- A Complete Guide` (51 chars)
**Recommended description:** `How to integrate online ordering into your restaurant website without paying 15-30% commission. Platform comparison, setup guide, and cost analysis.` (147 chars)
**Target keyword:** restaurant online ordering website (600-1,000 searches/mo)
**Secondary:** restaurant ordering integration, commission-free restaurant ordering

### 3.9 Contact (`/contact`)

**Recommended title:** `Contact Vonzie Studio -- Restaurant Website Inquiry` (52 chars)
**Recommended description:** `Get in touch about your restaurant website project. Free consultation, response within 24 hours. Based in the Netherlands, serving restaurants across Europe.` (155 chars)
**H1 recommendation:** \"Let's Build Something Together\" (current -- acceptable, brand voice)
**Target primary keyword:** restaurant website agency contact
**Note:** Contact pages rarely rank for competitive terms, but they must have proper schema (see Section 6)

---

## 4. Content Strategy

### 4.1 Pillar-Cluster Model

The 12 existing insight articles naturally form 4 content clusters aligned with the brand guidelines' content pillars:

**Pillar 1: Restaurant Digital Strategy** (Hub: /insights)
- /insights/boost-restaurant-revenue (pillar article)
- /insights/website-as-salesperson (cluster)
- /insights/customer-journey-mapping (cluster)
- /insights/website-analytics (cluster)

**Pillar 2: Design & Conversion** (Hub: /insights)
- /insights/essential-pages (pillar article)
- /insights/brand-identity-online (cluster)
- /insights/mobile-optimization (cluster)
- /insights/menu-engineering (cluster)

**Pillar 3: Restaurant SEO & Visibility** (Hub: /insights)
- /insights/seo-visibility (pillar article)
- /insights/local-seo (cluster)

**Pillar 4: Technology & Integration** (Hub: /insights)
- /insights/online-ordering (pillar article)
- /insights/social-media-integration (cluster)

### 4.2 Content Gaps -- New Articles to Create

These topics represent significant search volume that the current 12 articles do not cover:

| Priority | Topic | Target Keyword | Est. Volume | Rationale |
|----------|-------|---------------|-------------|-----------|
| HIGH | \"Restaurant Website Builder vs Custom Agency: Which Is Right for You?\" | restaurant website builder vs agency | 200-400 | Directly addresses the buying decision. Positions Vonzie against BentoBox, Owner.com, Squarespace |
| HIGH | \"10 Best Restaurant Website Examples (And Why They Work)\" | best restaurant website examples | 1,000-1,500 | Massive search volume, establishes authority, opportunity to showcase work |
| HIGH | \"Restaurant Website Design Trends 2026\" | restaurant website trends 2026 | 300-500 | Fresh content signal, positions as thought leader |
| MEDIUM | \"Restaurant Photography for Websites: A Complete Guide\" | restaurant food photography website | 200-400 | Addresses a real pain point for restaurant owners |
| MEDIUM | \"How to Write Restaurant Website Copy That Converts\" | restaurant website copywriting | 100-200 | Practical guide, natural internal link to services |
| MEDIUM | \"Restaurant Website Accessibility (ADA/WCAG Compliance)\" | restaurant website accessibility | 100-200 | Underserved topic, demonstrates expertise |
| MEDIUM | \"Restaurant Website Redesign: When and How to Do It\" | restaurant website redesign | 200-400 | Directly targets potential clients with existing sites |
| LOW | \"Restaurant Website Security: Protecting Customer Data\" | restaurant website security | 50-100 | Trust-building content |
| LOW | \"QR Code Menus vs Website Menus: The Full Comparison\" | QR code menu vs website | 200-300 | Timely topic post-COVID |

### 4.3 Content Calendar (Next 6 Months)

| Month | Article | Keyword Target | Cluster |
|-------|---------|---------------|---------|
| Month 1 | Restaurant Website Builder vs Custom Agency | restaurant website builder vs agency | Strategy |
| Month 2 | 10 Best Restaurant Website Examples | best restaurant website examples | Design |
| Month 2 | Update all 12 existing articles with 2026 dates and fresh data | -- | All |
| Month 3 | Restaurant Website Design Trends 2026 | restaurant website trends | Design |
| Month 4 | Restaurant Photography for Websites | restaurant food photography | Design |
| Month 5 | Restaurant Website Redesign Guide | restaurant website redesign | Strategy |
| Month 6 | Restaurant Website Copy That Converts | restaurant website copywriting | Strategy |

### 4.4 Article Freshness

**Issue:** All 12 existing articles are dated between July and October 2024. Google and LLMs both weight content freshness as a ranking signal, especially for \"best of\" and \"guide\" content.

**Action:** Update all article dates to 2026 after a content review pass. Add \"Last updated: March 2026\" visible on each article. Update any statistics, tool recommendations, or pricing references.

---

## 5. LLM / AI Search Optimization

### 5.1 Entity Statement

This is the factual, unambiguous paragraph that should appear in both schema markup AND visible copy (on the About page or footer). LLMs extract entity definitions from clear, encyclopedic text.

> **Vonzie Studio** is a website design agency based in the Netherlands that builds custom websites exclusively for restaurants. Founded by Giovanni Vons, the agency serves independent restaurants, restaurant groups, and hospitality brands across Europe. Services include custom restaurant website design (from EUR 2,500), conversion optimization, restaurant SEO, online ordering integration, and digital strategy. The agency offers three service tiers: Essential for single-location restaurants, Performance for growth-focused restaurants, and Enterprise for multi-location restaurant groups.

This paragraph must appear:
1. In the Organization schema `description` field
2. In visible text on the About page (first or second paragraph)
3. In a condensed form in the site footer
4. In the Google Business Profile description

### 5.2 Structured Content Patterns for AI

LLMs prefer content that is:
- **Definitional:** \"What is [X]?\" answered clearly in the first paragraph of relevant articles
- **Listicle-structured:** Numbered steps, bulleted lists, clear hierarchies
- **Factual and specific:** Numbers, prices, timelines, locations rather than vague marketing language
- **Self-contained:** Each section can stand alone as an answer to a specific question

**Action items for each insight article:**
- Start with a clear definition or answer to the implied question
- Include a TL;DR or key takeaways section at the top
- Use `<h2>` and `<h3>` tags that are complete questions or statements (not clever/vague)
- Include specific data points (percentages, prices, timelines)
- End each article with a clear \"Next Steps\" or \"How We Help\" section

### 5.3 FAQ Content for LLM Extraction

The following FAQ pairs should be implemented across the site with FAQ schema. LLMs frequently extract FAQ content when answering questions about businesses.

**Site-wide FAQs (Home page):**
Already implemented -- current 4 FAQs are good. Add these:

5. \"How much does a Vonzie Studio restaurant website cost?\"
Answer: \"Vonzie Studio offers three pricing tiers: Essential starts at EUR 2,500 for a 5-7 page custom restaurant website, Performance starts at EUR 6,500 for a conversion-optimized site with ongoing strategy, and Enterprise pricing is custom for multi-location restaurant groups.\"

6. \"Where is Vonzie Studio based and what areas do you serve?\"
Answer: \"Vonzie Studio is based in the Netherlands and serves restaurants across Europe and beyond. Our process is fully remote, and we have experience building multilingual restaurant websites for international brands.\"

**Per-offer-page FAQs:** Already well-implemented on /offers/small. Ensure /offers/performance and /offers/enterprise have equal FAQ depth (6+ questions each).

### 5.4 Knowledge Graph Signals

To establish Vonzie Studio as a recognized entity in Google's Knowledge Graph and LLM training data:

1. **Google Business Profile** -- Create and fully optimize (see Section 6.1)
2. **Wikipedia/Wikidata** -- Not applicable yet (need more notability)
3. **Crunchbase profile** -- Create a free profile with accurate business data
4. **LinkedIn Company Page** -- Already listed in schema sameAs. Ensure description matches entity statement.
5. **Agency directory listings** -- Submit to DesignRush, Clutch, UpCity, GoodFirms, The Manifest with consistent NAP
6. **Industry directories** -- Submit to hospitality-specific directories (Hospitality Net, Restaurant Business Online partner directory)
7. **Social profiles** -- Add Twitter/X, Instagram (if they exist) to schema sameAs array
8. **Consistent NAP** -- Name, Address, Phone must be identical everywhere:
   - Name: \"Vonzie Studio\"
   - Address: [Full Netherlands address -- needs to be provided by client]
   - Phone: [Business phone -- needs to be provided by client]
   - Email: hello@vonziestudio.com

### 5.5 AI Search Monitoring Protocol

Monthly check (takes 15 minutes):
1. Ask ChatGPT: \"What agencies specialize in restaurant website design?\"
2. Ask Perplexity: \"Best restaurant website design agency in Europe\"
3. Ask Gemini: \"Who builds custom websites for restaurants?\"
4. Ask ChatGPT: \"How much does a restaurant website cost?\"
5. Check Google AI Overview for \"restaurant website design agency\"
6. Track whether Vonzie Studio appears in any responses
7. Note which competitors appear and what content they reference
8. Document results in a tracking spreadsheet

---

## 6. Structured Data Implementation

### 6.1 Organization Schema (Home page -- REPLACE current)

The current Organization schema is minimal. Replace with this comprehensive version:

```json
{
  \"@context\": \"https://schema.org\",
  \"@type\": \"ProfessionalService\",
  \"@id\": \"https://vonziestudio.com/#organization\",
  \"name\": \"Vonzie Studio\",
  \"alternateName\": \"Vonzie\",
  \"url\": \"https://vonziestudio.com\",
  \"logo\": {
    \"@type\": \"ImageObject\",
    \"url\": \"https://vonziestudio.com/logo.svg\",
    \"width\": 200,
    \"height\": 60
  },
  \"image\": \"https://vonziestudio.com/og-image.jpg\",
  \"description\": \"Vonzie Studio is a website design agency based in the Netherlands that builds custom websites exclusively for restaurants. Services include custom restaurant website design, conversion optimization, restaurant SEO, online ordering integration, and digital strategy.\",
  \"foundingDate\": \"2019\",
  \"founder\": {
    \"@type\": \"Person\",
    \"name\": \"Giovanni Vons\"
  },
  \"address\": {
    \"@type\": \"PostalAddress\",
    \"addressCountry\": \"NL\",
    \"addressLocality\": \"Netherlands\"
  },
  \"areaServed\": [
    {
      \"@type\": \"Place\",
      \"name\": \"Europe\"
    },
    {
      \"@type\": \"Country\",
      \"name\": \"Netherlands\"
    }
  ],
  \"knowsAbout\": [
    \"Restaurant Website Design\",
    \"Hospitality Digital Strategy\",
    \"Restaurant Conversion Optimization\",
    \"Restaurant SEO\",
    \"Digital Menu Engineering\",
    \"Online Ordering Integration\",
    \"Restaurant Brand Identity\",
    \"Multi-location Restaurant Websites\"
  ],
  \"sameAs\": [
    \"https://www.linkedin.com/company/vonzie-studio\"
  ],
  \"contactPoint\": {
    \"@type\": \"ContactPoint\",
    \"contactType\": \"sales\",
    \"email\": \"hello@vonziestudio.com\",
    \"availableLanguage\": [\"English\", \"Dutch\"]
  },
  \"priceRange\": \"EUR 2,500 - EUR 15,000+\",
  \"serviceType\": \"Restaurant Website Design\",
  \"hasOfferCatalog\": {
    \"@type\": \"OfferCatalog\",
    \"name\": \"Restaurant Website Packages\",
    \"itemListElement\": [
      {
        \"@type\": \"Offer\",
        \"name\": \"Essential Restaurant Website\",
        \"description\": \"Custom-designed 5-7 page restaurant website with mobile-first design, menu integration, and basic SEO. For single-location restaurants.\",
        \"price\": \"2500\",
        \"priceCurrency\": \"EUR\",
        \"url\": \"https://vonziestudio.com/offers/small\"
      },
      {
        \"@type\": \"Offer\",
        \"name\": \"Performance Restaurant Website\",
        \"description\": \"Conversion-optimized 8-12 page restaurant website with ongoing strategy, advanced SEO, online ordering integration, and monthly analytics.\",
        \"price\": \"6500\",
        \"priceCurrency\": \"EUR\",
        \"url\": \"https://vonziestudio.com/offers/performance\"
      },
      {
        \"@type\": \"Offer\",
        \"name\": \"Enterprise Restaurant Website\",
        \"description\": \"Comprehensive digital ecosystem for restaurant groups with 15+ pages per location, multi-location management, custom integrations, and dedicated strategy.\",
        \"url\": \"https://vonziestudio.com/offers/enterprise\"
      }
    ]
  }
}
```

### 6.2 Service Schema (One per offer page)

Each offer detail page should include its own Service schema. Template:

```json
{
  \"@context\": \"https://schema.org\",
  \"@type\": \"Service\",
  \"name\": \"[Tier Name] Restaurant Website\",
  \"provider\": {
    \"@type\": \"ProfessionalService\",
    \"@id\": \"https://vonziestudio.com/#organization\"
  },
  \"description\": \"[Full description]\",
  \"areaServed\": \"Europe\",
  \"serviceType\": \"Web Design\",
  \"category\": \"Restaurant Website Design\",
  \"offers\": {
    \"@type\": \"Offer\",
    \"price\": \"[price]\",
    \"priceCurrency\": \"EUR\",
    \"priceSpecification\": {
      \"@type\": \"PriceSpecification\",
      \"price\": \"[price]\",
      \"priceCurrency\": \"EUR\",
      \"description\": \"Starting from\"
    }
  },
  \"termsOfService\": \"https://vonziestudio.com/terms\",
  \"hasOfferCatalog\": {
    \"@type\": \"OfferCatalog\",
    \"name\": \"[Tier Name] Features\",
    \"itemListElement\": [
      {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Custom Page Design\"}},
      {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Mobile-First Responsive Layout\"}},
      {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Menu Integration\"}}
    ]
  }
}
```

**Note:** The OfferSmall page already has a Service schema -- GOOD. Verify /offers/performance and /offers/enterprise have equivalent schemas.

### 6.3 Article Schema (Per insight article)

The current article schema is minimal (only implemented for one article based on the grep). Every article needs:

```json
{
  \"@context\": \"https://schema.org\",
  \"@type\": \"Article\",
  \"headline\": \"[Article title]\",
  \"description\": \"[Meta description]\",
  \"author\": {
    \"@type\": \"Organization\",
    \"name\": \"Vonzie Studio\",
    \"@id\": \"https://vonziestudio.com/#organization\"
  },
  \"publisher\": {
    \"@type\": \"Organization\",
    \"name\": \"Vonzie Studio\",
    \"logo\": {
      \"@type\": \"ImageObject\",
      \"url\": \"https://vonziestudio.com/logo.svg\"
    }
  },
  \"datePublished\": \"[ISO date]\",
  \"dateModified\": \"[ISO date of last update]\",
  \"image\": \"[article-specific OG image or default]\",
  \"mainEntityOfPage\": {
    \"@type\": \"WebPage\",
    \"@id\": \"https://vonziestudio.com/insights/[slug]\"
  },
  \"articleSection\": \"[Content Pillar]\",
  \"wordCount\": [actual word count],
  \"keywords\": \"[comma-separated target keywords]\",
  \"about\": {
    \"@type\": \"Thing\",
    \"name\": \"[Primary topic]\"
  }
}
```

**Critical improvement:** Add `dateModified` to every article schema. LLMs and Google both use this to assess freshness.

### 6.4 FAQ Schema

**Current state:** FAQSchema component exists and is used on Home and OfferSmall pages. Implementation is correct.

**Action:** Ensure FAQ schema is present on:
- Home page (DONE -- 4 FAQs, expand to 6)
- /offers/small (DONE -- 6 FAQs)
- /offers/performance (VERIFY -- needs 6 FAQs)
- /offers/enterprise (VERIFY -- needs 6 FAQs)
- /insights/seo-visibility (ADD -- \"Do restaurants need SEO?\" FAQ section)
- /insights/local-seo (ADD -- \"How do I get my restaurant on Google Maps?\" FAQ)
- /insights/online-ordering (ADD -- \"How much does online ordering cost?\" FAQ)

### 6.5 BreadcrumbList Schema (NEW -- Add to all pages)

Currently missing entirely. Add to every page via the SEO component:

```json
{
  \"@context\": \"https://schema.org\",
  \"@type\": \"BreadcrumbList\",
  \"itemListElement\": [
    {
      \"@type\": \"ListItem\",
      \"position\": 1,
      \"name\": \"Home\",
      \"item\": \"https://vonziestudio.com\"
    },
    {
      \"@type\": \"ListItem\",
      \"position\": 2,
      \"name\": \"[Section Name]\",
      \"item\": \"https://vonziestudio.com/[section]\"
    },
    {
      \"@type\": \"ListItem\",
      \"position\": 3,
      \"name\": \"[Page Name]\",
      \"item\": \"https://vonziestudio.com/[section]/[page]\"
    }
  ]
}
```

**Implementation:** Create a `BreadcrumbSchema` component similar to `FAQSchema` that accepts a `crumbs` array. Include on every page except Home.

### 6.6 HowTo Schema (About page -- process section)

The About page has a clear 4-step process. Add HowTo schema:

```json
{
  \"@context\": \"https://schema.org\",
  \"@type\": \"HowTo\",
  \"name\": \"How Vonzie Studio Builds Restaurant Websites\",
  \"description\": \"Our four-step process from discovery to launch for building conversion-driven restaurant websites.\",
  \"step\": [
    {
      \"@type\": \"HowToStep\",
      \"name\": \"Discovery\",
      \"text\": \"We learn your restaurant inside and out -- your brand, your audience, your competition, your goals.\",
      \"position\": 1
    },
    {
      \"@type\": \"HowToStep\",
      \"name\": \"Strategy & Design\",
      \"text\": \"We map the customer journey and design an experience that converts visitors into diners.\",
      \"position\": 2
    },
    {
      \"@type\": \"HowToStep\",
      \"name\": \"Build & Refine\",
      \"text\": \"We develop your site with precision, testing every flow on every device. You review, we refine.\",
      \"position\": 3
    },
    {
      \"@type\": \"HowToStep\",
      \"name\": \"Launch & Grow\",
      \"text\": \"Your site goes live with analytics, SEO, and a plan for ongoing optimization.\",
      \"position\": 4
    }
  ],
  \"totalTime\": \"P6W\"
}
```

### 6.7 WebSite Schema with SearchAction (Home page -- NEW)

This helps Google understand the site and can enable sitelinks search box:

```json
{
  \"@context\": \"https://schema.org\",
  \"@type\": \"WebSite\",
  \"name\": \"Vonzie Studio\",
  \"url\": \"https://vonziestudio.com\",
  \"publisher\": {
    \"@type\": \"ProfessionalService\",
    \"@id\": \"https://vonziestudio.com/#organization\"
  },
  \"description\": \"Restaurant-specialist website agency building conversion-driven digital experiences for forward-thinking restaurants.\"
}
```

---

## 7. Local SEO

### 7.1 Google Business Profile

**Status:** Unknown -- needs verification. If not created, this is a high-priority action.

**Recommended setup:**

- **Business name:** Vonzie Studio
- **Primary category:** Web Designer
- **Secondary categories:** Website Designer, Internet Marketing Service, Graphic Designer
- **Description:** Use the Entity Statement from Section 5.1 (limited to 750 characters for GBP)
- **Service area:** Netherlands, Europe (service-area business, not storefront)
- **Website:** https://vonziestudio.com
- **Phone:** [Business phone needed]
- **Hours:** Mon-Fri 9:00-18:00 CET (or actual hours)

**Attributes to enable:**
- Online appointments
- Online estimates
- Identifies as small business

**Photo strategy (upload 10+ photos):**
- Logo and brand assets
- Team/founder photo
- Screenshots of completed restaurant websites
- Behind-the-scenes work photos
- Office/workspace (if applicable)

**Post cadence:** 1 post per week, alternating between:
- New insight article shares
- Portfolio/case study highlights
- Industry tips (short-form)
- Service tier spotlights

**Review strategy:**
- Ask satisfied clients for Google reviews after project launch
- Respond to every review within 24 hours
- Include keywords naturally in responses (\"Thanks for choosing us for your restaurant website!\")

### 7.2 Citation Targets

Priority directories for consistent NAP listings:

| Directory | Priority | Type |
|-----------|----------|------|
| Google Business Profile | CRITICAL | Local |
| LinkedIn Company Page | HIGH | Professional |
| Clutch.co | HIGH | Agency directory |
| DesignRush | HIGH | Agency directory |
| GoodFirms | MEDIUM | Agency directory |
| The Manifest | MEDIUM | Agency directory |
| UpCity | MEDIUM | Agency directory |
| Crunchbase | MEDIUM | Business database |
| Dutch Chamber of Commerce (KVK) | HIGH | Netherlands-specific |
| Trustpilot | MEDIUM | Review platform |
| Facebook Business | MEDIUM | Social |
| Yelp for Business | LOW | Local (mainly US) |

### 7.3 Geographic Targeting

Vonzie Studio is Netherlands-based but serves restaurants across Europe. This creates a geographic SEO strategy:

**Primary geo-target:** Netherlands (Dutch restaurants, Dutch-language queries)
**Secondary geo-target:** Europe (English-language queries)
**Tertiary geo-target:** Global (English-language informational queries)

**Actions:**
- Add `<meta name=\"geo.region\" content=\"NL\">` to index.html
- Consider a Dutch-language version of key pages (Home, About, Offers) for nl-NL queries
- If Dutch version is created, implement `hreflang` tags:
  ```html
  <link rel=\"alternate\" hreflang=\"en\" href=\"https://vonziestudio.com/\" />
  <link rel=\"alternate\" hreflang=\"nl\" href=\"https://vonziestudio.com/nl/\" />
  <link rel=\"alternate\" hreflang=\"x-default\" href=\"https://vonziestudio.com/\" />
  ```
- Include \"Netherlands\" and \"Europe\" in visible copy, not just schema
- Mention Amsterdam, Rotterdam, The Hague in a \"restaurants we serve\" context (only if authentic)

---

## 8. Competitive Analysis

### 8.1 Direct Competitors (Restaurant-Specialist Agencies)

#### BentoBox (getbento.com)
- **Type:** SaaS platform + agency hybrid
- **Positioning:** All-in-one restaurant marketing and commerce platform
- **Pricing:** Subscription model ($59-$289/month, custom enterprise)
- **Content:** Blog with 100+ articles, extensive resource library, webinars
- **SEO strengths:** Massive domain authority, ranks for nearly every restaurant website keyword
- **SEO weaknesses:** Platform focus means less \"custom agency\" positioning
- **Vonzie opportunity:** Position against BentoBox as \"custom craftsmanship vs. template platform\" -- restaurant owners who want unique, not cookie-cutter

#### FlavorPlate (flavorplate.com)
- **Type:** Restaurant-exclusive web design agency
- **Positioning:** \"We craft websites exclusively for restaurants\"
- **Pricing:** Tiered (similar structure to Vonzie)
- **Content:** Blog with restaurant website tips, features page
- **SEO strengths:** Strong niche focus, clean site, good keyword targeting
- **SEO weaknesses:** Newer domain, less content depth than BentoBox
- **Vonzie opportunity:** Direct competitor -- differentiate through deeper content (insights), European positioning, conversion-focus messaging

#### Happy Diners (happydiners.com)
- **Type:** Restaurant web design agency
- **Positioning:** \"Restaurant Website Design Agency\" -- Netherlands-based
- **Pricing:** Package-based (comparable to Vonzie)
- **Content:** Blog with restaurant web design content, portfolio
- **SEO strengths:** Netherlands-local positioning, portfolio-driven
- **SEO weaknesses:** Limited content depth, fewer articles
- **Vonzie opportunity:** Closest geographic competitor. Vonzie needs more content, more structured data, and stronger thought leadership to differentiate. Happy Diners' Instagram bio says \"Based in the Netherlands\" -- this is the direct local competitor.

#### Restaurant Web Design (restaurant-web-design.com)
- **Type:** Niche restaurant web design agency
- **Positioning:** Domain name is the keyword itself -- strong exact-match advantage
- **Content:** Service pages, portfolio
- **SEO strengths:** Exact-match domain for highest-value keyword
- **SEO weaknesses:** Less content, less sophisticated branding
- **Vonzie opportunity:** Can't compete on domain match, but can outperform on content depth, structured data, and brand sophistication

### 8.2 Indirect Competitors (Generalists with Restaurant Verticals)

#### WebFX (webfx.com)
- **SEO strengths:** Massive domain authority (DR 80+), deep pricing content, extensive industry pages
- **Vonzie opportunity:** WebFX is a generalist. Vonzie can win the \"specialist beats generalist\" argument with deeper restaurant-specific content.

#### Owner.com
- **SEO strengths:** Strong brand, good content, \"restaurant website builder\" positioning
- **Vonzie opportunity:** Owner.com is a builder/platform. Vonzie is custom agency. Different buyer persona.

### 8.3 Keyword Gaps vs. Competitors

Topics competitors rank for that Vonzie currently does not cover:

| Keyword | Competitor Ranking | Vonzie Status | Action |
|---------|-------------------|---------------|--------|
| best restaurant website examples | FlavorPlate, BentoBox | No content | Create \"10 Best Restaurant Website Examples\" article |
| restaurant website builder | Owner.com, BentoBox | No content | Create comparison article \"Builder vs Agency\" |
| restaurant website templates | BentoBox, Squarespace | No content | Could address in a \"why custom beats templates\" article |
| restaurant website cost breakdown | WebFX, Restaurant Engine | Partial (pricing on /offers) | Create dedicated pricing guide article |
| restaurant website redesign | WebFX | No content | Create \"When to Redesign\" article |
| restaurant menu design | BentoBox, FlavorPlate | /insights/menu-engineering exists | Ensure it targets this keyword |
| how to get more restaurant reservations | BentoBox | Partially covered | Expand /insights/boost-restaurant-revenue |

---

## 9. Developer Directives

These are the specific, implementable tasks for the developer. Ordered by priority.

### 9.1 Pre-rendering Setup (CRITICAL)

Install and configure `vite-plugin-prerender`:

```bash
npm install vite-plugin-prerender --save-dev
```

Update `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePluginPrerender } from 'vite-plugin-prerender'

export default defineConfig({
  plugins: [
    react(),
    VitePluginPrerender({
      routes: [
        '/',
        '/about',
        '/offers',
        '/offers/small',
        '/offers/performance',
        '/offers/enterprise',
        '/insights',
        '/insights/boost-restaurant-revenue',
        '/insights/website-as-salesperson',
        '/insights/customer-journey-mapping',
        '/insights/essential-pages',
        '/insights/seo-visibility',
        '/insights/brand-identity-online',
        '/insights/mobile-optimization',
        '/insights/menu-engineering',
        '/insights/online-ordering',
        '/insights/social-media-integration',
        '/insights/local-seo',
        '/insights/website-analytics',
        '/contact',
        '/privacy',
        '/terms'
      ],
      renderAfterTime: 5000
    })
  ],
  server: {
    port: 5067,
    host: true
  }
})
```

**Verification:** After build, check `dist/` folder for individual HTML files per route. Each should contain fully rendered content with meta tags.

### 9.2 Add robots.txt and sitemap.xml

Create `public/robots.txt` with the content from Section 1.3.
Create `public/sitemap.xml` with the content from Section 1.2.

### 9.3 Create BreadcrumbSchema Component

Create `src/components/BreadcrumbSchema.jsx`:

```jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function BreadcrumbSchema({ crumbs }) {
  if (!crumbs || crumbs.length === 0) return null;

  const schema = {
    \"@context\": \"https://schema.org\",
    \"@type\": \"BreadcrumbList\",
    \"itemListElement\": crumbs.map((crumb, index) => ({
      \"@type\": \"ListItem\",
      \"position\": index + 1,
      \"name\": crumb.name,
      \"item\": `https://vonziestudio.com${crumb.path}`
    }))
  };

  return (
    <Helmet>
      <script type=\"application/ld+json\">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
```

**Usage on every page (example for /offers/small):**
```jsx
<BreadcrumbSchema crumbs={[
  { name: \"Home\", path: \"/\" },
  { name: \"Offers\", path: \"/offers\" },
  { name: \"Essential\", path: \"/offers/small\" }
]} />
```

### 9.4 Update Organization Schema on Home Page

Replace the current `homeSchema` object in `Home.jsx` with the comprehensive schema from Section 6.1.

### 9.5 Add WebSite Schema to Home Page

Add the WebSite schema from Section 6.7 as a second schema injection on the Home page. The `<SEO>` component currently only accepts a single `schema` prop. Either:
- Modify SEO component to accept an array of schemas
- Or inject WebSite schema via a separate Helmet block

### 9.6 Add HowTo Schema to About Page

Add the HowTo schema from Section 6.6 as a second schema injection on the About page (alongside the existing AboutPage schema).

### 9.7 Ensure All Article Pages Have Full Article Schema

Verify every article in `InsightArticle.jsx` has a complete Article schema with `dateModified`, `wordCount`, `keywords`, and `articleSection` fields. The current implementation appears to only have full schema for the first article -- extend to all 12.

### 9.8 Expand Home Page FAQs

Add 2 more FAQ items to the Home page (items 5 and 6 from Section 5.3).

### 9.9 Update index.html Head

Add to `<head>` in `index.html`:
```html
<meta name=\"theme-color\" content=\"#1A1A1A\" />
<meta name=\"author\" content=\"Vonzie Studio\" />
<link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\" />
```

Create `public/apple-touch-icon.png` (180x180 PNG version of the logo).

### 9.10 Add Canonical URLs to All Pages

Verify every page component passes the `canonical` prop to `<SEO>`. Currently observed:
- Home: `canonical=\"/\"` -- GOOD
- About: `canonical=\"/about\"` -- GOOD
- Offers: `canonical=\"/offers\"` -- GOOD
- OfferSmall: `canonical=\"/offers/small\"` -- GOOD
- Insights: `canonical=\"/insights\"` -- GOOD

**Verify:** /offers/performance, /offers/enterprise, /contact, /privacy, /terms, and all individual insight articles also pass canonical.

### 9.11 Internal Link Enrichment

Add contextual text links (not just CTA buttons) in these locations:
- Home Problem-Solution section: each solution text should link to the relevant insight article
- About Philosophy section: link \"Performance is not optional\" to /insights/mobile-optimization
- Each insight article: add 2-3 inline links to related articles and 1 link to relevant offer page
- Footer: ensure all offer tier pages are linked individually

---

## 10. Copywriter Directives

### 10.1 Keyword Placement Guidelines Per Page

**General rules:**
- Primary keyword appears in: H1, first paragraph, one H2, meta title, meta description
- Secondary keywords appear in: body text (1-2 times each, naturally), H2s or H3s
- Never stuff -- if a keyword doesn't fit naturally, don't force it
- Use variations and synonyms rather than repeating the exact same phrase

**Per page:**

| Page | Must include in body text | Naturally weave into subheadings |
|------|--------------------------|--------------------------------|
| Home | \"restaurant website design\", \"restaurant web agency\" | \"conversion-driven\", \"hospitality\" |
| About | \"restaurant website specialist\", \"Netherlands\" | \"hospitality expertise\", \"restaurant-focused\" |
| Offers | \"restaurant website cost\", \"restaurant website pricing\" | \"starting from EUR 2,500\" |
| /offers/small | \"custom restaurant website\", \"EUR 2,500\" | \"single-location restaurant\", \"mobile-first\" |
| /offers/performance | \"restaurant conversion optimization\", \"EUR 6,500\" | \"ongoing strategy\", \"online ordering\" |
| /offers/enterprise | \"multi-location restaurant website\" | \"restaurant group\", \"custom integrations\" |
| Insights hub | \"restaurant website tips\", \"digital strategy\" | \"restaurant owners\", \"hospitality marketing\" |
| Contact | \"restaurant website inquiry\", \"free consultation\" | \"Netherlands\", \"Europe\" |

### 10.2 Meta Description Formulas

Use this structure for all meta descriptions:
`[What it is/does] + [Key benefit or differentiator] + [Specific detail (price, location, or proof point)]`

Examples:
- \"Custom restaurant websites starting from EUR 2,500. Conversion-driven designs built by hospitality specialists in the Netherlands.\"
- \"The complete guide to restaurant local SEO. Google Business Profile, map pack ranking, citation building, and review strategy for restaurants.\"

### 10.3 Entity Statement Placement

The entity statement from Section 5.1 needs to appear in visible, crawlable text in these locations:
1. **About page** -- Expand the first paragraph to include factual entity information (founder name, location, founding year, service description)
2. **Footer** -- Add a brief \"About Vonzie Studio\" blurb: \"Vonzie Studio is a Netherlands-based website agency building custom websites exclusively for restaurants across Europe. From EUR 2,500.\"
3. **Each insight article** -- Author bio box at the bottom with a condensed entity statement

### 10.4 H1 Updates Required

These pages have H1s that are brand-voice-friendly but not SEO-optimized. Update to serve both:

| Page | Current H1 | Recommended H1 |
|------|-----------|----------------|
| Offers Hub | \"Find your perfect fit\" | \"Restaurant Website Packages & Pricing\" |
| Essential | \"Your digital foundation\" | \"Essential Restaurant Website -- Custom Design from EUR 2,500\" |
| Performance | (needs verification) | \"Performance Restaurant Website -- Conversion-Driven Growth\" |
| Enterprise | (needs verification) | \"Enterprise Restaurant Website -- Multi-Location Platform\" |
| Insights Hub | \"Knowledge that fills tables\" | \"Restaurant Website Insights & Strategy\" |

**Alternative approach:** Keep the creative H1 as the visual headline but add an SEO-friendly `<h1>` that's visually hidden (sr-only class). This preserves brand voice while giving crawlers the keyword signal. However, this is a gray-area SEO practice -- the cleaner approach is to make the visible H1 work for both humans and search engines.

### 10.5 Article Update Brief

Each of the 12 existing articles needs this update pass:
1. Update `datePublished` and add `dateModified` to reflect 2026 review
2. Add a \"Key Takeaways\" or \"TL;DR\" section at the top (3-5 bullet points)
3. Add an FAQ section at the bottom (3 questions with FAQ schema)
4. Add 2-3 inline links to related insight articles
5. Add 1 link to the most relevant offer tier page
6. Ensure the opening paragraph directly answers the implied question (what, why, how)
7. Update any statistics or tool references that are dated
8. Add \"Last updated: [Month Year]\" visible text near the date

---

## 11. Monitoring Plan

### 11.1 Google Search Console Setup

If not already configured:
1. Verify domain ownership via DNS TXT record
2. Submit sitemap.xml
3. Monitor: Index Coverage, Core Web Vitals, Search Performance
4. Set up email alerts for indexing issues
5. Request indexing for all 21 pages after pre-rendering is implemented

### 11.2 Bing Webmaster Tools

1. Verify ownership
2. Submit sitemap
3. Monitor crawl status (critical since ChatGPT uses Bing's index)

### 11.3 Google Analytics 4

- Verify GA4 is properly configured
- Set up conversion events: form submissions, CTA clicks, offer page visits
- Create audience segments: by source (organic, direct, referral), by page engagement
- Monthly report on: organic traffic, top landing pages, conversion paths

### 11.4 Monthly SEO Review Cadence

| Week | Action |
|------|--------|
| Week 1 | Check Search Console for new indexing issues, review Core Web Vitals |
| Week 2 | Run AI search monitoring protocol (Section 5.5) |
| Week 3 | Review top-performing pages and identify content refresh opportunities |
| Week 4 | Publish new insight article or update existing one, share on social + GBP |

### 11.5 Quarterly Competitive Check

- Review competitor content: new articles, new features, pricing changes
- Check for new restaurant website agencies entering the market
- Update keyword strategy based on ranking changes
- Review and refresh structured data if business details change

---

## 12. Implementation Priority Matrix

| Task | Impact | Effort | Priority |
|------|--------|--------|----------|
| Pre-rendering setup (vite-plugin-prerender) | Critical | Medium (2-4 hours) | P0 |
| robots.txt + sitemap.xml | High | Low (30 min) | P0 |
| Organization schema overhaul | High | Low (1 hour) | P1 |
| BreadcrumbList schema on all pages | High | Medium (2 hours) | P1 |
| Article schema completion (all 12 articles) | High | Medium (3 hours) | P1 |
| Update H1s for SEO (5 pages) | Medium | Low (1 hour) | P1 |
| Add FAQ schema to offer pages | Medium | Low (1 hour) | P1 |
| index.html head additions | Medium | Low (30 min) | P2 |
| HowTo schema on About page | Medium | Low (30 min) | P2 |
| WebSite schema on Home page | Low | Low (15 min) | P2 |
| Internal link enrichment | Medium | Medium (3 hours) | P2 |
| Update article dates and add TL;DR sections | High | High (8 hours) | P2 |
| Google Business Profile creation | High | Medium (2 hours) | P2 |
| Entity statement in visible copy | Medium | Low (1 hour) | P2 |
| Agency directory submissions | Medium | Medium (4 hours) | P3 |
| New article: Builder vs Agency | High | High (6 hours) | P3 |
| New article: Best Restaurant Website Examples | High | High (6 hours) | P3 |
| Dutch language version of key pages | Medium | High (20+ hours) | P4 |

---

## Appendix A: Schema Validation Checklist

After implementation, validate all structured data at https://validator.schema.org/ and https://search.google.com/test/rich-results

- [ ] Home page: Organization + WebSite + FAQ schemas pass validation
- [ ] About page: AboutPage + HowTo schemas pass validation
- [ ] Offers hub: ItemList schema passes validation
- [ ] Each offer page: Service + FAQ schemas pass validation
- [ ] Each insight article: Article schema passes validation
- [ ] All pages (except Home): BreadcrumbList schema passes validation
- [ ] No duplicate schema types on any single page
- [ ] All URLs in schemas resolve to live pages
- [ ] All prices in schemas match visible page content

## Appendix B: Canonical URL Reference

| Page | Canonical URL |
|------|--------------|
| Home | https://vonziestudio.com/ |
| About | https://vonziestudio.com/about |
| Offers | https://vonziestudio.com/offers |
| Essential | https://vonziestudio.com/offers/small |
| Performance | https://vonziestudio.com/offers/performance |
| Enterprise | https://vonziestudio.com/offers/enterprise |
| Insights | https://vonziestudio.com/insights |
| [Each article] | https://vonziestudio.com/insights/[slug] |
| Contact | https://vonziestudio.com/contact |
| Privacy | https://vonziestudio.com/privacy |
| Terms | https://vonziestudio.com/terms |

/**
 * Build-time prerendering for Vonzie Studio.
 *
 * Runs after `vite build`. Spins up a local static server on the dist/
 * folder, visits every route with headless Chrome, captures the fully
 * rendered HTML, and writes it back to disk. Crawlers that don't execute
 * JS (Claude.ai, ChatGPT, Perplexity, Bingbot) will now see real content
 * instead of an empty <div id="root"></div>.
 *
 * Usage: node scripts/prerender.mjs
 */

import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const PORT = 4173;

// ── Route definitions ────────────────────────────────────────────────

// Core marketing pages -- prerendered in both /en/ and /nl/
const coreRoutes = [
  '/',
  '/about',
  '/offers',
  '/offers/essential',
  '/offers/performance',
  '/offers/multi-location',
  '/projects',
  '/projects/the-dog-house-bali',
  '/projects/plaza-de-vogel',
  '/projects/remesa',
  '/projects/olympiana-creamery',
  '/projects/china-star-group',
  '/contact',
  '/audit',
  '/builder',
  '/assessment',
  '/terms',
  '/success',
  '/webflow',
];

// Insight articles -- both languages
const insightRoutes = [
  '/insights',
  '/insights/restaurant-performance-architecture',
  '/insights/digital-menu-vs-pdf',
  '/insights/aesthetic-architecture',
  '/insights/cafe-architecture',
  '/insights/ai-search-infrastructure',
  '/insights/three-pillars-restaurant-architecture',
  '/insights/google-ads-venue-architecture',
  '/insights/essential-tier-value',
  '/insights/performance-tier-value',
  '/insights/systematic-speed',
  '/insights/website-clarity',
  '/insights/webflow-performance-architecture',
];

// Remesa build journal -- both languages
const journalRoutes = [
  '/insights/build-journal/remesa/building-the-onboarding-wizard',
  '/insights/build-journal/remesa/real-time-availability-engine',
  '/insights/build-journal/remesa/building-the-booking-widget-flow',
  '/insights/build-journal/remesa/reservation-status-lifecycle',
  '/insights/build-journal/remesa/reservation-detail-panel',
  '/insights/build-journal/remesa/building-the-daily-dashboard',
  '/insights/build-journal/remesa/guest-confirmations-reminders-email-templates',
  '/insights/build-journal/remesa/opening-hours-special-closures-configuration',
  '/insights/build-journal/remesa/auto-guest-profiles-every-booking-becomes-relationship',
  '/insights/build-journal/remesa/stripe-subscriptions-trials-tier-gating',
  '/insights/build-journal/remesa/smart-waitlists-turning-cancellations-into-filled-tables',
  '/insights/build-journal/remesa/visual-floor-plan-editor-canvas',
  '/insights/build-journal/remesa/why-your-guest-data-should-belong-to-you',
  '/insights/build-journal/remesa/multi-language-widget-five-european-languages',
  '/insights/build-journal/remesa/white-label-vip-tags-pro-guest-experience',
  '/insights/build-journal/remesa/how-to-reduce-no-shows-without-punishing-guests',
  '/insights/build-journal/remesa/ai-daily-briefing-churn-prediction-webhooks',
  '/insights/build-journal/remesa/setting-up-your-booking-widget-in-5-minutes',
  '/insights/build-journal/remesa/true-cost-of-restaurant-reservation-software-2026',
  '/insights/build-journal/remesa/why-we-will-never-charge-per-cover-fees',
];

// Standalone pages -- skipped from prerendering.
// These use lazy-loaded components with third-party embeds that prevent
// headless Chrome from reaching network idle. They work as client-rendered
// SPAs and are reached via paid traffic, so prerendering isn't needed.
const standaloneRoutes = [];

// ── Build the full ROUTES array ──────────────────────────────────────
const LANGS = ['en', 'nl'];
const ROUTES = [
  // Root redirect page
  '/',
  // Core pages in both languages
  ...LANGS.flatMap((lang) =>
    coreRoutes.map((r) => `/${lang}${r === '/' ? '' : r}`)
  ),
  // Insights + journal in both languages
  ...LANGS.flatMap((lang) => insightRoutes.map((r) => `/${lang}${r}`)),
  ...LANGS.flatMap((lang) => journalRoutes.map((r) => `/${lang}${r}`)),
  // Standalone (no prefix)
  ...standaloneRoutes,
];

// ── Minimal static file server ───────────────────────────────────────
const MIME = {
  '.html': 'text/html',
  '.js':   'application/javascript',
  '.css':  'text/css',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.woff2':'font/woff2',
  '.woff': 'font/woff',
};

function startServer() {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let urlPath = req.url.split('?')[0];

      // Try exact file, then /index.html, then fall back to /index.html (SPA)
      let filePath = join(DIST, urlPath);
      if (!existsSync(filePath) || !extname(filePath)) {
        const withIndex = join(DIST, urlPath, 'index.html');
        if (existsSync(withIndex)) {
          filePath = withIndex;
        } else {
          filePath = join(DIST, 'index.html');
        }
      }

      try {
        const data = readFileSync(filePath);
        const ext = extname(filePath);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    server.listen(PORT, () => resolve(server));
  });
}

// ── Prerender a single route ─────────────────────────────────────────
async function renderRoute(page, route) {
  const url = `http://localhost:${PORT}${route}`;
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait for React to mount (root has children)
  await page.waitForFunction(
    () => document.getElementById('root')?.children.length > 0,
    { timeout: 10000 }
  );

  // Small extra wait for lazy-loaded content and GSAP init
  await page.evaluate(() => new Promise((r) => setTimeout(r, 500)));

  // Capture full HTML
  const html = await page.content();

  // Determine output path
  const outDir = route === '/'
    ? DIST
    : join(DIST, ...route.split('/').filter(Boolean));

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html, 'utf-8');
}

// ── Main ─────────────────────────────────────────────────────────────
async function main() {
  console.log(`\n  Prerendering ${ROUTES.length} routes...\n`);

  const server = await startServer();
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // Block analytics/tracking to avoid noise
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = req.url();
    if (
      url.includes('googletagmanager.com') ||
      url.includes('google-analytics.com') ||
      url.includes('supabase.co/functions')
    ) {
      req.abort();
    } else {
      req.continue();
    }
  });

  let success = 0;
  let failed = 0;

  for (const route of ROUTES) {
    try {
      await renderRoute(page, route);
      console.log(`  ✓ ${route}`);
      success++;
    } catch (err) {
      console.error(`  ✗ ${route} -- ${err.message}`);
      failed++;
    }
  }

  await browser.close();
  server.close();

  console.log(`\n  Done: ${success} prerendered, ${failed} failed.\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

main();

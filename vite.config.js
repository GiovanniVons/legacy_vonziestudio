import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Sitemap from 'vite-plugin-sitemap'
import compression from 'vite-plugin-compression'

const dynamicRoutes = [
    '/',
    '/about',
    '/offers',
    '/our-offers/small-restaurant-and-cafe',
    '/our-offers/performance-restaurants',
    '/our-offers/multi-location-restaurants',
    '/projects',
    '/projects/the-dog-house-bali',
    '/projects/pigstone-taphouse',
    '/projects/the-big-meat-bali',
    '/projects/plaza-de-vogel',
    '/projects/nagi-kitchen',
    '/projects/remesa',
    '/contact',
    '/audit',
    '/builder',
    '/terms',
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
    '/machinery-blueprint',
    '/marketing/restaurant-website',
    // Remesa Build Journal
    '/insights/build-journal/remesa/why-we-will-never-charge-per-cover-fees',
    '/insights/build-journal/remesa/true-cost-of-restaurant-reservation-software-2026',
    '/insights/build-journal/remesa/setting-up-your-booking-widget-in-5-minutes',
    '/insights/build-journal/remesa/ai-daily-briefing-churn-prediction-webhooks',
    '/insights/build-journal/remesa/how-to-reduce-no-shows-without-punishing-guests',
    '/insights/build-journal/remesa/white-label-vip-tags-pro-guest-experience',
    '/insights/build-journal/remesa/multi-language-widget-five-european-languages',
    '/insights/build-journal/remesa/why-your-guest-data-should-belong-to-you',
    '/insights/build-journal/remesa/visual-floor-plan-editor-canvas',
    '/insights/build-journal/remesa/smart-waitlists-turning-cancellations-into-filled-tables',
    '/insights/build-journal/remesa/stripe-subscriptions-trials-tier-gating',
    '/insights/build-journal/remesa/auto-guest-profiles-every-booking-becomes-relationship',
    '/insights/build-journal/remesa/opening-hours-special-closures-configuration',
    '/insights/build-journal/remesa/guest-confirmations-reminders-email-templates',
    '/insights/build-journal/remesa/building-the-daily-dashboard',
    '/insights/build-journal/remesa/reservation-detail-panel',
    '/insights/build-journal/remesa/reservation-status-lifecycle',
    '/insights/build-journal/remesa/building-the-booking-widget-flow',
    '/insights/build-journal/remesa/real-time-availability-engine',
    '/insights/build-journal/remesa/building-the-onboarding-wizard'
];

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        Sitemap({
            hostname: 'https://vonzie.studio',
            dynamicRoutes,
            generateRobotsTxt: false // We already have a mature robots.txt in public/
        }),
        compression({ algorithm: 'gzip' }),
        compression({ algorithm: 'brotliCompress', ext: '.br' }),
    ],
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
                    'gsap-vendor': ['gsap'],
                },
            },
        },
    },
    server: {
        watch: {
            ignored: ['!**/tailwind.config.js']
        },
        proxy: {
            '/.netlify/functions': {
                target: 'http://localhost:8888',
                changeOrigin: true,
                secure: false,
            }
        }
    }
})

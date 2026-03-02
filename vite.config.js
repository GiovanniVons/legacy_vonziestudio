import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Sitemap from 'vite-plugin-sitemap'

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
    '/machinery-blueprint'
];

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        Sitemap({
            hostname: 'https://vonzie.studio',
            dynamicRoutes,
            generateRobotsTxt: false // We already have a mature robots.txt in public/
        })
    ],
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

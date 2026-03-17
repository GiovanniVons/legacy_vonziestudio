import journalArticles from './journal/remesa/index.json';

// Architecture Notes (existing articles from Insights page)
const architectureNotes = [
    {
        id: 'webflow-performance-architecture',
        title: 'Webflow for Hospitality: Engineering the Ultimate Collaborative CMS',
        category: 'Infrastructure Strategy',
        date: '2026-02-28',
        excerpt: 'How modern hospitality groups use Webflow to bridge the gap between engineering and marketing, enabling dynamic menus, rapid content deployment, and quarterly conversion optimization.',
        readTime: 5
    },
    {
        id: 'website-clarity',
        title: 'The Restaurant Website Misunderstanding: Marketing vs. The Sales Engine',
        category: 'Agency Economics',
        date: '2026-02-27',
        excerpt: 'Stop treating your website like a digital flyer. PR and Instagram are marketing. Your website is the sales engine responsible for converting human attention into booked revenue.',
        readTime: 6
    },
    {
        id: 'google-ads-venue-architecture',
        title: 'Why Spending on Google Ads Without Tier 02 Architecture is Financial Arson',
        category: 'Agency Economics',
        date: '2026-02-26',
        excerpt: 'Stop pouring thousands into Google Maps if your website takes 6 seconds to load. Why bespoke web architecture must precede digital advertising.',
        readTime: 6
    },
    {
        id: 'three-pillars-restaurant-architecture',
        title: 'The 3 Non-Negotiable Pillars of Modern Restaurant Architecture',
        category: 'Infrastructure Strategy',
        date: '2026-02-25',
        excerpt: 'The ultimate blueprint for hospitality websites. Why zero-friction reservations, native React menus, and aligned aesthetics are the only metrics that matter.',
        readTime: 6
    },
    {
        id: 'ai-search-infrastructure',
        title: 'Why Any Website Built in 2025 or Earlier Needs an Infrastructure Upgrade',
        category: 'Digital Strategy',
        date: '2026-02-24',
        excerpt: 'The era of generic restaurant templates is over. Why your current website is structurally invisible to AI search engines like Perplexity, and how to engineer bespoke architecture for the new discovery model.',
        readTime: 6
    },
    {
        id: 'systematic-speed',
        title: 'The \'Built in a Day\' Myth: How 7 Years of Engineering Compressed Restaurant Web Design',
        category: 'Engineering & Operations',
        date: '2026-02-23',
        excerpt: 'How Vonzie Studio deploys custom Tier 01 Restaurant Architecture in 1 week without using templates. A look inside our 7-year proprietary engineering system.',
        readTime: 5
    },
    {
        id: 'performance-tier-value',
        title: 'Min/Maxing Restaurant Conversions: The Engineering ROI of Tier 02 Architecture',
        category: 'Data Optimization',
        date: '2026-02-22',
        excerpt: 'Why launch-and-leave web development is dead. How our Tier 02 Performance package uses continuous performance tracking and custom React infrastructure to aggressively scale restaurant revenue.',
        readTime: 7
    },
    {
        id: 'essential-tier-value',
        title: 'Why The "Essential" Architecture Tier is the Ultimate ROI for Local Dining',
        category: 'Agency Economics',
        date: '2026-02-21',
        excerpt: 'Stop paying €5,000 for a slow WordPress theme. How our entry-level decoupled React package democratizes enterprise engineering for independent restaurants.',
        readTime: 6
    },
    {
        id: 'cafe-architecture',
        title: 'Why Your Neighborhood Café Actually Needs Enterprise Architecture',
        category: 'Local SEO & Performance',
        date: '2026-02-20',
        excerpt: 'A local coffee shop doesn\'t need a complex 50-page web application. But the three pages they do need must be engineered for zero-latency loading and #1 local search rankings.',
        readTime: 4
    },
    {
        id: 'aesthetic-architecture',
        title: 'Digital Brutalism: Translating Physical Restaurant Aesthetics to the Web',
        category: 'Creative Engineering',
        date: '2026-02-19',
        excerpt: 'A deep-dive on why generic template websites fracture the luxury illusion of a high-end dining space before the guest even makes a reservation.',
        readTime: 4
    },
    {
        id: 'digital-menu-vs-pdf',
        title: 'The Death of the PDF Menu: How Native Digital Architecture Increases Spend by 14%',
        category: 'Data & UX',
        date: '2026-02-18',
        excerpt: 'A technical UX teardown of why QR code PDF menus destroy conversion rates, and how native decoupled React menus drive higher average order values and SEO visibility.',
        readTime: 5
    },
    {
        id: 'restaurant-performance-architecture',
        title: 'Performance Architecture for Restaurants: Why We Abandoned WordPress',
        category: 'Engineering',
        date: '2026-02-17',
        excerpt: 'A technical deep-dive into why modern, high-volume hospitality groups are migrating away from monolithic templates to decoupled React architecture to improve zero-layout-shift and reservation conversions.',
        readTime: 6
    }
];

// Format date for display (e.g., "2026-02-28" -> "February 2026")
const formatDisplayDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

// Normalize architecture notes to unified shape
const normalizedNotes = architectureNotes.map(article => ({
    id: article.id,
    slug: article.id,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    date: article.date,
    displayDate: formatDisplayDate(article.date),
    readTime: article.readTime,
    type: 'architecture-note',
    linkTo: `/insights/${article.id}`
}));

// Normalize journal articles to unified shape
const normalizedJournal = journalArticles.map(article => ({
    id: article.slug,
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    date: article.date,
    displayDate: formatDisplayDate(article.date),
    readTime: article.readTime,
    type: 'build-journal',
    linkTo: `/insights/build-journal/remesa/${article.slug}`
}));

// All articles sorted by date descending
export const allArticles = [...normalizedNotes, ...normalizedJournal]
    .sort((a, b) => new Date(b.date) - new Date(a.date));

// Get unique categories
export const allCategories = [...new Set(allArticles.map(a => a.category))];

// Filter helpers
export const getArticlesByType = (type) => allArticles.filter(a => a.type === type);
export const getArticlesByCategory = (category) => allArticles.filter(a => a.category === category);

export default allArticles;

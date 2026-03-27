import journalArticles from './journal/remesa/index.json';

// Architecture Notes (existing articles from Insights page)
const architectureNotes = [
    {
        id: 'webflow-performance-architecture',
        title: 'Webflow for Hospitality: Engineering the Ultimate Collaborative CMS',
        title_nl: 'Webflow voor horeca: de ultieme CMS-architectuur voor samenwerking',
        category: 'Infrastructure Strategy',
        category_nl: 'Infrastructuurstrategie',
        date: '2026-02-28',
        excerpt: 'How modern hospitality groups use Webflow to bridge the gap between engineering and marketing, enabling dynamic menus, rapid content deployment, and quarterly conversion optimization.',
        excerpt_nl: 'Hoe moderne horecagroepen Webflow gebruiken om de kloof tussen engineering en marketing te overbruggen, met dynamische menu\'s, snelle contentuitrol en kwartaaloptimalisatie.',
        readTime: 5
    },
    {
        id: 'website-clarity',
        title: 'The Restaurant Website Misunderstanding: Marketing vs. The Sales Engine',
        title_nl: 'Het restaurantwebsite-misverstand: marketing vs. de verkoopmotor',
        category: 'Agency Economics',
        category_nl: 'Bureau-economie',
        date: '2026-02-27',
        excerpt: 'Stop treating your website like a digital flyer. PR and Instagram are marketing. Your website is the sales engine responsible for converting human attention into booked revenue.',
        excerpt_nl: 'Stop met je website als een digitale flyer te behandelen. PR en Instagram zijn marketing. Je website is de verkoopmotor die aandacht omzet in geboekte omzet.',
        readTime: 6
    },
    {
        id: 'google-ads-venue-architecture',
        title: 'Why Spending on Google Ads Without Tier 02 Architecture is Financial Arson',
        title_nl: 'Waarom Google Ads zonder Tier 02-architectuur financiële brandstichting is',
        category: 'Agency Economics',
        category_nl: 'Bureau-economie',
        date: '2026-02-26',
        excerpt: 'Stop pouring thousands into Google Maps if your website takes 6 seconds to load. Why bespoke web architecture must precede digital advertising.',
        excerpt_nl: 'Stop met duizenden euro\'s in Google Maps te pompen als je website 6 seconden nodig heeft om te laden. Waarom maatwerkarchitectuur v\u00f3\u00f3r digitale advertenties moet komen.',
        readTime: 6
    },
    {
        id: 'three-pillars-restaurant-architecture',
        title: 'The 3 Non-Negotiable Pillars of Modern Restaurant Architecture',
        title_nl: 'De 3 ononderhandelbare pijlers van moderne restaurantarchitectuur',
        category: 'Infrastructure Strategy',
        category_nl: 'Infrastructuurstrategie',
        date: '2026-02-25',
        excerpt: 'The ultimate blueprint for hospitality websites. Why zero-friction reservations, native React menus, and aligned aesthetics are the only metrics that matter.',
        excerpt_nl: 'De ultieme blauwdruk voor horecawebsites. Waarom frictieloze reserveringen, native React-menu\'s en afgestemde esthetiek de enige metrics zijn die ertoe doen.',
        readTime: 6
    },
    {
        id: 'ai-search-infrastructure',
        title: 'Why Any Website Built in 2025 or Earlier Needs an Infrastructure Upgrade',
        title_nl: 'Waarom elke website gebouwd in 2025 of eerder een infrastructuur-upgrade nodig heeft',
        category: 'Digital Strategy',
        category_nl: 'Digitale strategie',
        date: '2026-02-24',
        excerpt: 'The era of generic restaurant templates is over. Why your current website is structurally invisible to AI search engines like Perplexity, and how to engineer bespoke architecture for the new discovery model.',
        excerpt_nl: 'Het tijdperk van generieke restauranttemplates is voorbij. Waarom je huidige website structureel onzichtbaar is voor AI-zoekmachines zoals Perplexity, en hoe je maatwerkarchitectuur bouwt voor het nieuwe ontdekkingsmodel.',
        readTime: 6
    },
    {
        id: 'systematic-speed',
        title: 'The \'Built in a Day\' Myth: How 7 Years of Engineering Compressed Restaurant Web Design',
        title_nl: 'De mythe van \'gebouwd in een dag\': hoe 7 jaar engineering restaurantwebdesign heeft versneld',
        category: 'Engineering & Operations',
        category_nl: 'Engineering & operatie',
        date: '2026-02-23',
        excerpt: 'How Vonzie Studio deploys custom Tier 01 Restaurant Architecture in 1 week without using templates. A look inside our 7-year proprietary engineering system.',
        excerpt_nl: 'Hoe Vonzie Studio maatwerkarchitectuur voor Tier 01 in 1 week uitrolt zonder templates. Een blik achter de schermen van ons 7 jaar ontwikkelde systeem.',
        readTime: 5
    },
    {
        id: 'performance-tier-value',
        title: 'Min/Maxing Restaurant Conversions: The Engineering ROI of Tier 02 Architecture',
        title_nl: 'Conversies maximaliseren: de engineering-ROI van Tier 02-architectuur',
        category: 'Data Optimization',
        category_nl: 'Data-optimalisatie',
        date: '2026-02-22',
        excerpt: 'Why launch-and-leave web development is dead. How our Tier 02 Performance package uses continuous performance tracking and custom React infrastructure to aggressively scale restaurant revenue.',
        excerpt_nl: 'Waarom lanceren-en-vergeten webontwikkeling dood is. Hoe ons Tier 02 Performance-pakket continu prestatietracking en React-infrastructuur inzet om restaurantomzet agressief op te schalen.',
        readTime: 7
    },
    {
        id: 'essential-tier-value',
        title: 'Why The "Essential" Architecture Tier is the Ultimate ROI for Local Dining',
        title_nl: 'Waarom de "Essential" architectuurtier de ultieme ROI is voor lokale horeca',
        category: 'Agency Economics',
        category_nl: 'Bureau-economie',
        date: '2026-02-21',
        excerpt: 'Stop paying \u20ac5,000 for a slow WordPress theme. How our entry-level decoupled React package democratizes enterprise engineering for independent restaurants.',
        excerpt_nl: 'Stop met \u20ac5.000 betalen voor een traag WordPress-thema. Hoe ons instappakket met React-architectuur enterprise-engineering democratiseert voor zelfstandige restaurants.',
        readTime: 6
    },
    {
        id: 'cafe-architecture',
        title: 'Why Your Neighborhood Caf\u00e9 Actually Needs Enterprise Architecture',
        title_nl: 'Waarom je buurtcaf\u00e9 eigenlijk enterprise-architectuur nodig heeft',
        category: 'Local SEO & Performance',
        category_nl: 'Lokale SEO & prestatie',
        date: '2026-02-20',
        excerpt: 'A local coffee shop doesn\'t need a complex 50-page web application. But the three pages they do need must be engineered for zero-latency loading and #1 local search rankings.',
        excerpt_nl: 'Een lokale koffiebar heeft geen complexe 50-pagina webapplicatie nodig. Maar de drie pagina\'s die ze w\u00e9l nodig hebben, moeten gebouwd zijn voor zero-latency laden en #1 lokale zoekresultaten.',
        readTime: 4
    },
    {
        id: 'aesthetic-architecture',
        title: 'Digital Brutalism: Translating Physical Restaurant Aesthetics to the Web',
        title_nl: 'Digitaal brutalisme: fysieke restaurantesthetiek vertaald naar het web',
        category: 'Creative Engineering',
        category_nl: 'Creatieve engineering',
        date: '2026-02-19',
        excerpt: 'A deep-dive on why generic template websites fracture the luxury illusion of a high-end dining space before the guest even makes a reservation.',
        excerpt_nl: 'Een diepgaande analyse van waarom generieke templatewebsites de luxe-illusie van een high-end eetervaring breken voordat de gast zelfs maar een reservering maakt.',
        readTime: 4
    },
    {
        id: 'digital-menu-vs-pdf',
        title: 'The Death of the PDF Menu: How Native Digital Architecture Increases Spend by 14%',
        title_nl: 'De dood van het PDF-menu: hoe native digitale architectuur de besteding met 14% verhoogt',
        category: 'Data & UX',
        category_nl: 'Data & UX',
        date: '2026-02-18',
        excerpt: 'A technical UX teardown of why QR code PDF menus destroy conversion rates, and how native decoupled React menus drive higher average order values and SEO visibility.',
        excerpt_nl: 'Een technische UX-analyse van waarom QR-code PDF-menu\'s conversieratio\'s vernietigen, en hoe native React-menu\'s hogere gemiddelde bestellingen en SEO-zichtbaarheid opleveren.',
        readTime: 5
    },
    {
        id: 'restaurant-performance-architecture',
        title: 'Performance Architecture for Restaurants: Why We Abandoned WordPress',
        title_nl: 'Performance-architectuur voor restaurants: waarom wij WordPress hebben verlaten',
        category: 'Engineering',
        category_nl: 'Engineering',
        date: '2026-02-17',
        excerpt: 'A technical deep-dive into why modern, high-volume hospitality groups are migrating away from monolithic templates to decoupled React architecture to improve zero-layout-shift and reservation conversions.',
        excerpt_nl: 'Een technische diepteanalyse van waarom moderne, drukke horecagroepen migreren van monolithische templates naar ontkoppelde React-architectuur voor zero-layout-shift en betere reserveringsconversies.',
        readTime: 6
    }
];

// Format date for display, locale-aware
const formatDisplayDate = (dateStr, lang) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-US', { month: 'long', year: 'numeric' });
};

// Build all articles with language resolution
export const buildAllArticles = (lang = 'en') => {
    const pick = (obj, field) => {
        if (lang === 'nl' && obj[field + '_nl']) return obj[field + '_nl'];
        return obj[field];
    };

    const normalizedNotes = architectureNotes.map(article => ({
        id: article.id,
        slug: article.id,
        title: pick(article, 'title'),
        excerpt: pick(article, 'excerpt'),
        category: pick(article, 'category'),
        date: article.date,
        displayDate: formatDisplayDate(article.date, lang),
        readTime: article.readTime,
        type: 'architecture-note',
        linkTo: `/insights/${article.id}`
    }));

    const normalizedJournal = journalArticles.map(article => ({
        id: article.slug,
        slug: article.slug,
        title: pick(article, 'title'),
        excerpt: pick(article, 'excerpt'),
        category: pick(article, 'category'),
        date: article.date,
        displayDate: formatDisplayDate(article.date, lang),
        readTime: article.readTime,
        type: 'build-journal',
        linkTo: `/insights/build-journal/remesa/${article.slug}`
    }));

    return [...normalizedNotes, ...normalizedJournal]
        .sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Default English export for backwards compatibility
export const allArticles = buildAllArticles('en');

// Get unique categories
export const allCategories = [...new Set(allArticles.map(a => a.category))];

// Filter helpers
export const getArticlesByType = (type) => allArticles.filter(a => a.type === type);
export const getArticlesByCategory = (category) => allArticles.filter(a => a.category === category);

export default allArticles;

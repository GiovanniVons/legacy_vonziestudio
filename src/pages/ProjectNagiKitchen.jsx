import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectNagiKitchen = () => (
    <CaseStudyLayout
        meta={{
            title: 'Nagi Kitchen',
            seoTitle: 'Case Study: Nagi Kitchen | Vonzie Studio Projects',
            seoDescription: "Explore how Vonzie Studio designed a 'Digital Zen' aesthetic and high-converting architecture for Nagi Kitchen in Ubud, Bali.",
            seoUrl: 'https://vonzie.studio/projects/nagi-kitchen',
            seoImage: 'https://vonzie.studio/assets/projects/Nagi%20Kitchen.jpg',
            seoKeywords: 'Nagi Kitchen Ubud, Ubud restaurant web design, Bali cafe website, hospitality digital architecture',
            client: 'Nagi Kitchen (凪)',
            tier: 'Tier_01',
            siteUrl: 'https://nagikitchen.vonzie-host.com',
            location: 'Ubud, Bali',
            industry: 'Hospitality / Japanese Fusion',
        }}
        heroImage={{
            src: '/assets/projects/Nagi Kitchen.jpg',
            alt: 'Minimalist, Zen-inspired digital architecture for Nagi Kitchen in Ubud',
        }}
        overview={[
            'Located in the cultural and culinary heart of Ubud, Nagi Kitchen is a dynamic dining destination that merges Japanese culinary precision with global comfort food. The character "\u51EA" (Nagi) translates to a calm or lull in the wind, reflecting the restaurant\'s ambition to be a peaceful retreat for diners.',
            'Offering an expansive menu that includes everything from premium sushi rolls and Japanese curries to artisanal coffee, wood-fired pizzas, and hearty local favorites like Pork Belly Nasi Goreng, the venue caters to a diverse crowd of expats, digital nomads, and tourists.',
            'Vonzie Studio was brought on board to create a digital home that could elegantly organize their wide-ranging menu while capturing the brand\'s "Zen" aesthetic.',
        ]}
        challengeIntro="For a restaurant situated in Ubud's fiercely competitive dining scene, standing out requires more than just good food. Nagi Kitchen needed a website that could solve several key challenges:"
        challenges={[
            { label: 'Menu Cohesion', text: "Presenting a highly diverse menu (Sushi, Italian, Indonesian, and a Coffee bar) without confusing the user or diluting the brand's premium Japanese-inspired core identity." },
            { label: 'Atmospheric Translation', text: 'Translating the physical calmness and minimalist aesthetic of the "Nagi" concept into a digital user interface.' },
            { label: 'Mobile-First Conversion', text: 'Capturing the high volume of foot traffic and "near me" searches from tourists exploring Ubud on their smartphones, requiring instant load times and a frictionless booking process.' },
        ]}
        midImage={{
            src: '/assets/projects/nagi-kitchen-side-terrace.webp',
            alt: 'Mobile-responsive digital menu and booking interface for Nagi Kitchen',
        }}
        solutionIntro="Leveraging their deep understanding of hospitality dynamics, Vonzie Studio designed a sleek, high-performing website built to guide users effortlessly from menu browsing to table reservation."
        features={[
            { title: '"Digital Zen" Aesthetic', desc: 'The UI was crafted using a clean, minimalist design language inspired by Japanese aesthetics. Ample whitespace, elegant typography, and high-quality food photography ensure the site feels premium and uncluttered.' },
            { title: 'Categorized Smart Menu', desc: 'To handle the diverse culinary offerings, Vonzie Studio implemented a dynamic digital menu with intuitive tabs. This allows users to seamlessly switch between the Sushi Bar, Main Kitchen, and Cafe sections without endless scrolling.' },
            { title: 'Streamlined Booking Infrastructure', desc: 'A fast, one-click reservation flow was integrated directly into the site. This captures high-intent users immediately, keeping the booking process entirely in-house to reduce third-party friction.' },
            { title: 'Localized SEO Optimization', desc: 'The platform was technically optimized to rank for highly competitive local search terms like "Best Sushi in Ubud" and "Ubud Japanese Cafe," driving organic discovery.' },
            { title: 'Vonzie Hosting & Speed', desc: "Hosted on Vonzie Studio's tailored architecture, the site guarantees lightning-fast load times even on varying local mobile networks, preventing drop-offs from impatient travelers." },
        ]}
        resultsIntro="The new digital presence provided Nagi Kitchen with a sophisticated edge in the Ubud market:"
        results={[
            { title: 'Unified Brand Identity', desc: 'Successfully bridged the gap between a casual cafe and a premium sushi restaurant, resulting in stronger brand recall and perceived value.' },
            { title: 'Increased Direct Reservations', desc: 'The frictionless booking widget led to a noticeable uptick in direct table reservations, securing covers before guests even walk through the door.' },
            { title: 'Enhanced User Engagement', desc: 'The smart menu structure drastically reduced bounce rates, keeping visitors on the site longer as they explore the extensive food and drink offerings.' },
        ]}
        quote={{
            text: "Nagi Kitchen offers a diverse culinary journey, but a complex menu shouldn't mean a complicated user experience. Vonzie Studio stripped away the digital noise, creating a platform that embodies the calmness of 'Nagi': delivering a fast, beautiful, and highly functional website that turns casual browsers into seated guests.",
            variant: 'dark',
        }}
        cta={{
            tagline: "Ready to bring your restaurant's vision to life online?",
            heading: 'Discover more at vonzie.studio',
        }}
    />
);

export default ProjectNagiKitchen;

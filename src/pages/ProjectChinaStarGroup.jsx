import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectChinaStarGroup = () => (
    <CaseStudyLayout
        meta={{
            title: 'China Star Group',
            seoTitle: 'Case Study: China Star Group | Vonzie Studio Projects',
            seoDescription: 'How Vonzie Studio built a luxury brand platform for China Star Group, unifying 60+ restaurant locations and four dining concepts under the Yuan Dining identity.',
            seoUrl: 'https://vonzie.studio/projects/china-star-group',
            seoImage: 'https://vonzie.studio/assets/projects/chinese.jpg',
            seoKeywords: 'China Star Group, Yuan Dining, restaurant group website, multi-brand hospitality, luxury restaurant design',
            client: 'China Star Group',
            tier: 'Tier_02',
            tierBadge: { label: 'Tier_02', subtitle: 'Performance Architecture' },
            siteUrl: 'https://cgi-group.vonzie-host.com',
            location: 'United States',
            industry: 'Food & Hospitality / Multi-Brand',
        }}
        heroImage={{
            src: '/assets/projects/chinese.webp',
            alt: "China Star Group luxury brand platform showcasing Yuan Dining's elevated restaurant portfolio",
        }}
        overview={[
            'China Star Group has quietly built one of the largest Chinese restaurant networks in America. With 60+ locations across US malls, four distinct dining concepts, and a team of 1,500+, the group has spent 25 years growing through operational excellence and consistent quality.',
            "But scale alone doesn't build a brand. Despite the impressive footprint, the group lacked a digital presence that could communicate the sophistication and ambition behind the operation. The gap between what China Star Group had built and how the world perceived it was widening.",
            "Vonzie Studio was brought on to architect a luxury brand platform under the Yuan Dining identity -- a site that repositions the group from mall food court to curated dining portfolio, giving stakeholders, franchise prospects, and consumers a digital experience worthy of the enterprise behind it.",
        ]}
        challengeIntro="Building a digital identity for a 60+ location restaurant group requires solving problems most single-venue brands never face:"
        challenges={[
            { label: 'Brand Elevation', text: 'Transitioning 25 years of mall-based operations into a luxury dining group identity. The digital experience needed to communicate premium without disconnecting from the accessible, family-friendly reality of the restaurants.' },
            { label: 'Multi-Brand Architecture', text: 'Four distinct restaurant concepts -- China Star Buffet, Jade Wok, Lucky Bowl Express, and Golden Dragon Grill -- each with different value propositions and audiences, unified under one corporate umbrella without diluting individual brand identity.' },
            { label: 'Dual Audience Navigation', text: "The site serves both consumers (finding locations, browsing menus, making reservations) and corporate stakeholders (investors, franchise partners, mall operators) evaluating the group's scale and professionalism." },
        ]}
        midImage={{
            src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2670&auto=format&fit=crop',
            alt: 'Upscale restaurant dining environment reflecting the premium brand positioning of China Star Group',
        }}
        solutionIntro="Vonzie Studio designed a luxury corporate platform that treats each restaurant brand as a curated collection within a larger portfolio. The site architecture mirrors the group's operational structure: unified at the top, distinct at the brand level."
        features={[
            { title: 'Luxury Visual Architecture', desc: 'Dark-theme design with gold accents, editorial photography, and Cormorant Garamond typography creating a premium brand atmosphere that signals sophistication from the first scroll.' },
            { title: 'Multi-Brand Portfolio System', desc: 'Each of the four dining concepts -- China Star Buffet, Jade Wok, Lucky Bowl Express, and Golden Dragon Grill -- is presented as a distinct collection with its own visual identity, feature set, and positioning, while the grid layout maintains corporate cohesion.' },
            { title: 'Corporate Authority Engine', desc: "Prominent statistics section (60+ locations, 25+ years, 4 brands, 1,500+ team) provides instant credibility for stakeholders and franchise prospects evaluating the group's scale and operational maturity." },
            { title: 'Consumer Journey Architecture', desc: 'Clear pathways for reservations, location finding, menu exploration, and careers -- structured so visitors reach their intent within two clicks regardless of entry point.' },
            { title: 'Vonzie Hosting & Performance', desc: 'Image-heavy luxury design served on globally-optimized Vonzie hosting, ensuring the cinematic experience loads fast across all US regions without sacrificing visual fidelity.' },
        ]}
        kpis={{
            intro: 'With the platform freshly launched, our partnership transitions into an active growth phase. In our upcoming quarterly optimization round, we are actively tracking and forecasting growth across three primary vectors:',
            cards: [
                { icon: 'Activity', title: 'Brand Authority Index', value: '+35-40%', description: 'Premium positioning and portfolio presentation projected to increase corporate inquiry conversion and franchise interest through elevated brand perception.' },
                { icon: 'Search', title: 'Multi-Location Visibility', value: '60+ Pages', description: 'Location-specific landing pages and structured data primed to capture local search traffic across all 60+ markets nationwide.' },
                { icon: 'Users', title: 'Engagement & Session Depth', value: '+45% Session', description: 'Luxury editorial design and multi-brand exploration paths projected to significantly increase average session duration and pages per visit.' },
            ],
        }}
        quote={{
            text: "China Star Group didn't need a website. They needed a brand instrument. Vonzie Studio built a luxury digital platform that transforms 25 years of operational excellence into a visual portfolio worthy of the group's ambition -- positioning four distinct dining concepts under one commanding identity.",
            variant: 'dark',
        }}
        cta={{
            tagline: 'Building a restaurant empire?',
            heading: "Let's architect your brand platform.",
        }}
    />
);

export default ProjectChinaStarGroup;

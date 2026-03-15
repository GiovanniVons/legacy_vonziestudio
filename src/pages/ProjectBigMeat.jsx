import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectBigMeat = () => (
    <CaseStudyLayout
        meta={{
            title: 'The Big Meat',
            seoTitle: 'Case Study: The Big Meat | Vonzie Studio Projects',
            seoDescription: 'Explore how Vonzie Studio built the digital storefront for The Big Meat Bali, a premium butchery and steakhouse in Pererenan.',
            seoUrl: 'https://vonzie.studio/projects/the-big-meat-bali',
            seoImage: 'https://vonzie.studio/assets/projects/bigmeat.jpg',
            seoKeywords: 'The Big Meat Bali, Pererenan steakhouse, Bali butchery website, hospitality web design',
            client: 'The Big Meat Bali',
            tier: 'Tier_01',
            siteUrl: 'https://thebigmeat.vonzie-host.com',
            location: 'Pererenan, Bali',
            industry: 'Premium Butchery & Steakhouse',
        }}
        heroImage={{
            src: '/assets/projects/bigmeat.webp',
            alt: 'Bold, conversion-focused landing page design for The Big Meat Bali steakhouse and butchery',
        }}
        overview={[
            'The Big Meat is a specialized butchery and steakhouse located in the thriving culinary hub of Pererenan. Defined by its unapologetic focus on high-quality proteins, the brand identifies as a "0% Vegan" establishment.',
            'It serves as both a retail butchery, providing premium Australian cuts, and a small-concept restaurant where guests can enjoy expertly grilled steaks in an intimate, focused setting.',
            'Vonzie Studio was tasked with building a digital storefront that reflects this "no-nonsense" meat-centric philosophy while offering the modern functionality required for a high-traffic Bali eatery.',
        ]}
        challengeIntro="The Big Meat needed a digital identity that could:"
        challenges={[
            { label: 'Establish Brand Boldness', text: 'Communicate a strong, niche identity (the "0% Vegan" concept) that appeals directly to meat enthusiasts.' },
            { label: 'Hybrid Functionality', text: "Act as both a digital menu for the restaurant and a showcase for the butchery's premium product line." },
            { label: 'Streamline Operations', text: 'Manage the flow of a "small restaurant concept" where space is limited and efficient booking is critical.' },
            { label: 'High Performance', text: 'Ensure the site loads instantly for users on mobile devices who are often browsing while on the road in Bali.' },
        ]}
        midImage={{
            src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=2670&auto=format&fit=crop',
            alt: 'Interactive digital menu and butchery interface designed for mobile users booking tables at The Big Meat',
        }}
        solutionIntro='Vonzie Studio applied its "Built by an Ex-Chef" philosophy to create a streamlined, high-conversion website that cuts through the noise of generic restaurant templates.'
        features={[
            { title: "The 'Vonzie Framework' Build", desc: "Built on Vonzie's proprietary infrastructure, the site is optimized for speed and privacy, avoiding the 'clutter' of traditional CMS platforms like WordPress." },
            { title: 'Interactive Digital Menu', desc: 'A clean, visually-driven menu that allows guests to quickly browse Australian meat cuts, sides, and butchery offerings.' },
            { title: 'Integrated Booking Workflows', desc: 'Implementation of a direct reservation link that allows the small-concept venue to manage its seating capacity effectively without losing revenue to third-party commissions.' },
            { title: 'Direct WhatsApp Integration', desc: "Recognizing the local Bali market's reliance on instant messaging, the site features a seamless WhatsApp bridge for quick inquiries and butchery orders." },
            { title: 'SEO for Pererenan/Canggu', desc: "Targeted local search optimization to ensure the site ranks for tourists and expats searching for 'best steak in Pererenan' or 'premium butcher Bali'." },
        ]}
        resultsIntro="The partnership with Vonzie Studio provided The Big Meat with a professional edge in a competitive market:"
        results={[
            { title: 'Strong Brand Recognition', desc: 'The \'0% Vegan\' messaging was successfully translated into a bold visual UI that resonates with the target audience.' },
            { title: 'Operational Simplicity', desc: "The 'set it and forget it' nature of Vonzie's managed service allows the owners to focus on meat quality while the studio handles all digital updates and maintenance." },
            { title: 'Increased Direct Bookings', desc: 'By placing the reservation tool front-and-center, the venue has seen a steady flow of pre-booked tables, maximizing the small footprint of the restaurant.' },
        ]}
        quote={{
            text: "The Big Meat is about quality, simplicity, and zero compromise. Vonzie Studio mirrored this by stripping away the digital fluff and building a high-speed, high-impact platform that does exactly what a restaurant site should: get people to the table.",
            variant: 'dark',
        }}
        cta={{
            tagline: 'Does your restaurant need a digital upgrade?',
            heading: 'Discover more at vonzie.studio',
        }}
    />
);

export default ProjectBigMeat;

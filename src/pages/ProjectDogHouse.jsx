import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectDogHouse = () => (
    <CaseStudyLayout
        meta={{
            title: 'The Dog House Bali',
            seoTitle: 'Case Study: The Dog House Bali | Vonzie Studio Projects',
            seoDescription: 'Discover how Vonzie Studio designed and developed a high-conversion digital platform for The Dog House Bali, a conscious cafe in Canggu.',
            seoUrl: 'https://vonzie.studio/projects/the-dog-house-bali',
            seoImage: 'https://vonzie.studio/assets/projects/doghousebali.png',
            seoKeywords: 'The Dog House Bali, Canggu cafe website, conscious eating Bali, restaurant web design',
            client: 'The Dog House Bali',
            tier: 'Tier_01',
            siteUrl: 'https://thedoghousebali.com',
            location: 'Canggu, Bali',
            industry: 'Food & Bev / Social Impact',
        }}
        heroImage={{
            src: '/assets/projects/doghousebali.webp',
            alt: 'Hero section web design for The Dog House Cafe, featuring cinematic typography and conscious messaging',
        }}
        overview={[
            'The Dog House Bali is a "Conscious Cafe" located in the heart of Canggu. Built on the philosophy of "Conscious Cooking for Mindful Eaters," the establishment prioritizes high-quality, ethically sourced ingredients, specifically excluding seed oils and using only free-range produce.',
            'Beyond the plate, the cafe serves as a community hub with a mission: a portion of their revenue is dedicated to rescuing and supporting Bali\'s local dog population.',
            'Vonzie Studio was tasked with creating a digital home for the brand that reflects its dual identity as a premium health-conscious eatery and a philanthropic organization.',
        ]}
        challengeIntro="The client needed a digital presence that could achieve three distinct goals:"
        challenges={[
            { label: 'Brand Positioning', text: 'Differentiate the cafe in the competitive Canggu market by highlighting its "no seed oil" and "free-range" USP.' },
            { label: 'Operational Efficiency', text: 'Provide an easy way for guests to view the menu and book tables in real-time.' },
            { label: 'Mission Transparency', text: 'Clearly communicate their commitment to dog rescue to build trust and community loyalty.' },
        ]}
        midImage={{
            src: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop',
            alt: 'Minimalist coastal web design aesthetics used for The Dog House Cafe digital platform in Bali',
        }}
        solutionIntro="Vonzie Studio developed a custom-built website (thedoghousebali.com) designed for high conversion and seamless user experience."
        features={[
            { title: 'Identity-Forward Design', desc: 'A clean, modern aesthetic that mirrors the cafe\'s "mindful" approach. The UI uses warm, approachable tones to bridge the gap between high-end culinary standards and the warmth of a community pet rescue.' },
            { title: 'Integrated Reservation System', desc: 'Implementation of a direct "Reserve a Table" functionality to capture bookings without third-party friction.' },
            { title: 'Dynamic Menu Display', desc: 'A mobile-optimized digital menu that allows tourists and locals to browse offerings (brunch, coffee, etc.) quickly while on the move.' },
            { title: 'Social Impact Storytelling', desc: 'Dedicated sections for "Happenings" and "About" that highlight their investment in Bali\'s street dogs, turning casual diners into mission-driven supporters.' },
            { title: 'SEO & Speed Optimization', desc: "As a custom build by Vonzie Studio, the site is optimized for fast loading on Bali's mobile networks and localized SEO to capture \"Cafe in Canggu\" search traffic." },
        ]}
        secondaryImage={{
            src: '/assets/projects/doghousebali-noseedoils.webp',
            alt: 'High conversion landing page design highlighting the 100% Healthy 0% Seed Oils mission statement',
        }}
        resultsIntro="The partnership resulted in a professional, scalable platform that has helped The Dog House Bali:"
        results={[
            { title: 'Establish Authority', desc: 'Solidified their reputation as the go-to spot for "clean eaters" in Bali.' },
            { title: 'Drive Foot Traffic', desc: 'Increased table bookings through a frictionless digital reservation flow.' },
            { title: 'Community Growth', desc: 'Successfully linked the dining experience to their social cause, fostering a loyal following of "mindful" consumers and dog lovers.' },
        ]}
        quote={{
            text: "Vonzie Studio took the 'Conscious Cooking' ethos and translated it into a 'Conscious Digital Experience.' By focusing on the unique health benefits and the social mission, the website doesn't just sell food; it sells a movement.",
            variant: 'dark',
        }}
        cta={{
            tagline: 'Ready to upgrade?',
            heading: 'Build your own digital presence.',
        }}
    />
);

export default ProjectDogHouse;

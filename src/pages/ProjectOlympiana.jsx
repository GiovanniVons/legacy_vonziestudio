import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectOlympiana = () => (
    <CaseStudyLayout
        meta={{
            title: 'Olympiana Creamery',
            seoTitle: 'Case Study: Olympiana Creamery | Vonzie Studio Projects',
            seoDescription: 'How Vonzie Studio crafted a cinematic storytelling website for Olympiana Creamery, the only farmstead Greek cheese brand in the United States.',
            seoUrl: 'https://vonzie.studio/projects/olympiana-creamery',
            seoImage: 'https://vonzie.studio/assets/projects/olympiana.jpg',
            seoKeywords: 'Olympiana Creamery, Greek cheese website, farmstead dairy branding, artisan food web design, storytelling website',
            client: 'Olympiana Creamery',
            tier: 'Tier_02',
            siteUrl: 'https://olympiana-creamery.vonzie-host.com',
            location: 'Boston / Greece',
            industry: 'Food & Bev / Artisan Dairy',
        }}
        heroImage={{
            src: '/assets/projects/olympiana.webp',
            alt: "Grass-fed sheep grazing on Olympiana Creamery's farmstead in the Greek countryside",
        }}
        overview={[
            'Olympiana Creamery is the only farmstead Greek cheese brand in the United States. Founded in 2009 by Paul Hatziiliades, a Boston native with deep roots in Greek food culture, the company began by distributing family olive oil to James Beard award-winning restaurants across New England.',
            'That passion evolved into something bigger. In 2011, Paul established a fully off-grid, solar-powered sheep farm in the mountainous Arcadia region of Greece. Today, Olympiana produces grass-fed sheep feta, sheep butter, and sheep ghee using time-honored Greek methods and only fresh milk from their own flock and neighboring family farms.',
            'Vonzie Studio was brought on to build a digital home that could do justice to this story: a website that captures the heritage, the land, and the craft behind every product.',
        ]}
        challengeIntro="Olympiana needed a website that could bridge two continents, educate a market, and honor a tradition:"
        challenges={[
            { label: 'Heritage Translation', text: 'Conveying the authenticity of a centuries-old Greek cheesemaking tradition through a modern digital experience, without reducing it to marketing cliches.' },
            { label: 'Dual Identity', text: 'The brand lives between two worlds. Born in Boston, made in Greece. The site needed to honor both origins and make the transatlantic story feel seamless, not fragmented.' },
            { label: 'Product Education', text: 'Most American consumers default to cow or goat dairy. Olympiana needed to educate visitors on why sheep milk is different, why grass-fed matters, and what farmstead production actually means.' },
        ]}
        solutionIntro="Vonzie Studio designed a cinematic, narrative-driven website that lets the story sell the product. Every section is sequenced to deepen the visitor's connection to the brand before presenting anything for sale."
        features={[
            { title: 'Cinematic Storytelling Design', desc: 'Full-bleed hero imagery of the Greek farmstead paired with layered serif typography creates an editorial, magazine-quality feel. The visual language evokes the warmth of the Mediterranean landscape and the heritage of the brand.' },
            { title: 'Origin Narrative Architecture', desc: "The site is structured to walk visitors through the 'Born in Boston, Made in Greece' journey, building an emotional connection to the land, the animals, and the family before ever presenting a product." },
            { title: 'Farm Transparency Section', desc: 'A dedicated farmstead page showcases the solar-powered, fully off-grid operation with real sustainability credentials. Visitors can see the farm, the sheep, and the process that makes Olympiana different.' },
            { title: 'Product-Forward Layout', desc: 'Clean product presentation emphasizing the unique value propositions: 100% sheep milk, grass-fed, no fillers, 85% butterfat. Each product tells its own story of provenance and craft.' },
            { title: 'Vonzie Hosting & Performance', desc: 'Globally-optimized hosting ensures the image-heavy storytelling site loads quickly for US-based consumers, maintaining the cinematic experience without sacrificing speed.' },
        ]}
        resultsIntro="The new digital presence gave Olympiana Creamery a platform that matches the quality of their craft:"
        results={[
            { title: 'Authentic Brand Presence', desc: 'A digital experience that matches the artisanal quality of the product itself, giving Olympiana a platform worthy of their heritage and craft.' },
            { title: 'Story-Driven Conversion', desc: 'Visitors experience the farm, the heritage, and the values before ever seeing a product, building trust and desire through narrative rather than hard selling.' },
            { title: 'Sustainability Credibility', desc: 'Transparent presentation of the off-grid solar farm operation gives real substance to their environmental claims, resonating with conscious consumers.' },
        ]}
        quote={{
            text: "Olympiana Creamery doesn't just sell cheese. They sell a connection to the land, the animals, and a centuries-old tradition. Vonzie Studio built a digital home that lets visitors feel the Greek sun, hear the sheep, and understand why this milk is different -- before they ever taste it.",
            variant: 'dark',
        }}
        cta={{
            tagline: 'Have a story worth telling?',
            heading: "Let's build something authentic.",
        }}
    />
);

export default ProjectOlympiana;

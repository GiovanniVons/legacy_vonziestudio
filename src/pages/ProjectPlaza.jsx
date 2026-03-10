import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectPlaza = () => (
    <CaseStudyLayout
        meta={{
            title: 'Plaza de Vogel',
            seoTitle: 'Case Study: Plaza de Vogel | Vonzie Studio Projects',
            seoDescription: 'Explore how Vonzie Studio built the custom digital platform for Plaza de Vogel, separating a family restaurant and fast-paced cafeteria into one hybrid experience.',
            seoUrl: 'https://vonzie.studio/projects/plaza-de-vogel',
            seoImage: 'https://vonzie.studio/assets/plaza%20de%20vogel.avif',
            seoKeywords: 'Plaza de Vogel Hengstdijk, family restaurant website, cafeteria online ordering, Netherlands hospitality design',
            client: 'Plaza de Vogel',
            tier: 'Tier_02',
            tierBadge: { label: 'Tier_02', subtitle: 'Performance Architecture' },
            siteUrl: 'https://plazadevogel.com',
            location: 'Hengstdijk, NL',
            industry: 'Family Restaurant & Cafeteria',
        }}
        heroImage={{
            src: '/assets/plaza de vogel.avif',
            alt: 'High traffic family restaurant and cafeteria web architecture built for Plaza de Vogel Hengstdijk',
        }}
        overview={[
            'Plaza de Vogel is a beloved family destination located in Hengstdijk, near Hulst. Known for its warm, no-nonsense Zeeuws-Vlaanderen hospitality, the venue serves a dual purpose: it is both an expansive family restaurant offering fresh, accessible dining, and the fastest, most popular cafeteria (snackbar) in the region.',
            'Beyond food, it\'s a haven for families, offering an indoor swimming pool, playgrounds, a spray park, and a petting zoo.',
            'As they approached their busy season, Vonzie Studio was commissioned to entirely rebuild their digital presence. The goal was to create a modern, high-performing website that perfectly balances the diverse offerings of the venue while significantly streamlining backend operations for the management team.',
        ]}
        challengeIntro="Plaza de Vogel operates on high volume and caters to very different customer needs simultaneously. They required a digital identity that could solve the following operational hurdles:"
        challenges={[
            { label: 'Dual-Identity Management', text: 'Clearly separating the "Family Restaurant" (which requires table reservations and a relaxed dining atmosphere) from the "Cafeteria" (focused on speed, takeout, and online ordering) without confusing the user.' },
            { label: 'Menu Agility', text: 'The management team needed to be able to update seasonal dishes, pricing, and cafeteria specials on the fly without writing code or waiting on a developer.' },
            { label: 'Complex Group Bookings', text: 'The venue hosts numerous kids\' parties (kinderfeestjes), weddings, and large group events. The previous process of handling these inquiries manually was time-consuming and prone to friction.' },
        ]}
        midImage={{
            src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2574&auto=format&fit=crop',
            alt: 'Dynamic event booking form and family restaurant reservation system interface',
        }}
        solutionIntro="Vonzie Studio developed a fully custom-built platform using Webflow, designed to handle high traffic and deliver a flawless user experience for both guests and the internal team."
        features={[
            { title: 'Distinct User Journeys', desc: 'Structured site architecture to instantly segment visitors. The UI visually and functionally separates the Restaurant and the Cafeteria. Restaurant visitors go to \'Reserve a Table\', while Cafeteria visitors go to online ordering.' },
            { title: 'Fully Dynamic Menu Management', desc: 'A custom Content Management System (CMS) allows the team to easily edit, hide, or update menu items in real-time. This keeps both the digital menu and downloadable PDFs perfectly synced.' },
            { title: 'Dynamic Event Forms', desc: "To streamline group bookings, we implemented intelligent dynamic forms. Building a kids' party package or requesting a family buffet quote adapts to user inputs before it even reaches the inbox." },
            { title: 'Atmospheric & Family-Centric UI', desc: "The design uses warm, inviting visuals highlighting the venue's greatest assets: fresh food, friendly service, and endless fun for children." },
        ]}
        kpis={{
            intro: 'Because this project is freshly launched, our partnership transitions into an active growth phase. In our upcoming quarterly optimization round, we are actively tracking and forecasting growth across three primary APIs:',
            cards: [
                { icon: 'Activity', title: 'Bookings (Guests Generated)', value: '+25-30%', description: 'By minimizing booking friction and integrating direct table reservations alongside quick cafeteria ordering, we project a 25-30% increase in digital conversions.' },
                { icon: 'Users', title: 'Website Visitor Retention', value: '+40% Session', description: 'With the improved mobile-first design, faster loading speeds, and clear navigation, we anticipate a significant drop in bounce rates as visitors explore the menus and events.' },
                { icon: 'Search', title: 'Local SEO Dominance', value: 'Target: #1', description: 'Built with best-in-class technical SEO, the site is primed to capture regional search traffic for "Familierestaurant Hulst" and "Kinderfeestje Zeeuws-Vlaanderen".' },
            ],
        }}
        quote={{
            text: "Plaza de Vogel is all about bringing people together effortlessly. With this fully custom build, Vonzie Studio ensured that the digital experience matches the physical one: fast, friendly, and built for everyone. By automating the heavy lifting... the team can focus on what they do best.",
            variant: 'light',
        }}
        cta={{
            tagline: 'Looking for a custom digital solution?',
            heading: 'Discover more at vonzie.studio',
        }}
    />
);

export default ProjectPlaza;

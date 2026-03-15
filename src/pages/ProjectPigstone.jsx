import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectPigstone = () => (
    <CaseStudyLayout
        meta={{
            title: 'Pigstone Taphouse',
            seoTitle: 'Case Study: Pigstone Taphouse | Vonzie Studio Projects',
            seoDescription: "Explore how Vonzie Studio built the digital gateway for Pigstone Taphouse, blending a European craft brewery with Bali's coastal skate scene.",
            seoUrl: 'https://vonzie.studio/projects/pigstone-taphouse',
            seoImage: 'https://vonzie.studio/assets/projects/pigstone.jpg',
            seoKeywords: 'Pigstone Taphouse, Kedungu web design, Bali restaurant website, hospitality digital agency',
            client: 'Pigstone Taphouse',
            tier: 'Tier_01',
            siteUrl: 'https://pigstonetaphouse.vonzie-host.com',
            location: 'Kedungu, Bali',
            industry: 'Hospitality / Craft Brewery',
        }}
        heroImage={{
            src: '/assets/projects/pigstone.webp',
            alt: "Atmospheric hospitality web design for Pigstone Taphouse combining craft brewery UI with Bali's coastal skate culture",
        }}
        overview={[
            "Pigstone Taphouse is a cornerstone of the Kedungu surf scene, blending the energy of a classic European beer garden with the laid-back coastal vibes of Bali.",
            'It is a multi-concept venue featuring craft beers brewed by European master brewers, authentic Italian cuisine (notably wood-fired pizzas and handmade pastas), and a unique lifestyle hub that includes a skate bowl, live music, and boutique retail shops.',
            'Vonzie Studio was engaged to build a comprehensive digital presence (pigstonetaphouse.com) that captures the "Good beer, Great waves, No bad days" ethos of the brand.',
        ]}
        challengeIntro="As Kedungu emerges as a new hotspot in Bali, Pigstone Taphouse needed a digital identity that could:"
        challenges={[
            { label: 'Merge Diverse Offerings', text: 'Seamlessly present their craft brewery, high-end Italian kitchen, and event-centric "play" space (skate bowl/live music) under one cohesive digital roof.' },
            { label: 'Target a Specific Demographic', text: 'Appeal to the "digital nomad" and "surf-traveler" community who value authenticity and high-quality food over typical tourist traps.' },
            { label: 'Operational Integration', text: 'Manage high-traffic inquiries for their Sunday Markets, live music nights, and daily reservations.' },
        ]}
        midImage={{
            src: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?q=80&w=2671&auto=format&fit=crop',
            alt: 'Segmented digital menu interface for authentic Italian cuisine and wood-fired pizzas',
        }}
        solutionIntro='Vonzie Studio designed and deployed a high-performance website tailored for the mobile-first traveler while maintaining a "classy yet casual" aesthetic.'
        features={[
            { title: 'Atmospheric Visual Design', desc: 'The site utilizes high-impact imagery and a "laid-back coastal" UI to transport users to the venue. The design balances the grit of a skate park with the refinement of an Italian taphouse.' },
            { title: 'Segmented Digital Menus', desc: 'Real-time access to separate Breakfast, Food, Drink, and Dessert menus. This allows the kitchen to highlight specific items (like their signature Pappardelle Bolognese or craft beer selection) based on the time of day.' },
            { title: '"Play" & Event Integration', desc: 'A dedicated section for happenings (Sunday Markets, live bands, and skate sessions) ensures the venue is perceived as a community hub rather than just a restaurant.' },
            { title: 'Accessibility & UX', desc: 'Integrated accessibility features (text scaling, readable fonts) and a streamlined "Save Your Seat" reservation flow to maximize conversion from social media traffic.' },
            { title: 'Localized SEO', desc: 'Strategically optimized for the "Kedungu/Tabanan" area to capture traffic from travelers looking for alternatives to the crowded Canggu scene.' },
        ]}
        secondaryImage={{
            src: 'https://images.unsplash.com/photo-1564982752979-3f7bc974d29a?q=80&w=2574&auto=format&fit=crop',
            alt: 'Event integration module showcasing live bands and skate bowl sessions at Pigstone Taphouse',
        }}
        resultsIntro="The digital platform has become a vital tool in Pigstone Taphouse's growth within the Tabanan Regency:"
        results={[
            { title: 'Destination Status', desc: 'Elevated the venue from a local "hidden gem" to a destination for surfers and foodies across Bali.' },
            { title: 'Community Engagement', desc: 'Provided a central hub for event updates, leading to increased attendance at their weekly live music and market events.' },
            { title: 'Operational Flow', desc: 'Reduced friction in the booking process, allowing the staff to focus on the "No Rush" service experience while the website handles the logistics.' },
        ]}
        quote={{
            text: "Vonzie Studio didn't just build a website; they built a digital gateway to the Kedungu lifestyle. By capturing the soul of Pigstone, from the skate bowl to the brew tank, the site invites users to experience the 'soul of paradise' before they even arrive.",
            variant: 'dark',
        }}
        cta={{
            tagline: "Elevate your brand's digital footprint.",
            heading: 'Discover more at vonzie.studio',
        }}
    />
);

export default ProjectPigstone;

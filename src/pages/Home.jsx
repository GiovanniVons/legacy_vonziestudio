import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Philosophy from '../components/Philosophy';
import Protocol from '../components/Protocol';
import Pricing from '../components/Pricing';
import MembershipContext from '../components/MembershipContext';
import HomeCaseStudies from '../components/HomeCaseStudies';
import HomeInsights from '../components/HomeInsights';
import FAQSchema from '../components/FAQSchema';
import SEO from '../components/SEO';

const homeFaqs = [
    {
        question: "What's included in the monthly retainer?",
        answer: "Every retainer includes full licenses for Vonzie ReMesa (reservation and guest management, no per-cover fees), Vonzie Nexus (GDPR compliance and cookie consent), enterprise-grade hosting, continuous security monitoring, and localized SEO optimization. These tools alone cost €55–€95/month if sourced independently."
    },
    {
        question: "Do I really get my website in 24 hours?",
        answer: "Yes. Complete our automated onboarding diagnostic (~15 minutes), deliver your brand assets and menu, and we deploy your fully operational website within 24 hours. No drawn-out agency meetings, no weeks of waiting."
    },
    {
        question: "What happens after my website launches?",
        answer: "Launch is just the start. We continuously gather user behavior data, monitor conversion paths, and make informed iterations to maximize your ROI. Performance tier clients receive quarterly optimization rounds based on heatmaps and analytics."
    }
];

const Home = () => {
    return (
        <>
            <SEO
                title="Vonzie Studio | High-Performance Websites for Restaurants"
                description="We design and develop custom, high-converting digital architecture exclusively for the hospitality industry. Scale your restaurant with Vonzie Studio."
            />
            <Hero />
            <Features />
            <Philosophy />

            <div className="h-32 bg-background w-full" />
            <div className="relative z-10 bg-background border-t-0 -mt-10 pt-10 rounded-t-[4rem]">
                <Protocol />
                <HomeCaseStudies />
                <Pricing />
            </div>

            <MembershipContext variant="home" />
            <HomeInsights />
            <FAQSchema faqs={homeFaqs} />
        </>
    );
};

export default Home;

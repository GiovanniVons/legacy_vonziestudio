import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Philosophy from '../components/Philosophy';
import Protocol from '../components/Protocol';
import Pricing from '../components/Pricing';
import HomeInsights from '../components/HomeInsights';
import FAQSchema from '../components/FAQSchema';
import SEO from '../components/SEO';

const homeFaqs = [
    {
        question: "What does Vonzie Studio do?",
        answer: "Vonzie Studio designs and builds high-performance, custom web architecture exclusively for the hospitality and restaurant industry."
    },
    {
        question: "How fast can you build a restaurant website?",
        answer: "With our streamlined AI-powered workflow, we can design, build, and launch a fully customized restaurant website in just 24 hours."
    },
    {
        question: "Do you use templates for your websites?",
        answer: "No, we do not use generic templates. Every site is custom-built with high-end cinematic design tailored specifically to your restaurant's brand."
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

            {/* Extra spacing block if needed for flow */}
            <div className="h-32 bg-background w-full" />

            <div className="relative z-10 bg-background border-t-0 -mt-10 pt-10 rounded-t-[4rem]">
                <Protocol />
                <Pricing />
            </div>

            <HomeInsights />
            <FAQSchema faqs={homeFaqs} />
        </>
    );
};

export default Home;

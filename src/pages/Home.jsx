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
import { useLang } from '../context/LanguageContext';
import { seo, homeFaqs as homeFaqsCopy } from '../data/copy/home';

const Home = () => {
    const { t } = useLang();

    const homeFaqs = homeFaqsCopy.map(f => ({
        question: t(f.question),
        answer: t(f.answer),
    }));

    return (
        <>
            <SEO
                title={t(seo.title)}
                description={t(seo.description)}
            />
            <Hero />
            <Features />
            <Philosophy />

            <div className="relative z-10 bg-background -mt-16 pt-16 rounded-t-[4rem] shadow-[0_-20px_40px_rgba(0,0,0,0.15)]">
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

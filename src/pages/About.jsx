import React, { useEffect, useRef } from 'react';
import LangLink from '../components/LangLink';
import gsap from 'gsap';
import { Helmet } from 'react-helmet-async';
import { Target, Zap, TrendingUp } from 'lucide-react';
import SEO from '../components/SEO';
import FAQSchema from '../components/FAQSchema';
import { useLang } from '../context/LanguageContext';
import {
    aboutSeo, aboutHero, aboutPillars, aboutFounder,
    aboutCredential, aboutValues, aboutBrandValues, aboutFaqs,
} from '../data/copy/about';

const About = () => {
    const { t } = useLang();
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".about-reveal", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                delay: 0.2
            });

            gsap.from(".value-card", {
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".values-grid",
                    start: "top 80%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const faqsResolved = aboutFaqs.map(f => ({
        question: t(f.question),
        answer: t(f.answer),
    }));

    return (
        <div ref={containerRef} className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <SEO
                title={t(aboutSeo.title)}
                description={t(aboutSeo.description)}
            />
            {/* Hero / Mission */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-32 pt-8">
                {/* Left: Mission + Quote */}
                <div className="md:col-span-7">
                    <h1 className="about-reveal font-heading font-bold text-fluid-hero text-primary tracking-tight leading-[1.1] mb-8">
                        {t(aboutHero.heading)}
                    </h1>
                    <p className="about-reveal font-drama italic text-3xl md:text-5xl text-primary/80 leading-tight mb-12">
                        {t(aboutHero.quote)}
                    </p>
                    <p className="about-reveal font-sans text-lg text-textdark/70 max-w-2xl leading-relaxed">
                        {t(aboutHero.body)}
                    </p>
                </div>

                {/* Right: 3 Pillars stacked */}
                <div className="md:col-span-4 md:col-start-9 flex flex-col gap-8 about-reveal md:pt-4">
                    <div className="border-l-2 border-accent/30 pl-6">
                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-3 text-accent">
                            <Target className="w-5 h-5" />
                        </div>
                        <h4 className="font-heading font-bold text-xl text-primary mb-1">{t(aboutPillars.cheaper.title)}</h4>
                        <p className="font-sans text-sm text-textdark/60">{t(aboutPillars.cheaper.desc)}</p>
                    </div>
                    <div className="border-l-2 border-accent/30 pl-6">
                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-3 text-accent">
                            <Zap className="w-5 h-5" />
                        </div>
                        <h4 className="font-heading font-bold text-xl text-primary mb-1">{t(aboutPillars.faster.title)}</h4>
                        <p className="font-sans text-sm text-textdark/60">{t(aboutPillars.faster.desc)}</p>
                    </div>
                    <div className="border-l-2 border-accent/30 pl-6">
                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-3 text-accent">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <h4 className="font-heading font-bold text-xl text-primary mb-1">{t(aboutPillars.better.title)}</h4>
                        <p className="font-sans text-sm text-textdark/60">{t(aboutPillars.better.desc)}</p>
                    </div>
                </div>
            </div>

            {/* The Founder */}
            <Helmet>
                <script src="https://fast.wistia.com/player.js" async />
                <script src="https://fast.wistia.com/embed/gpsusksbu0.js" async type="module" />
                <style>{`wistia-player[media-id='gpsusksbu0']:not(:defined) { background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/gpsusksbu0/swatch'); display: block; filter: blur(5px); padding-top:56.25%; }`}</style>
            </Helmet>

            <div className="about-reveal mb-32 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-center">
                <div className="md:col-span-5 md:-ml-12 bg-primary/5 rounded-[2rem] overflow-hidden relative drop-shadow-2xl">
                    <wistia-player media-id="gpsusksbu0" aspect="1.7777777777777777"></wistia-player>
                </div>
                <div className="md:col-span-6 md:col-start-7">
                    <span className="font-data text-accent font-bold text-sm tracking-widest mb-4 block">{t(aboutFounder.label)}</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-6">{t(aboutFounder.name)}</h2>
                    <p className="font-sans text-lg text-textdark/70 mb-6">
                        {t(aboutFounder.bio1)}
                    </p>
                    <p className="font-sans text-lg text-textdark/70">
                        {t(aboutFounder.bio2)}
                    </p>
                </div>
            </div>

            {/* Credentials */}
            <div className="about-reveal mb-32 flex items-center gap-4 border border-primary/10 rounded-[2rem] px-8 py-6 bg-primary/[0.02]">
                <LangLink to="/webflow" className="flex items-center gap-4 group">
                    <img src="/assets/certified_partner_badge_blue.svg" alt="Webflow Certified Expert" className="h-10 w-auto opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div>
                        <p className="font-heading font-bold text-primary text-sm group-hover:text-accent transition-colors">{t(aboutCredential.title)}</p>
                        <p className="font-data text-xs text-textdark/40 tracking-widest uppercase">{t(aboutCredential.subtitle)}</p>
                    </div>
                </LangLink>
            </div>

            {/* Value Proposition Grid */}
            <div className="values-grid mb-32">
                <h2 className="font-heading font-bold text-4xl text-primary mb-12">{t(aboutValues.heading)}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">{t(aboutValues.industryFocus.title)}</h3>
                        <p className="font-sans text-textdark/70">{t(aboutValues.industryFocus.desc)}</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">{t(aboutValues.integratedApps.title)}</h3>
                        <p className="font-sans text-textdark/70">{t(aboutValues.integratedApps.desc)}</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">{t(aboutValues.efficiency.title)}</h3>
                        <p className="font-sans text-textdark/70">{t(aboutValues.efficiency.desc)}</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">{t(aboutValues.aiReady.title)}</h3>
                        <p className="font-sans text-textdark/70">{t(aboutValues.aiReady.desc)}</p>
                    </div>
                </div>
                <p className="font-sans text-xs text-textdark/40 mt-6 italic">{t(aboutValues.footnote)}</p>
            </div>

            {/* Core Values List */}
            <div className="bg-primary text-background rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.2),transparent_70%)] pointer-events-none mix-blend-screen" />

                <h2 className="font-heading font-bold text-4xl mb-12 relative z-10">{t(aboutBrandValues.heading)}</h2>

                <div className="space-y-8 relative z-10">
                    {aboutBrandValues.values.map((val, i) => (
                        <div key={i} className={`border-t border-white/20 pt-8${i === aboutBrandValues.values.length - 1 ? ' pb-8' : ''}`}>
                            <h3 className="font-data text-background/70 font-bold tracking-widest text-sm mb-2">{t(val.label)}</h3>
                            <p className="font-sans text-xl text-background/80 max-w-2xl">{t(val.desc)}</p>
                        </div>
                    ))}
                </div>
            </div>

            <FAQSchema faqs={faqsResolved} />
        </div>
    );
};

export default About;

import React, { useEffect, useRef } from 'react';
import LangLink from '../components/LangLink';
import gsap from 'gsap';
import { Helmet } from 'react-helmet-async';
import SEO from '../components/SEO';
import FAQSchema from '../components/FAQSchema';
import { useLang } from '../context/LanguageContext';
import {
    aboutSeo, aboutHero, aboutProblem, aboutAnswer, aboutFounder,
    aboutCredential, aboutBrandValues, aboutFaqs,
} from '../data/copy/about';

const About = () => {
    const { t } = useLang();
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.about-reveal', {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.2,
            });

            gsap.from('.problem-reveal', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.problem-section',
                    start: 'top 70%',
                },
            });

            gsap.from('.answer-reveal', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.answer-section',
                    start: 'top 70%',
                },
            });

            gsap.from('.value-item', {
                y: 40,
                opacity: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.values-section',
                    start: 'top 75%',
                },
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const faqsResolved = aboutFaqs.map(f => ({
        question: t(f.question),
        answer: t(f.answer),
    }));

    return (
        <div ref={containerRef} className="pt-32 pb-24">
            <SEO
                title={t(aboutSeo.title)}
                description={t(aboutSeo.description)}
            />

            {/* ---- 1. Hero: Why we exist ---- */}
            <div className="max-w-4xl mx-auto px-6 mb-32 pt-8">
                <h1 className="about-reveal font-heading font-bold text-fluid-hero text-primary tracking-tight leading-[1.1] mb-8">
                    {t(aboutHero.heading)}
                </h1>
                <p className="about-reveal font-drama italic text-3xl md:text-5xl text-primary/80 leading-tight mb-12 max-w-3xl">
                    {t(aboutHero.statement)}
                </p>
                <p className="about-reveal font-sans text-lg md:text-xl text-textdark/70 max-w-2xl leading-relaxed">
                    {t(aboutHero.body)}
                </p>
            </div>

            {/* ---- 2. The Problem ---- */}
            <div className="problem-section bg-textdark text-background rounded-[3rem] mx-4 md:mx-auto max-w-[96%] p-12 md:p-24 mb-32 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.12),transparent_70%)] pointer-events-none" />

                <div className="relative z-10 max-w-3xl">
                    <h2 className="problem-reveal font-heading font-bold text-3xl md:text-4xl text-background tracking-tight mb-12">
                        {t(aboutProblem.heading)}
                    </h2>
                    {aboutProblem.paragraphs.map((para, i) => (
                        <p
                            key={i}
                            className={`problem-reveal font-sans text-lg md:text-xl leading-relaxed ${
                                i === aboutProblem.paragraphs.length - 1
                                    ? 'text-accent font-medium mt-8'
                                    : 'text-background/70 mb-6'
                            }`}
                        >
                            {t(para)}
                        </p>
                    ))}
                </div>
            </div>

            {/* ---- 3. Our Answer ---- */}
            <div className="answer-section max-w-4xl mx-auto px-6 mb-32">
                <h2 className="answer-reveal font-heading font-bold text-3xl md:text-4xl text-primary tracking-tight mb-12">
                    {t(aboutAnswer.heading)}
                </h2>
                <div className="max-w-2xl flex flex-col gap-6">
                    {aboutAnswer.paragraphs.map((para, i) => (
                        <p key={i} className="answer-reveal font-sans text-lg text-textdark/70 leading-relaxed">
                            {t(para)}
                        </p>
                    ))}
                </div>
            </div>

            {/* ---- 4. The Founder ---- */}
            <Helmet>
                <script src="https://fast.wistia.com/player.js" async />
                <script src="https://fast.wistia.com/embed/gpsusksbu0.js" async type="module" />
                <style>{`wistia-player[media-id='gpsusksbu0']:not(:defined) { background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/gpsusksbu0/swatch'); display: block; filter: blur(5px); padding-top:56.25%; }`}</style>
            </Helmet>

            <div className="max-w-7xl mx-auto px-6 mb-32">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-center">
                    <div className="md:col-span-5 bg-primary/5 rounded-[2rem] overflow-hidden relative drop-shadow-2xl">
                        <wistia-player media-id="gpsusksbu0" aspect="1.7777777777777777"></wistia-player>
                    </div>
                    <div className="md:col-span-6 md:col-start-7">
                        <span className="font-data text-accent font-bold text-sm tracking-widest mb-4 block">{t(aboutFounder.label)}</span>
                        <h2 className="font-heading font-bold text-4xl text-primary mb-6">{t(aboutFounder.name)}</h2>
                        <p className="font-sans text-lg text-textdark/70 mb-6 leading-relaxed">
                            {t(aboutFounder.bio1)}
                        </p>
                        <p className="font-sans text-lg text-textdark/70 mb-8 leading-relaxed">
                            {t(aboutFounder.bio2)}
                        </p>
                        {/* Webflow credential inline */}
                        <LangLink to="/webflow" className="inline-flex items-center gap-3 group">
                            <img src="/assets/certified_partner_badge_blue.svg" alt="Webflow Certified Expert" className="h-8 w-auto opacity-70 group-hover:opacity-100 transition-opacity" />
                            <div>
                                <p className="font-heading font-bold text-primary text-sm group-hover:text-accent transition-colors">{t(aboutCredential.title)}</p>
                                <p className="font-data text-xs text-textdark/40 tracking-widest uppercase">{t(aboutCredential.subtitle)}</p>
                            </div>
                        </LangLink>
                    </div>
                </div>
            </div>

            {/* ---- 5. Brand Values ---- */}
            <div className="values-section bg-primary text-background rounded-[3rem] mx-4 md:mx-auto max-w-[96%] p-12 md:p-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.2),transparent_70%)] pointer-events-none mix-blend-screen" />

                <h2 className="font-heading font-bold text-4xl mb-12 relative z-10">{t(aboutBrandValues.heading)}</h2>

                <div className="space-y-8 relative z-10">
                    {aboutBrandValues.values.map((val, i) => (
                        <div key={i} className={`value-item border-t border-white/20 pt-8${i === aboutBrandValues.values.length - 1 ? ' pb-8' : ''}`}>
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

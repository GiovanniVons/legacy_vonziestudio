import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, ArrowRight, ChevronDown, Layout, BarChart3, Globe, Settings, Utensils, Gauge } from 'lucide-react';
import SEO from '../components/SEO';
import LangLink from '../components/LangLink';
import { useLang } from '../context/LanguageContext';
import {
    webflowSeo,
    webflowSchemaData,
    webflowHero,
    webflowProblem,
    webflowSolution,
    webflowCapabilities,
    webflowCaseStudy,
    webflowPricingPath,
    webflowFaq,
    webflowCta,
    webflowStickyCta,
} from '../data/copy/misc';

const capabilityIcons = [
    <Utensils className="text-accent" size={24} />,
    <Layout className="text-accent" size={24} />,
    <BarChart3 className="text-accent" size={24} />,
    <Globe className="text-accent" size={24} />,
    <Settings className="text-accent" size={24} />,
    <Gauge className="text-accent" size={24} />,
];

const WebflowPage = () => {
    const { t } = useLang();
    const containerRef = useRef(null);
    const [openFaq, setOpenFaq] = useState(null);
    const [showStickyCta, setShowStickyCta] = useState(false);

    const seoSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: t(webflowSchemaData.name),
        provider: {
            '@type': 'Organization',
            name: 'Vonzie Studio',
            url: 'https://vonzie.studio',
        },
        description: t(webflowSchemaData.description),
        areaServed: 'Europe',
        serviceType: 'Web Development',
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.fade-up', {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.1,
            });

            gsap.utils.toArray('.scroll-reveal').forEach((el) => {
                gsap.from(el, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                    },
                });
            });

            gsap.utils.toArray('.stagger-reveal').forEach((container) => {
                gsap.from(container.querySelectorAll('.stagger-item'), {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: container,
                        start: 'top 85%',
                    },
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const heroHeight = window.innerHeight;
            const finalCta = document.getElementById('webflow-cta');
            const nearBottom = finalCta && finalCta.getBoundingClientRect().top < window.innerHeight;
            setShowStickyCta(scrollY > heroHeight * 0.8 && !nearBottom);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div ref={containerRef} className="font-sans">
            <SEO
                title={t(webflowSeo.title)}
                description={t(webflowSeo.description)}
                url="https://vonzie.studio/webflow"
                keywords={t(webflowSeo.keywords)}
                schema={seoSchema}
            />

            {/* ========== 1. HERO ========== */}
            <section className="bg-primary min-h-[85vh] flex flex-col justify-center relative overflow-hidden pt-32 pb-20 px-6 md:px-12 lg:px-24">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.15),transparent_70%)] pointer-events-none" />

                <div className="max-w-5xl">
                    <div className="fade-up mb-8">
                        <img
                            src="/assets/certified_partner_badge_blue.svg"
                            alt="Webflow Certified Expert Developer"
                            className="h-12 md:h-14 w-auto"
                        />
                    </div>
                    <p className="fade-up font-data text-background/50 text-xs tracking-[0.3em] uppercase mb-6">
                        {t(webflowHero.certifiedLabel)}
                    </p>
                    <h1 className="fade-up font-heading font-bold text-4xl md:text-6xl lg:text-8xl text-background tracking-tight leading-[1.05] mb-6">
                        {t(webflowHero.headingLine1)}<br />
                        {t(webflowHero.headingLine2)}
                    </h1>
                    <p className="fade-up text-background/60 text-lg md:text-xl max-w-2xl mb-10">
                        {t(webflowHero.description)}
                    </p>
                    <div className="fade-up flex flex-col sm:flex-row items-start gap-4">
                        <LangLink
                            to="/contact?source=webflow"
                            className="magnetic-button group overflow-hidden relative w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-background px-8 py-5 rounded-[2rem] font-sans font-medium text-lg transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03]"
                        >
                            <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {t(webflowHero.ctaPrimary)} <ArrowRight size={20} />
                            </span>
                        </LangLink>
                        <LangLink
                            to="/offers/performance"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-background/20 text-background/70 hover:text-background px-8 py-5 rounded-[2rem] font-sans font-medium text-lg transition-colors"
                        >
                            {t(webflowHero.ctaSecondary)}
                        </LangLink>
                    </div>

                    <div className="fade-up flex flex-wrap gap-4 mt-12">
                        {webflowHero.badges.map((badge, i) => (
                            <span
                                key={i}
                                className="font-data text-xs text-background/50 tracking-widest uppercase border border-background/10 rounded-full px-4 py-2"
                            >
                                {t(badge)}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 2. PROBLEM ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        {t(webflowProblem.sectionLabel)}
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-6 max-w-4xl">
                        {t(webflowProblem.heading)}
                    </h2>
                    <p className="scroll-reveal text-textdark/70 text-lg mb-16 max-w-3xl">
                        {t(webflowProblem.description)}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-reveal">
                        {webflowProblem.cards.map((item, i) => (
                            <div key={i} className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] p-6 md:p-8">
                                <h3 className="font-heading font-bold text-xl text-primary mb-3">{t(item.title)}</h3>
                                <p className="text-textdark/70 leading-relaxed">{t(item.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 3. CERTIFICATION + SOLUTION ========== */}
            <section className="bg-primary py-20 md:py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.12),transparent_70%)] pointer-events-none" />

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
                        <div className="md:w-2/3">
                            <p className="scroll-reveal font-data text-background/50 text-xs tracking-[0.3em] uppercase mb-4">
                                {t(webflowSolution.sectionLabel)}
                            </p>
                            <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-background tracking-tight mb-6">
                                {t(webflowSolution.heading)}
                            </h2>
                            <p className="scroll-reveal text-background/60 text-lg mb-8">
                                {t(webflowSolution.description)}
                            </p>
                            <ul className="space-y-4 scroll-reveal">
                                {webflowSolution.checkpoints.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-background/80">
                                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check size={12} className="text-accent" />
                                        </div>
                                        <span>{t(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="md:w-1/3 flex flex-col items-center gap-6 md:pt-16">
                            <div className="bg-background/5 border border-background/10 rounded-[2rem] p-8 text-center">
                                <img
                                    src="/assets/certified_partner_badge_blue.svg"
                                    alt="Webflow Certified Expert Developer"
                                    className="h-16 w-auto mx-auto mb-6"
                                />
                                <p className="font-heading font-bold text-xl text-background mb-2">{t(webflowSolution.certifiedTitle)}</p>
                                <p className="text-background/50 text-sm">
                                    {t(webflowSolution.certifiedDesc)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 4. CAPABILITIES GRID ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        {t(webflowCapabilities.sectionLabel)}
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-16">
                        {t(webflowCapabilities.heading)}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-reveal">
                        {webflowCapabilities.items.map((cap, i) => (
                            <div
                                key={i}
                                className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] p-8 hover:border-accent/30 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                                    {capabilityIcons[i]}
                                </div>
                                <h3 className="font-heading font-bold text-xl text-primary mb-3">{t(cap.title)}</h3>
                                <p className="text-textdark/70 text-sm leading-relaxed">{t(cap.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 5. CASE STUDY ========== */}
            <section className="bg-background pb-20 md:pb-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        {t(webflowCaseStudy.sectionLabel)}
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-12">
                        {t(webflowCaseStudy.heading)}
                    </h2>

                    <div className="scroll-reveal flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-full md:w-1/2 rounded-[2rem] overflow-hidden border border-primary/10">
                            <img
                                src="/assets/plaza de vogel.avif"
                                alt={t(webflowCaseStudy.imageAlt)}
                                loading="lazy"
                                decoding="async"
                                width="800"
                                height="500"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        <div className="w-full md:w-1/2">
                            <p className="text-textdark/70 text-lg mb-6 leading-relaxed">
                                {t(webflowCaseStudy.description)}
                            </p>
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                {webflowCaseStudy.kpis.map((kpi, i) => (
                                    <div key={i} className="bg-primary rounded-xl p-4 text-center">
                                        <p className="font-heading font-bold text-2xl md:text-3xl text-background mb-1">{kpi.value}</p>
                                        <p className="font-data text-[10px] text-background/50 tracking-widest uppercase">{t(kpi.label)}</p>
                                    </div>
                                ))}
                            </div>
                            <LangLink
                                to="/projects/plaza-de-vogel"
                                className="inline-flex items-center gap-2 text-accent font-sans font-medium hover:text-primary transition-colors"
                            >
                                {t(webflowCaseStudy.readFullStudy)} <ArrowRight size={16} />
                            </LangLink>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 6. PRICING PATH ========== */}
            <section className="bg-primary py-20 md:py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="max-w-5xl mx-auto relative z-10">
                    <p className="scroll-reveal font-data text-background/50 text-xs tracking-[0.3em] uppercase mb-4">
                        {t(webflowPricingPath.sectionLabel)}
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-background tracking-tight mb-4">
                        {t(webflowPricingPath.heading)}
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-16 max-w-2xl">
                        {t(webflowPricingPath.description)}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-reveal">
                        {/* Performance Tier */}
                        <div className="stagger-item bg-background/5 border border-background/10 rounded-[2rem] p-8 md:p-10">
                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src="/assets/certified_partner_badge_blue.svg"
                                    alt=""
                                    className="h-6 w-auto opacity-70"
                                />
                                <span className="font-data text-accent font-bold text-xs tracking-widest">{webflowPricingPath.performanceTier.tierLabel}</span>
                            </div>
                            <h3 className="font-heading font-bold text-3xl text-background mb-2">{t(webflowPricingPath.performanceTier.title)}</h3>
                            <p className="text-background/60 text-sm mb-6">
                                {t(webflowPricingPath.performanceTier.desc)}
                            </p>
                            <div className="border-t border-background/10 pt-6 mb-6">
                                <p className="font-heading text-4xl font-bold text-background mb-1">
                                    {webflowPricingPath.performanceTier.setup} <span className="text-lg font-normal text-background/50 font-sans">{t(webflowPricingPath.performanceTier.setupSuffix)}</span>
                                </p>
                                <p className="font-data text-xs text-background/50">{t(webflowPricingPath.performanceTier.retainer)}</p>
                            </div>
                            <ul className="space-y-3 text-sm text-background/60 mb-8">
                                {webflowPricingPath.performanceTier.features.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check size={14} className="text-accent mt-0.5 flex-shrink-0" />
                                        {t(item)}
                                    </li>
                                ))}
                            </ul>
                            <LangLink
                                to="/offers/performance"
                                className="magnetic-button w-full bg-accent text-background flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-bold hover:bg-[#B84E2D] transition-colors"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {t(webflowPricingPath.performanceTier.cta)} <ArrowRight size={16} />
                                </span>
                            </LangLink>
                        </div>

                        {/* Multi-Location Tier */}
                        <div className="stagger-item bg-background/5 border border-background/10 rounded-[2rem] p-8 md:p-10">
                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src="/assets/certified_partner_badge_blue.svg"
                                    alt=""
                                    className="h-6 w-auto opacity-70"
                                />
                                <span className="font-data text-background/50 font-bold text-xs tracking-widest">{webflowPricingPath.multiLocationTier.tierLabel}</span>
                            </div>
                            <h3 className="font-heading font-bold text-3xl text-background mb-2">{t(webflowPricingPath.multiLocationTier.title)}</h3>
                            <p className="text-background/60 text-sm mb-6">
                                {t(webflowPricingPath.multiLocationTier.desc)}
                            </p>
                            <div className="border-t border-background/10 pt-6 mb-6">
                                <p className="font-heading text-4xl font-bold text-background">{t(webflowPricingPath.multiLocationTier.customLabel)}</p>
                                <p className="font-data text-xs text-background/50">{t(webflowPricingPath.multiLocationTier.tailoredLabel)}</p>
                            </div>
                            <ul className="space-y-3 text-sm text-background/60 mb-8">
                                {webflowPricingPath.multiLocationTier.features.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check size={14} className="text-accent mt-0.5 flex-shrink-0" />
                                        {t(item)}
                                    </li>
                                ))}
                            </ul>
                            <LangLink
                                to="/offers/multi-location"
                                className="magnetic-button w-full border border-background/20 text-background flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-medium hover:bg-background/5 transition-colors"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {t(webflowPricingPath.multiLocationTier.cta)} <ArrowRight size={16} />
                                </span>
                            </LangLink>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== FAQ ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-3xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        {t(webflowFaq.sectionLabel)}
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-12">
                        {t(webflowFaq.heading)}
                    </h2>

                    <div className="space-y-4 stagger-reveal">
                        {webflowFaq.items.map((faq, i) => (
                            <div
                                key={i}
                                className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] overflow-hidden cursor-pointer"
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            >
                                <div className="flex items-center justify-between p-6 md:p-8">
                                    <h3 className="font-heading font-bold text-lg text-primary pr-4">{t(faq.q)}</h3>
                                    <ChevronDown
                                        size={20}
                                        className={`text-primary/40 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                                    />
                                </div>
                                <div
                                    className={`grid transition-all duration-300 ease-in-out ${openFaq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-textdark/70 leading-relaxed text-sm px-6 md:px-8 pb-6 md:pb-8">
                                            {t(faq.a)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 7. FINAL CTA ========== */}
            <section id="webflow-cta" className="bg-primary py-20 md:py-32 px-6 relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.12),transparent_70%)] pointer-events-none" />

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="scroll-reveal flex items-center gap-4 mb-8">
                        <img
                            src="/assets/certified_partner_badge_blue.svg"
                            alt=""
                            className="h-10 w-auto"
                        />
                    </div>
                    <h2 className="scroll-reveal font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-background tracking-tight mb-4">
                        {t(webflowCta.headingLine1)}<br />
                        <span className="text-accent">{t(webflowCta.headingAccent)}</span>
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-10 max-w-2xl">
                        {t(webflowCta.description)}
                    </p>
                    <div className="scroll-reveal flex flex-col sm:flex-row gap-4">
                        <LangLink
                            to="/contact?source=webflow"
                            className="magnetic-button group overflow-hidden relative inline-flex items-center gap-2 bg-accent text-background px-10 py-5 rounded-[2rem] font-sans font-bold text-lg transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] shadow-lg"
                        >
                            <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
                            <span className="relative z-10 flex items-center gap-2">
                                {t(webflowCta.ctaPrimary)} <ArrowRight size={20} />
                            </span>
                        </LangLink>
                        <LangLink
                            to="/assessment"
                            className="inline-flex items-center gap-2 border border-background/20 text-background/70 hover:text-background px-10 py-5 rounded-[2rem] font-sans font-medium text-lg transition-colors"
                        >
                            {t(webflowCta.ctaSecondary)}
                        </LangLink>
                    </div>
                </div>
            </section>

            {/* Sticky mobile CTA */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${showStickyCta ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
            >
                <div className="bg-primary/95 backdrop-blur-md border-t border-background/10 px-4 py-3 flex items-center justify-between">
                    <div>
                        <p className="font-heading font-bold text-background text-sm">{t(webflowStickyCta.title)}</p>
                        <p className="font-data text-background/40 text-[10px] tracking-wider">{t(webflowStickyCta.subtitle)}</p>
                    </div>
                    <LangLink
                        to="/contact?source=webflow"
                        className="bg-accent text-background px-5 py-2.5 rounded-full font-sans text-sm font-medium hover:bg-[#B84E2D] transition-colors"
                    >
                        {t(webflowStickyCta.button)}
                    </LangLink>
                </div>
            </div>
        </div>
    );
};

export default WebflowPage;

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import LangLink from '../components/LangLink';
import { useLang } from '../context/LanguageContext';
import { offersSeo, offersPage } from '../data/copy/offers';

const Offers = () => {
    const { t } = useLang();
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.fade-up', {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.1,
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="pt-32 pb-24 font-sans">
            <SEO
                title={t(offersSeo.title)}
                description={t(offersSeo.description)}
            />

            {/* ---- Hero ---- */}
            <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
                <h1 className="fade-up font-heading font-bold text-fluid-hero text-primary tracking-tight mb-6">
                    {t(offersPage.heading)}
                </h1>
                <p className="fade-up font-data text-textdark/60 text-sm tracking-widest uppercase mb-12">
                    {t(offersPage.tagline)}
                </p>
                <div className="fade-up inline-block">
                    <LangLink to="/assessment" className="magnetic-button block bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-[#B84E2D]">
                        <span className="relative z-10">{t(offersPage.findPlan)}</span>
                        <span className="hover-bg bg-white/20"></span>
                    </LangLink>
                </div>
            </div>

            {/* ---- Tier Cards ---- */}
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">

                    {/* Small Tier */}
                    <div className="fade-up bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col hover:border-accent/30 transition-colors">
                        <span className="font-data text-accent font-bold text-sm tracking-widest mb-4">TIER_01</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">{t(offersPage.tier1Title)}</h3>
                        <p className="text-textdark/60 text-sm mb-6">{t(offersPage.tier1Desc)}</p>
                        <div className="mb-8">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                €1,000 <span className="text-lg font-normal text-textdark/50 font-sans tracking-tight">{t(offersPage.tier1SetupLabel)}</span>
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">{t(offersPage.tier1Retainer)}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-textdark/80">
                            {offersPage.tier1Features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> {t(feature)}</li>
                            ))}
                        </ul>
                        <LangLink to="/offers/essential" className="magnetic-button flex items-center justify-center w-full border border-primary/20 bg-primary/5 px-6 h-14 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">{t(offersPage.viewDetails)}</span>
                        </LangLink>
                    </div>

                    {/* Performance Tier */}
                    <div className="fade-up bg-primary text-background rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col relative xl:-mt-6 z-10">
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent px-4 py-1 rounded-full text-xs font-data font-bold tracking-wider text-background shadow-lg">
                            {t(offersPage.recommended)}
                        </div>
                        <span className="font-data text-background/70 font-bold text-sm tracking-widest mb-4">TIER_02</span>
                        <h3 className="font-heading font-bold text-4xl mb-2 text-background">{t(offersPage.tier2Title)}</h3>
                        <p className="text-background/60 text-sm mb-6">{t(offersPage.tier2Desc)}</p>
                        <div className="mb-8 border-b border-white/10 pb-8">
                            <p className="font-heading text-5xl font-bold flex items-baseline gap-1 text-background">
                                €2,500 <span className="text-xl font-normal text-background/50 font-sans tracking-tight">{t(offersPage.tier2SetupLabel)}</span>
                            </p>
                            <p className="font-data text-xs text-background/50 mt-1">{t(offersPage.tier2Retainer)}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-background/80">
                            {offersPage.tier2Features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> {t(feature)}</li>
                            ))}
                        </ul>
                        <LangLink to="/offers/performance" className="magnetic-button flex items-center justify-center w-full border border-accent bg-accent/90 px-6 h-14 rounded-[2rem] font-sans font-medium hover:bg-accent transition-colors text-background">
                            <span className="relative z-10">{t(offersPage.viewDetails)}</span>
                        </LangLink>
                    </div>

                    {/* Multi-Location */}
                    <div className="fade-up bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col hover:border-accent/30 transition-colors">
                        <span className="font-data text-textdark/40 font-bold text-sm tracking-widest mb-4">TIER_03</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">{t(offersPage.tier3Title)}</h3>
                        <p className="text-textdark/60 text-sm mb-6">{t(offersPage.tier3Desc)}</p>
                        <div className="mb-8">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                {t(offersPage.tier3PriceLabel)}
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">{t(offersPage.tier3Retainer)}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-textdark/80">
                            {offersPage.tier3Features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-textdark/30 mt-1.5 flex-shrink-0" /> {t(feature)}</li>
                            ))}
                        </ul>
                        <LangLink to="/offers/multi-location" className="magnetic-button flex items-center justify-center w-full border border-primary/20 bg-primary/5 px-6 h-14 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">{t(offersPage.viewDetails)}</span>
                        </LangLink>
                    </div>
                </div>
            </div>

            {/* ---- Always Included strip ---- */}
            <div className="max-w-7xl mx-auto px-6 mb-32">
                <LangLink to="/ecosystem" className="fade-up border border-primary/10 rounded-[2rem] px-8 py-6 flex flex-col md:flex-row items-center gap-4 md:gap-8 hover:border-accent/30 transition-colors group block">
                    <p className="font-data text-xs text-primary font-bold tracking-widest uppercase shrink-0 group-hover:text-accent transition-colors">
                        {t(offersPage.alwaysIncludedHeading)}
                    </p>
                    <div className="hidden md:block w-px h-6 bg-primary/15" />
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2">
                        {offersPage.alwaysIncludedItems.map((item, i) => (
                            <span key={i} className="text-sm text-textdark/60 flex items-center gap-2">
                                {i > 0 && <span className="hidden md:inline text-primary/20">&middot;</span>}
                                {t(item)}
                            </span>
                        ))}
                    </div>
                </LangLink>
            </div>

            {/* ---- Sides & Extras ---- */}
            <div className="max-w-7xl mx-auto px-6 text-center mb-32">
                <h2 className="fade-up font-heading font-bold text-3xl text-primary tracking-tight mb-12">{t(offersPage.addonsHeading)}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {offersPage.addons.map((addon, i) => (
                        <div key={i} className={`px-8 py-6 rounded-xl hover:shadow-xl hover:-translate-y-1 group transition-all duration-300 ${
                            addon.isHighlighted
                                ? 'border border-accent/30 bg-accent/5 hover:bg-accent/10'
                                : 'border border-primary/20 bg-background hover:bg-white'
                        }`}>
                            <p className="font-sans font-bold text-primary mb-1 text-lg group-hover:text-accent transition-colors">{t(addon.title)}</p>
                            <p className={`font-data text-sm ${addon.isHighlighted ? 'text-accent font-bold' : 'text-textdark/60'}`}>
                                {typeof addon.price === 'object' ? t(addon.price) : addon.price}
                            </p>
                            {addon.note && (
                                <p className="text-xs text-textdark/50 mt-2">{t(addon.note)}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* ---- Closing CTA ---- */}
            <div className="max-w-3xl mx-auto px-6">
                <div className="fade-up bg-primary/5 border border-primary/15 rounded-[2rem] p-10 md:p-14 text-center">
                    <h2 className="font-heading font-bold text-3xl text-primary tracking-tight mb-3">
                        {t(offersPage.closingHeading)}
                    </h2>
                    <p className="text-textdark/60 mb-8 max-w-md mx-auto">
                        {t(offersPage.closingBody)}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <LangLink to="/contact" className="magnetic-button inline-flex items-center gap-2 bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-[#B84E2D] transition-colors">
                            <span className="relative z-10 flex items-center gap-2">
                                {t(offersPage.closingCtaPrimary)} <ArrowRight size={16} />
                            </span>
                        </LangLink>
                        <LangLink to="/assessment" className="magnetic-button inline-flex items-center gap-2 border border-primary/20 bg-background text-primary px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/5 transition-colors">
                            <span className="relative z-10">{t(offersPage.closingCtaSecondary)}</span>
                        </LangLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Offers;

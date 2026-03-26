import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import LangLink from './LangLink';
import { useLang } from '../context/LanguageContext';
import { pricing } from '../data/copy/home';

const Pricing = () => {
    const { t } = useLang();
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".pricing-card", {
                y: 60,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="pricing" ref={containerRef} className="py-32 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="font-heading font-bold text-fluid-section text-primary tracking-tight mb-4">
                        {t(pricing.heading)}
                    </h2>
                    <p className="font-data text-textdark/60 max-w-xl mx-auto uppercase tracking-widest text-sm">
                        {t(pricing.subheading)}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-7xl mx-auto">
                    {/* Tier 1 */}
                    <div className="pricing-card bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-accent font-bold text-sm tracking-widest mb-4">{pricing.tier1.label}</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">{t(pricing.tier1.title)}</h3>
                        <p className="font-sans text-textdark/60 text-sm mb-4">
                            {t(pricing.tier1.desc)}
                        </p>
                        <ul className="font-sans text-xs text-textdark/50 space-y-1.5 mb-6">
                            {pricing.tier1.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />{t(f)}</li>
                            ))}
                        </ul>
                        <div className="mb-8 mt-auto">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                {pricing.tier1.setup} <span className="text-lg font-normal text-textdark/50 font-sans tracking-tight">{t(pricing.tier1.setupLabel)}</span>
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">{t(pricing.tier1.retainer)}</p>
                        </div>
                        <LangLink to="/offers/essential" className="magnetic-button w-full border border-primary/20 bg-primary/5 flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/10 transition-colors text-primary">
                            <span className="relative z-10">{t(pricing.viewOfferDetails)}</span>
                        </LangLink>
                    </div>

                    {/* Tier 2 (Pops) */}
                    <div className="pricing-card bg-primary text-background rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col h-full relative z-10 xl:-mt-6 xl:-mb-6">
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent px-4 py-1 rounded-full text-xs font-data font-bold tracking-wider text-background shadow-lg">
                            {t(pricing.recommended)}
                        </div>
                        <span className="font-data text-background/70 font-bold text-sm tracking-widest mb-4">{pricing.tier2.label}</span>
                        <h3 className="font-heading font-bold text-4xl mb-2 text-background">{t(pricing.tier2.title)}</h3>
                        <p className="font-sans text-background/60 text-sm mb-4">
                            {t(pricing.tier2.desc)}
                        </p>
                        <ul className="font-sans text-xs text-background/50 space-y-1.5 mb-4">
                            {pricing.tier2.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />{t(f)}</li>
                            ))}
                        </ul>
                        <LangLink to="/webflow" className="flex items-center gap-2 mb-6 group">
                            <img src="/assets/certified_partner_badge_blue.svg" alt="" className="h-5 w-auto opacity-60 group-hover:opacity-90 transition-opacity" />
                            <span className="font-data text-[10px] text-background/40 group-hover:text-accent tracking-widest uppercase transition-colors">{t(pricing.tier2.webflowCertified)}</span>
                        </LangLink>
                        <div className="mb-8 mt-auto">
                            <p className="font-heading text-5xl font-bold flex items-baseline gap-1 text-background">
                                {pricing.tier2.setup} <span className="text-xl font-normal text-background/50 font-sans tracking-tight">{t(pricing.tier2.setupLabel)}</span>
                            </p>
                            <p className="font-data text-xs text-background/50 mt-1">{t(pricing.tier2.retainer)}</p>
                        </div>
                        <LangLink to="/offers/performance" className="magnetic-button w-full bg-accent text-background flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-bold shadow-lg hover:bg-[#B84E2D]">
                            <span className="relative z-10 flex items-center justify-center gap-2">{t(pricing.viewOfferDetails)}</span>
                            <span className="hover-bg bg-white/10"></span>
                        </LangLink>
                    </div>

                    {/* Tier 3 */}
                    <div className="pricing-card bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-textdark/40 font-bold text-sm tracking-widest mb-4">{pricing.tier3.label}</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">{t(pricing.tier3.title)}</h3>
                        <p className="font-sans text-textdark/60 text-sm mb-4">
                            {t(pricing.tier3.desc)}
                        </p>
                        <ul className="font-sans text-xs text-textdark/50 space-y-1.5 mb-6">
                            {pricing.tier3.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />{t(f)}</li>
                            ))}
                        </ul>
                        <div className="mb-8 mt-auto">
                            <p className="font-heading text-4xl font-bold flex items-baseline gap-1">
                                {t(pricing.tier3.customLabel)}
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">{t(pricing.tier3.tailoredLabel)}</p>
                        </div>
                        <LangLink to="/offers/multi-location" className="magnetic-button w-full border border-primary/20 bg-primary/5 flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">{t(pricing.viewOfferDetails)}</span>
                        </LangLink>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;

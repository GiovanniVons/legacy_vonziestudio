import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import SEO from './SEO';
import LangLink from './LangLink';
import { useLang } from '../context/LanguageContext';

/**
 * Shared layout for tier detail pages (Essential, Performance, Multi).
 *
 * 4 sections:
 *   1. Hero with persona anchor
 *   2. Package card with integrated retainer
 *   3. Tier differentiator (unique per tier, passed as children)
 *   4. Closing CTA
 */
const TierDetailLayout = ({
    seo,
    data,
    theme = 'light',
    children, // tier-specific differentiator content
}) => {
    const { t } = useLang();
    const containerRef = useRef(null);

    const isDark = theme === 'dark';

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
        }, containerRef);
        return () => ctx.revert();
    }, []);

    // Color helpers based on theme
    const textPrimary = isDark ? 'text-background' : 'text-primary';
    const textMuted = isDark ? 'text-background/70' : 'text-textdark/70';
    const textFaint = isDark ? 'text-background/50' : 'text-textdark/50';
    const cardBg = isDark ? 'bg-background/5 border-white/10' : 'bg-white/50 border-primary/10';
    const pricingBg = isDark ? 'bg-background text-primary' : 'bg-background';
    const pillBg = isDark ? 'bg-background/10 text-background/80' : 'bg-primary/5 text-textdark/80';
    const checkBg = isDark ? 'bg-accent/20 text-accent' : 'bg-primary/10 text-primary';
    const closingBg = isDark ? 'bg-accent/10 border-accent/20' : 'bg-primary/5 border-primary/15';

    const isCustomPricing = data.setupPrice === null;

    return (
        <div
            ref={containerRef}
            className={`pt-32 pb-40 px-6 font-sans min-h-screen ${isDark ? 'bg-primary text-background' : ''}`}
        >
            <SEO title={t(seo.title)} description={t(seo.description)} />

            <div className="max-w-4xl mx-auto">
                {/* Back link */}
                <LangLink
                    to="/offers"
                    className={`fade-up inline-block text-sm ${textFaint} hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors`}
                >
                    {t(data.backLabel)}
                </LangLink>

                {/* ---- Section 1: Hero with Persona Anchor ---- */}
                <h1 className={`fade-up font-heading font-bold text-fluid-hero ${textPrimary} tracking-tight mb-4`}>
                    {t(data.heading)}
                </h1>
                <p className={`fade-up text-xl ${textMuted} mb-12 max-w-2xl`}>
                    {t(data.persona)}
                </p>

                {/* ---- Section 2: Package Card with Integrated Retainer ---- */}
                <div className={`fade-up ${cardBg} border rounded-[3rem] p-8 md:p-12 shadow-sm relative overflow-hidden mb-16`}>
                    <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
                        {/* Features */}
                        <div className="w-full md:w-2/3">
                            <h3 className={`font-heading text-3xl font-bold ${textPrimary} mb-6`}>
                                {t(data.packageHeading)}
                            </h3>
                            <ul className="space-y-4 mb-8">
                                {data.features.map((feature, i) => (
                                    <li key={i} className={`flex items-start gap-4 ${isDark ? 'text-background/80' : 'text-textdark/80'}`}>
                                        <div className={`w-6 h-6 rounded-full ${checkBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                                            <Check size={14} />
                                        </div>
                                        <span>{t(feature)}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Retainer pills */}
                            <div className={`pt-6 border-t ${isDark ? 'border-background/10' : 'border-primary/10'}`}>
                                <p className={`font-data text-xs ${textFaint} tracking-widest font-bold uppercase mb-3`}>
                                    {t(data.retainerLabel)}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {data.retainerPills.map((pill, i) => (
                                        <span key={i} className={`${pillBg} text-xs font-sans px-3 py-1.5 rounded-full`}>
                                            {t(pill)}
                                        </span>
                                    ))}
                                </div>
                                <p className={`text-xs ${textFaint} italic`}>
                                    {t(data.retainerValue)}
                                </p>
                            </div>
                        </div>

                        {/* Pricing sidebar */}
                        <div className={`w-full md:w-1/3 ${pricingBg} rounded-[2rem] p-8 ${isDark ? 'border border-white/10' : 'border border-primary/10'} shrink-0`}>
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-2 uppercase">
                                {t(data.investmentLabel)}
                            </p>

                            {isCustomPricing ? (
                                <>
                                    <p className="font-heading text-4xl font-bold text-primary mb-1">
                                        {t(data.customLabel)}
                                    </p>
                                    <p className="font-sans text-sm text-textdark/60 mb-6 pb-6 border-b border-primary/10">
                                        {t(data.tailoredLabel)}
                                    </p>
                                    <p className="font-heading text-xl font-bold text-primary mb-1">
                                        {t(data.bespokeLabel)}
                                    </p>
                                    <p className="font-sans text-sm text-textdark/60 mb-8">
                                        {t(data.bespokeDesc)}
                                    </p>
                                </>
                            ) : (
                                <>
                                    <p className="font-heading text-4xl font-bold text-primary mb-1">
                                        {data.setupPrice}
                                    </p>
                                    <p className="font-sans text-sm text-textdark/60 mb-6 pb-6 border-b border-primary/10">
                                        {t(data.setupFeeLabel)}
                                    </p>
                                    <p className="font-heading text-2xl font-bold text-primary mb-1">
                                        {data.monthlyPrice}
                                    </p>
                                    <p className="font-sans text-sm text-textdark/60 mb-8">
                                        {t(data.monthlyRetainerLabel || data.monthlyLabel)}
                                    </p>
                                </>
                            )}

                            <LangLink
                                to={data.ctaLink}
                                className={`magnetic-button flex justify-center items-center w-full ${
                                    isDark
                                        ? 'bg-accent text-background font-bold shadow-lg hover:bg-[#B84E2D]'
                                        : 'bg-primary text-background hover:bg-primary/90'
                                } px-6 py-4 rounded-[2rem] font-sans font-medium transition-colors`}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {t(data.ctaLabel)} <ArrowRight size={16} />
                                </span>
                            </LangLink>
                        </div>
                    </div>
                </div>

                {/* ---- Section 3: Tier Differentiator (passed as children) ---- */}
                <div className="fade-up mb-16">
                    {children}
                </div>

                {/* ---- Section 4: Closing CTA ---- */}
                <div className={`fade-up ${closingBg} border rounded-[2rem] p-8 md:p-10 text-center`}>
                    <h3 className={`font-heading text-2xl font-bold ${textPrimary} mb-2`}>
                        {t(data.closingHeading)}
                    </h3>
                    <p className={`${textMuted} mb-6 max-w-lg mx-auto`}>
                        {t(data.closingBody)}
                    </p>
                    <LangLink
                        to={data.ctaLink}
                        className={`magnetic-button inline-flex items-center gap-2 ${
                            isDark
                                ? 'bg-accent text-background font-bold shadow-lg hover:bg-[#B84E2D]'
                                : 'bg-primary text-background hover:bg-primary/90'
                        } px-8 py-4 rounded-[2rem] font-sans font-medium transition-colors`}
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            {t(data.ctaLabel)} <ArrowRight size={16} />
                        </span>
                    </LangLink>
                </div>
            </div>
        </div>
    );
};

export default TierDetailLayout;

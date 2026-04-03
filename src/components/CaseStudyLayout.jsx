import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Check, ExternalLink, Activity, Users, Search } from 'lucide-react';
import SEO from './SEO';
import LangLink from './LangLink';
import { useLang } from '../context/LanguageContext';
import { caseStudyLabels } from '../data/copy/projects';

const KPI_ICONS = { Activity, Users, Search };

const CaseStudyLayout = ({
    meta,
    heroImage,
    overview,
    challengeIntro,
    challenges,
    midImage,
    solutionIntro,
    features,
    secondaryImage,
    resultsTitle,
    resultsIntro,
    results,
    kpis,
    quote,
    cta = {},
}) => {
    const { t } = useLang();
    const containerRef = useRef(null);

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

            if (kpis) {
                gsap.from('.kpi-card', {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.kpi-container',
                        start: 'top 75%',
                    },
                });
            }
        }, containerRef);
        return () => ctx.revert();
    }, [kpis]);

    const {
        title,
        seoTitle,
        seoDescription,
        seoUrl,
        seoImage,
        seoKeywords,
        schemaName,
        schemaGenre = 'Web Design Case Study',
        client,
        tier,
        tierBadge,
        siteUrl,
        location,
        industry,
    } = meta;

    const resolvedResultsTitle = resultsTitle || t(caseStudyLabels.defaultResultsTitle);

    const {
        tagline = t(caseStudyLabels.defaultCtaTagline),
        heading = t(caseStudyLabels.defaultCtaHeading),
        primaryLabel = t(caseStudyLabels.defaultPrimaryLabel),
        primaryTo = '/contact',
        secondaryLabel = t(caseStudyLabels.defaultSecondaryLabel),
        secondaryTo = '/assessment',
        secondaryState,
    } = cta;

    const quoteVariant = quote?.variant || 'dark';

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title={seoTitle}
                description={seoDescription}
                url={seoUrl}
                image={seoImage}
                keywords={seoKeywords}
                schema={JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'CreativeWork',
                    name: schemaName || `${title} Case Study`,
                    description: seoDescription,
                    url: seoUrl,
                    image: seoImage,
                    creator: { '@type': 'Organization', name: 'Vonzie Studio' },
                    genre: schemaGenre,
                    keywords: seoKeywords,
                })}
            />

            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <LangLink
                    to="/projects"
                    className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors"
                >
                    {t(caseStudyLabels.backToProjects)}
                </LangLink>

                {tierBadge && (
                    <div className="flex items-center gap-4 mb-4">
                        <span className="font-data text-xs px-3 py-1 bg-accent border border-accent text-background rounded-full uppercase font-bold tracking-widest shadow-sm">
                            {tierBadge.label}
                        </span>
                        <span className="font-data text-xs text-textdark/50 tracking-widest uppercase">
                            {tierBadge.subtitle}
                        </span>
                    </div>
                )}

                <h1 className="font-heading font-bold text-fluid-hero text-primary tracking-tight mb-8">
                    {title}
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">{t(caseStudyLabels.clientLabel)}</p>
                        <p className="font-bold text-primary">{client}</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">{t(caseStudyLabels.architectureLabel)}</p>
                        <p className="font-bold text-accent">{tier}</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">{t(caseStudyLabels.liveSiteLabel)}</p>
                        <a
                            href={siteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group"
                        >
                            {t(caseStudyLabels.visitSite)}{' '}
                            <ExternalLink
                                size={14}
                                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">{t(caseStudyLabels.locationLabel)}</p>
                        <p className="font-bold text-primary">{location}</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">{t(caseStudyLabels.industryLabel)}</p>
                        <p className="font-bold text-primary text-sm leading-tight">{industry}</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">{t(caseStudyLabels.agencyLabel)}</p>
                        <p className="font-bold text-primary">{caseStudyLabels.agencyName}</p>
                    </div>
                </div>
            </div>

            {/* Hero Image */}
            <div className="w-full max-w-6xl mx-auto mb-24 px-4 md:px-6 fade-up">
                <div className="w-full aspect-video rounded-[3rem] overflow-hidden bg-primary/5">
                    <img
                        src={heroImage.src}
                        alt={heroImage.alt}
                        width="1600"
                        height="900"
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                        style={{ filter: 'saturate(0.92) contrast(1.02) brightness(1.01)' }}
                    />
                </div>
            </div>

            {/* Content Sections */}
            <div className="max-w-4xl mx-auto px-6">
                {/* 1. Overview */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">{t(caseStudyLabels.sectionOverview)}</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        {overview.map((p, i) => (
                            <p key={i} className={i < overview.length - 1 ? 'mb-6' : ''}>
                                {p}
                            </p>
                        ))}
                    </div>
                </div>

                {/* 2. The Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">{t(caseStudyLabels.sectionChallenge)}</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">{challengeIntro}</p>
                        <ul className="space-y-6">
                            {challenges.map((c, i) => (
                                <li key={i}>
                                    <strong className="text-primary font-bold">{c.label}:</strong> {c.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Mid-page Image Break */}
                {midImage && (
                    <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up">
                        <img
                            src={midImage.src}
                            alt={midImage.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* 3. The Solution */}
                <div className={`${kpis ? 'mb-32' : 'mb-24'} fade-up flex flex-col md:flex-row gap-8 md:gap-16`}>
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">{t(caseStudyLabels.sectionSolution)}</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">{solutionIntro}</p>
                        <h3 className="font-heading font-bold text-xl text-primary mb-6">{t(caseStudyLabels.keyFeatures)}</h3>
                        <div className="space-y-6">
                            {features.map((feature, i) => (
                                <div key={i} className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                                    <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                                            <Check size={12} />
                                        </div>
                                        {feature.title}
                                    </h4>
                                    <p className="text-sm">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Secondary Image (after solution, before results) */}
                {secondaryImage && (
                    <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up bg-background">
                        <img
                            src={secondaryImage.src}
                            alt={secondaryImage.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* 4. Results (standard, non-KPI) */}
                {results && !kpis && (
                    <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                        <div className="md:w-1/3">
                            <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">{resolvedResultsTitle}</h2>
                        </div>
                        <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                            {resultsIntro && <p className="mb-8">{resultsIntro}</p>}
                            <ul className="space-y-6">
                                {results.map((result, i) => (
                                    <li key={i} className="flex gap-4">
                                        <span className="font-heading font-bold text-3xl text-accent/50 leading-none mt-1">
                                            0{i + 1}
                                        </span>
                                        <div>
                                            <strong className="text-primary font-bold block mb-1">{result.title}</strong>
                                            <span>{result.desc}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>

            {/* KPI Section (Tier_02) */}
            {kpis && (
                <div className="bg-textdark py-24 px-6 md:px-12 rounded-[3rem] mx-4 md:mx-auto max-w-6xl relative overflow-hidden mb-24 kpi-container">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Activity size={200} className="text-background" />
                    </div>

                    <div className="max-w-4xl mx-auto relative z-10 fade-up">
                        <span className="font-data text-accent font-bold text-sm tracking-widest uppercase mb-4 block">
                            {t(caseStudyLabels.kpiAnalyticsLabel)}
                        </span>
                        <h2 className="font-heading font-bold text-4xl text-background mb-4">
                            {t(caseStudyLabels.kpiResultsHeading)}
                        </h2>
                        <p className="text-background/70 text-lg mb-12">{kpis.intro}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 max-w-5xl mx-auto">
                        {kpis.cards.map((kpi, i) => {
                            const Icon = KPI_ICONS[kpi.icon] || Activity;
                            return (
                                <div
                                    key={i}
                                    className="kpi-card bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors backdrop-blur-sm"
                                >
                                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                                        <Icon className="text-accent" size={24} />
                                    </div>
                                    <h3 className="font-heading font-bold text-xl text-background mb-2">{kpi.title}</h3>
                                    <div className="mb-4">
                                        <span className="font-heading text-4xl font-bold text-accent">{kpi.value}</span>
                                    </div>
                                    <p className="text-sm text-background/60">{kpi.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            <div className="max-w-4xl mx-auto px-6">
                {/* Quote */}
                <div className="mb-32 fade-up">
                    {quoteVariant === 'dark' ? (
                        <div className="bg-textdark text-background p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
                            <span className="absolute top-4 left-6 text-9xl text-background/10 font-heading leading-none">"</span>
                            <p className="font-drama italic text-2xl md:text-3xl lg:text-4xl text-center relative z-10 leading-tight">
                                {quote.text}
                            </p>
                        </div>
                    ) : (
                        <div className="bg-primary/5 border border-primary/10 text-primary p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
                            <span className="absolute top-4 left-6 text-9xl text-primary/5 font-heading leading-none">"</span>
                            <p className="font-drama italic text-2xl md:text-3xl lg:text-4xl text-center relative z-10 leading-tight">
                                {quote.text}
                            </p>
                        </div>
                    )}
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">
                        {tagline}
                    </span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-8">{heading}</h2>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <LangLink
                            to={primaryTo}
                            className="magnetic-button bg-primary text-background px-8 py-4 rounded-full font-sans font-bold hover:bg-primary/90 transition-colors w-full sm:w-auto text-center flex items-center justify-center gap-2"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {primaryLabel} <ArrowRight size={18} />
                            </span>
                        </LangLink>
                        <LangLink
                            to={secondaryTo}
                            state={secondaryState}
                            className="magnetic-button border border-primary/20 bg-transparent text-primary px-8 py-4 rounded-full font-sans font-bold hover:bg-primary/5 transition-colors w-full sm:w-auto text-center"
                        >
                            <span className="relative z-10">{secondaryLabel}</span>
                        </LangLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CaseStudyLayout;

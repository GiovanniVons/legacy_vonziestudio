import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Check } from 'lucide-react';

const tiers = [
    {
        id: 'tier_01',
        title: 'Tier_01: Essential Architecture',
        description: 'The uncompromising baseline for every Vonzie Studio build.',
        features: [
            { title: 'Bespoke Restaurant Architecture', desc: 'A digital presence built truly and uniquely for your venue.' },
            { title: 'High-Velocity Hosting', desc: 'Fast, stable, and secure infrastructure included.' },
            { title: 'Custom Domain Provision', desc: 'Includes a premium domain (e.g., .com) setup.' },
            { title: 'Vonzie ReMesa Essential', desc: 'Guest reservation management included. No per-cover fees, no transaction charges.' },
            { title: 'Vonzie Nexus', desc: 'Full GDPR compliance, cookie consent, and privacy policy generation included. Normally €5–€15/mo at competitors.' },
            { title: 'Dynamic Menu Engines', desc: 'Seamless digital menus built for UX. No more static PDFs.' },
            { title: 'Comprehensive Page Routing', desc: 'Builds feature: Homepage, About/Mission, Menu, Contact, and optional Team/Blog portals.' },
            { title: 'Managed Site & Menu Edits', desc: 'Built-in concierge service for effortless site alterations. Hand off the struggle to us.' },
            { title: 'Conversion-Driven Copywriting', desc: 'Sales-directed copy engineered directly from your raw brand assets.' },
            { title: 'Quarterly Visibility Optimization', desc: 'Local search telemetry and SEO tuned every three months.' },
        ]
    },
    {
        id: 'tier_02',
        title: 'Tier_02: Performance Upgrades',
        description: 'Includes all Tier_01 architecture, accelerated with advanced conversion tools.',
        isHighlighted: true,
        features: [
            { title: 'Vonzie ReMesa Growth Suite', desc: 'Advanced reservation analytics, floor management, guest CRM, smart waitlist, and booking consolidation. The full restaurant management platform.' },
            { title: 'Quarterly Optimization Rounds', desc: 'Deep-dive performance analysis followed by actual architectural and UI optimizations based on the gathered data.' },
            { title: 'Social Proof Syndication', desc: 'Integrated guest reviews and seamless hooks to external review applications.' },
            { title: 'Third-Party Ecosystem Hooks', desc: 'Optional deep integration with external apps (Guestplan, Zenchef, etc.).' },
        ]
    },
    {
        id: 'tier_03',
        title: 'Tier_03: Enterprise Scale',
        description: 'Includes all Tier_01 & Tier_02 features. Engineered for multi-location empires.',
        features: [
            { title: 'Enterprise-Grade CMS', desc: 'A custom-built Content Management System engineered for multi-location portfolios.' },
            { title: 'Vonzie ReMesa Multi-Location', desc: 'Unified reservation management across all locations with location-specific dashboards and aggregate analytics.' },
            { title: 'Maximum Security Protocols', desc: 'The highest possible safety, privacy, and encryption standards available.' },
            { title: 'Advanced Multi-Localization', desc: 'Deep GEO-location routing, dynamic multi-language support, and maximum findability.' },
            { title: 'Built-In Navigation Portals', desc: 'Advanced logical user routing designed for complex, multi-venue ecosystems.' },
        ]
    }
];

const OfferFeatures = () => {
    const listRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".feature-tier", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: listRef.current,
                    start: "top 75%",
                }
            });
        }, listRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={listRef} className="max-w-7xl mx-auto px-6 mb-32 pt-16 border-t border-primary/10">
            <div className="mb-16 text-center md:text-left">
                <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-4">
                    Architectural Inclusions
                </h2>
                <p className="font-sans text-textdark/70 text-lg max-w-2xl">
                    A transparent breakdown of the exact functional modules, tools, and structural assets included at every scale of our partnership.
                </p>
            </div>

            <div className="flex flex-col gap-12">
                {tiers.map((tier) => (
                    <div
                        key={tier.id}
                        className={`feature-tier rounded-[2rem] overflow-hidden border ${tier.isHighlighted ? 'bg-primary border-primary text-background shadow-2xl relative z-10 scale-[1.02]' : 'bg-background border-primary/20 text-textdark'}`}
                    >
                        {/* Tier Header */}
                        <div className={`p-8 md:p-12 border-b ${tier.isHighlighted ? 'border-background/10' : 'border-primary/10'}`}>
                            <h3 className={`font-heading font-bold text-3xl mb-2 ${tier.isHighlighted ? 'text-background' : 'text-primary'}`}>
                                {tier.title}
                            </h3>
                            <p className={`font-data text-sm tracking-widest uppercase ${tier.isHighlighted ? 'text-accent' : 'text-textdark/50'}`}>
                                {tier.description}
                            </p>
                        </div>

                        {/* Tier Features Grid */}
                        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {tier.features.map((feature, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="mt-1 shrink-0">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${tier.isHighlighted ? 'bg-accent/20 text-accent' : 'bg-primary/10 text-primary'}`}>
                                            <Check size={12} strokeWidth={3} />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className={`font-sans font-bold text-base mb-1 ${tier.isHighlighted ? 'text-background' : 'text-primary'}`}>
                                            {feature.title}
                                        </h4>
                                        <p className={`font-sans text-sm leading-relaxed ${tier.isHighlighted ? 'text-background/70' : 'text-textdark/70'}`}>
                                            {feature.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OfferFeatures;

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Check } from 'lucide-react';

const tiers = [
    {
        id: 'tier_01',
        title: 'Tier_01: Essential Architecture',
        description: 'The uncompromising baseline for every Vonzie Studio build.',
        features: [
            { title: 'A Website Built for Your Restaurant', desc: 'A digital presence built uniquely for your venue. No templates, no shortcuts.' },
            { title: 'Fast, Reliable Hosting', desc: 'Fast, stable, and secure hosting included with your own domain.' },
            { title: 'Custom Domain Provision', desc: 'Includes a premium domain (e.g., .com) setup.' },
            { title: 'Vonzie ReMesa Essential', desc: 'Reservation management, included. No per-cover fees, no transaction charges.' },
            { title: 'Vonzie Nexus', desc: 'Privacy and cookie compliance, handled. Normally €7–€30/mo at competitors.' },
            { title: 'Digital Menus', desc: 'Digital menus your guests will actually use. No more static PDFs.' },
            { title: 'All the Pages You Need', desc: 'Home, About, Menu, Contact, and optional Team or Blog sections.' },
            { title: 'We Handle Updates for You', desc: 'Just send us the changes. We take care of all site and menu edits.' },
            { title: 'Copy That Converts', desc: 'Copy written to turn visitors into guests, based on your brand.' },
            { title: 'Quarterly Search Optimization', desc: 'We improve your local search visibility every quarter.' },
        ]
    },
    {
        id: 'tier_02',
        title: 'Tier_02: Performance Upgrades',
        description: 'Includes all Tier_01 architecture, accelerated with advanced conversion tools.',
        isHighlighted: true,
        features: [
            { title: 'Vonzie ReMesa Growth Suite', desc: 'Advanced reservations, floor management, guest profiles, smart waitlist, and all your bookings in one place.' },
            { title: 'Quarterly Optimization Rounds', desc: 'Every quarter, we review your site\'s performance data, discuss the findings with you, and make improvements.' },
            { title: 'Guest Reviews Built In', desc: 'Guest reviews integrated into your site from external review platforms.' },
            { title: 'Works With Your Existing Tools', desc: 'Connects with tools you already use (Guestplan, Zenchef, and more).' },
        ]
    },
    {
        id: 'tier_03',
        title: 'Tier_03: Enterprise Scale',
        description: 'Includes all Tier_01 & Tier_02 features. Engineered for multi-location empires.',
        features: [
            { title: 'Custom CMS', desc: 'A custom content management system built for your portfolio.' },
            { title: 'Vonzie ReMesa Multi-Location', desc: 'Reservations across all locations, with per-venue dashboards and network-wide analytics.' },
            { title: 'Maximum Security', desc: 'The highest level of security and encryption.' },
            { title: 'Multi-Location Presence', desc: 'Each location gets its own local presence, language, and search visibility.' },
            { title: 'Smart Navigation', desc: 'Smart navigation so guests always find the right location.' },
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
                            <p className={`font-data text-sm tracking-widest uppercase ${tier.isHighlighted ? 'text-background/60' : 'text-textdark/50'}`}>
                                {tier.description}
                            </p>
                        </div>

                        {/* Tier Features Grid */}
                        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {tier.features.map((feature, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="mt-1 shrink-0">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${tier.isHighlighted ? 'bg-background/20 text-background' : 'bg-primary/10 text-primary'}`}>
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

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Activity } from 'lucide-react';
import { RemesaIcon, NexusIcon } from '../assets/icons';
import SEO from '../components/SEO';
import FAQSchema from '../components/FAQSchema';
import OfferFeatures from '../components/OfferFeatures';
import MembershipContext from '../components/MembershipContext';

const offersFaqs = [
    {
        question: "How much does a restaurant website setup cost?",
        answer: "Our Essential tier for small cafes starts at a one-time setup fee of €1,000. For performance venues, the setup is €2,500, and multi-location setups are custom quoted."
    },
    {
        question: "What is included in the monthly retainer?",
        answer: "Every monthly retainer includes full access to Vonzie ReMesa (reservation and guest management, no per-cover fees), Vonzie Nexus (GDPR compliance and cookie consent), fast and secure hosting, continuous security monitoring, routine content updates, and local search optimization. These tools alone cost €55–€140/month if purchased separately, making the retainer exceptional value."
    },
    {
        question: "What is the implementation pipeline for a new website?",
        answer: "We start with a personal onboarding call, align on strategy, move into rapid design & development, and then launch with continuous performance tracking. Tier 1 launches in one week. Tier 2 in three to four weeks. Enterprise timelines are scoped after discovery."
    }
];

const Offers = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".fade-up", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                delay: 0.1
            });

            gsap.from(".process-step", {
                x: -40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".process-container",
                    start: "top 70%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="pt-32 pb-24 font-sans">
            <SEO
                title="Vonzie Studio Offers & Pricing | Web Architecture Tiers"
                description="Flexible, scalable web architecture exclusively for hospitality brands. View our tiers for small cafes, performance-driven restaurants, and multi-location chains."
            />
            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
                <h1 className="fade-up font-heading font-bold text-fluid-hero text-primary tracking-tight mb-6">
                    Architectural Tiers
                </h1>
                <p className="fade-up font-data text-textdark/60 text-sm tracking-widest uppercase mb-12">
                    Systems designed for scale
                </p>
                <div className="fade-up inline-block">
                    <Link to="/builder" className="magnetic-button block bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-[#B84E2D]">
                        <span className="relative z-10">Start Project Builder</span>
                        <span className="hover-bg bg-white/20"></span>
                    </Link>
                </div>
            </div>

            {/* Service Tiers */}
            <div className="max-w-7xl mx-auto px-6 mb-32">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Small Tier */}
                    <div className="fade-up bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-accent font-bold text-sm tracking-widest mb-4">TIER_01</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">Small Restaurants & Cafes</h3>
                        <p className="text-textdark/60 text-sm mb-6">Best for local cafes, bistros, and single-location spots requiring an immediate upgrade.</p>
                        <div className="mb-8">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                €1,000 <span className="text-lg font-normal text-textdark/50 font-sans tracking-tight">setup</span>
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">+ €65/month retainer (min. 12-month)</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-textdark/80">
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> A Website Built for Your Restaurant</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Fast, Reliable Hosting</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Vonzie ReMesa Essential</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> GDPR & Privacy (Vonzie Nexus)</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Digital Menus</li>
                        </ul>
                        <Link to="/offers/essential" className="magnetic-button flex items-center justify-center w-full border border-primary/20 bg-primary/5 px-6 py-4 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">View Offer Details</span>
                        </Link>
                    </div>

                    {/* Performance Tier */}
                    <div className="fade-up bg-primary text-background rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col h-full relative xl:-mt-6 xl:-mb-6 z-10">
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent px-4 py-1 rounded-full text-xs font-data font-bold tracking-wider text-background shadow-lg">
                            RECOMMENDED
                        </div>
                        <span className="font-data text-background/70 font-bold text-sm tracking-widest mb-4">TIER_02</span>
                        <h3 className="font-heading font-bold text-4xl mb-2 text-background">Performance</h3>
                        <p className="text-background/60 text-sm mb-6">Growth-focused restaurants wanting highly customized design and deep data analytics.</p>
                        <div className="mb-8 border-b border-white/10 pb-8">
                            <p className="font-heading text-5xl font-bold flex items-baseline gap-1 text-background">
                                €2,500 <span className="text-xl font-normal text-background/50 font-sans tracking-tight">setup</span>
                            </p>
                            <p className="font-data text-xs text-background/50 mt-1">+ €175/month (min. 12-month commit)</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-background/80">
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Everything in Tier 1</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Vonzie ReMesa Growth Suite</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Quarterly Optimization Rounds</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Guest Reviews Built In</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> Works with Guestplan, Zenchef, etc.</li>
                        </ul>
                        <Link to="/offers/performance" className="magnetic-button flex items-center justify-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-bold shadow-lg hover:bg-[#B84E2D] transition-colors">
                            <span className="relative z-10">View Offer Details</span>
                        </Link>
                    </div>

                    {/* Multi-Location */}
                    <div className="fade-up bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-textdark/40 font-bold text-sm tracking-widest mb-4">TIER_03</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">Multi-Location & Chains</h3>
                        <p className="text-textdark/60 text-sm mb-6">Enterprise-grade systems for multi-location restaurants requiring centralized architecture.</p>
                        <div className="mb-8">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                Custom Pricing
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">Tailored to your portfolio</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-textdark/80">
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-textdark/30 mt-1.5 flex-shrink-0" /> Everything in Tier 1 and Tier 2</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-textdark/30 mt-1.5 flex-shrink-0" /> Custom CMS</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-textdark/30 mt-1.5 flex-shrink-0" /> Vonzie ReMesa Multi-Location</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-textdark/30 mt-1.5 flex-shrink-0" /> Maximum Security</li>
                            <li className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-textdark/30 mt-1.5 flex-shrink-0" /> Multi-Location Presence</li>
                        </ul>
                        <Link to="/offers/multi-location" className="magnetic-button flex items-center justify-center w-full border border-primary/20 bg-primary/5 px-6 py-4 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">View Offer Details</span>
                        </Link>

                    </div>
                </div>
            </div>

            {/* Why a Membership Section */}
            <MembershipContext />

            {/* Proprietary Tools ecosystem */}
            <div className="bg-textdark py-32 px-6 mb-32 rounded-[3rem] mx-4 md:mx-auto max-w-[96%] relative overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="mb-20 max-w-2xl mx-auto text-center">
                        <h2 className="font-heading font-bold text-4xl md:text-5xl text-background tracking-tight mb-4">
                            Technical Ecosystem
                        </h2>
                        <p className="font-sans text-background/60 text-lg">
                            Every retainer includes full access to our proprietary product suite: reservation management and GDPR compliance. Tools that would cost €55–€140/month separately at competitors are bundled into every tier at no additional cost.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <div className="bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors">
                            <RemesaIcon className="text-accent mb-6" size={40} />
                            <h3 className="font-heading font-bold text-xl text-background mb-3">Vonzie ReMesa</h3>
                            <p className="text-sm text-background/60">Intelligent reservation management with real-time availability, guest profiles, and predictive no-show reduction.</p>
                            <div className="mt-4 pt-4 border-t border-white/10">
                                <p className="font-data text-xs text-accent font-bold tracking-widest uppercase">Scales with your tier</p>
                                <p className="text-xs text-background/40 mt-1">Essential → Growth → Multi-Location</p>
                            </div>
                        </div>
                        <div className="bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors">
                            <NexusIcon className="text-accent mb-6" size={40} />
                            <h3 className="font-heading font-bold text-xl text-background mb-3">Vonzie Nexus</h3>
                            <p className="text-sm text-background/60">Full GDPR & privacy compliance, localized cookie consent, and dynamic policy generation.</p>
                            <div className="mt-4 pt-4 border-t border-white/10">
                                <p className="font-data text-xs text-accent font-bold tracking-widest uppercase">Included in all tiers</p>
                                <p className="text-xs text-background/40 mt-1">Competitors charge €7–€30/website/month</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* The Onboarding Process */}
            <div className="process-container max-w-4xl mx-auto px-6 mb-32">
                <h2 className="font-heading font-bold text-4xl text-primary tracking-tight mb-16 text-center">How It Works</h2>

                <div className="relative border-l border-primary/20 ml-4 md:ml-8 space-y-16 py-8">

                    <div className="process-step relative pl-10 md:pl-16">
                        <div className="absolute top-1 left-[-21px] w-10 h-10 rounded-full bg-background border-2 border-accent flex items-center justify-center font-data text-xs text-accent font-bold">1</div>
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Personal Onboarding</h3>
                        <p className="text-textdark/70 max-w-xl">We start with a personal call to learn your restaurant, your guests, and your goals. Bring your brand assets, menu, and any photography you love.</p>
                    </div>

                    <div className="process-step relative pl-10 md:pl-16">
                        <div className="absolute top-1 left-[-21px] w-10 h-10 rounded-full bg-background border-2 border-primary/30 flex items-center justify-center font-data text-xs text-primary font-bold">2</div>
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Strategy & Alignment</h3>
                        <p className="text-textdark/70 max-w-xl">A focused strategy session to align on direction, structure, and deliverables. No wasted time.</p>
                    </div>

                    <div className="process-step relative pl-10 md:pl-16">
                        <div className="absolute top-1 left-[-21px] w-10 h-10 rounded-full bg-background border-2 border-primary/30 flex items-center justify-center font-data text-xs text-primary font-bold">3</div>
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Build & Review</h3>
                        <p className="text-textdark/70 max-w-xl">We build your site custom, share a draft for your feedback, and make your revisions. The process is tailored to your tier.</p>
                    </div>

                    <div className="process-step relative pl-10 md:pl-16">
                        <div className="absolute top-1 left-[-21px] w-10 h-10 rounded-full bg-primary flex items-center justify-center font-data text-xs text-background font-bold shadow-[0_0_15px_rgba(46,64,54,0.4)]">4</div>
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Launch & Optimize</h3>
                        <p className="text-textdark/70 max-w-xl">Your website goes live. From here, we handle all updates and continuously optimize based on real guest behavior.</p>
                    </div>

                </div>

                {/* Tier-specific timelines */}
                <div className="mt-16 bg-primary/5 rounded-[2rem] p-8 md:p-10 border border-primary/10 max-w-3xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-background flex-shrink-0">
                        <Activity size={32} />
                    </div>
                    <div>
                        <h4 className="font-heading font-bold text-2xl text-primary mb-1">Built with Precision</h4>
                        <p className="text-textdark/70 text-sm">Tier 1 launches in one week. Tier 2 in three to four. Not because we cut corners, but because we've perfected the process. The faster your site is live, the faster we start learning from real guest behavior.</p>
                    </div>
                </div>
            </div>

            {/* Detailed Features List By Tier */}
            <OfferFeatures />

            {/* Add-ons */}
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="font-heading font-bold text-3xl text-primary tracking-tight mb-12">Optional Expansions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="border border-accent/30 bg-accent/5 px-8 py-6 rounded-xl hover:bg-accent/10 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
                        <p className="font-sans font-bold text-primary mb-1 text-lg group-hover:text-accent transition-colors">Express 24-Hour Delivery</p>
                        <p className="font-data text-sm text-accent font-bold">€500</p>
                        <p className="text-xs text-textdark/50 mt-2">Tier 1 only. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.</p>
                    </div>
                    <div className="border border-primary/20 bg-background px-8 py-6 rounded-xl hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
                        <p className="font-sans font-bold text-primary mb-2 text-lg group-hover:text-accent transition-colors">Full Branding Package</p>
                        <p className="font-data text-sm text-textdark/60">€1,000</p>
                    </div>
                    <div className="border border-primary/20 bg-background px-8 py-6 rounded-xl hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
                        <p className="font-sans font-bold text-primary mb-2 text-lg group-hover:text-accent transition-colors">Web Experience Upgrade</p>
                        <p className="font-data text-sm text-textdark/60">€5,000</p>
                    </div>
                    <div className="border border-primary/20 bg-background px-8 py-6 rounded-xl hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
                        <p className="font-sans font-bold text-primary mb-2 text-lg group-hover:text-accent transition-colors">Professional Copywriting</p>
                        <p className="font-data text-sm text-textdark/60">€200 / page</p>
                    </div>
                    <div className="border border-primary/20 bg-background px-8 py-6 rounded-xl hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
                        <p className="font-sans font-bold text-primary mb-2 text-lg group-hover:text-accent transition-colors">Geolocation Translation</p>
                        <p className="font-data text-sm text-textdark/60">€500 + €45/mo</p>
                    </div>
                </div>
            </div>

            <FAQSchema faqs={offersFaqs} />
        </div>
    );
};

export default Offers;

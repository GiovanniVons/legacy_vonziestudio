import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const OfferMulti = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".fade-up", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.1
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const features = [
        "Everything in Tier_01 & Tier_02",
        "Enterprise-Grade Custom CMS",
        "Vonzie ReMesa Multi-Location",
        "Maximum Security Protocols",
        "Advanced Multi-Localization & GEO-Routing",
        "Built-In Navigation Portals"
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Enterprise Web Infrastructure for Multi-Location Chains | Vonzie Studio"
                description="Enterprise-grade website architecture engineered for multi-location hospitality portfolios requiring bulletproof reliability and extreme custom scaling."
            />
            <div className="max-w-4xl mx-auto">
                <Link to="/offers" className="fade-up inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Architecture Tiers
                </Link>

                <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-6">
                    Multi-Location & Chains
                </h1>
                <p className="fade-up text-xl text-textdark/70 mb-12 max-w-2xl">
                    Enterprise-grade systems engineered for multi-location hospitality portfolios requiring bulletproof reliability, central architecture, and extreme custom interoperability.
                </p>

                <div className="fade-up bg-white/50 border border-primary/20 rounded-[3rem] p-8 md:p-12 shadow-sm relative overflow-hidden mb-16">
                    <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
                        <div className="w-full md:w-2/3">
                            <h3 className="font-heading text-3xl font-bold text-primary mb-6">Enterprise Infrastructure</h3>
                            <ul className="space-y-4 mb-8">
                                {features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-4 text-textdark/80">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                                            <Check size={14} />
                                        </div>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full md:w-1/3 bg-textdark text-background rounded-3xl p-8 shrink-0">
                            <p className="font-data text-xs text-background/50 tracking-widest font-bold mb-2 uppercase">Initial Investment</p>
                            <p className="font-heading text-4xl font-bold text-background mb-1">Custom</p>
                            <p className="font-sans text-sm text-background/60 mb-6 pb-6 border-b border-background/10">starting from ~€30k+</p>

                            <p className="font-heading text-xl font-bold text-background mb-1">Bespoke Timeline</p>
                            <p className="font-sans text-sm text-background/60 mb-8">scoped post-discovery</p>

                            <Link to="/contact?tier=enterprise" className="magnetic-button flex justify-center items-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-bold hover:bg-accent/90 transition-colors">
                                <span className="relative z-10 flex items-center gap-2">Contact Partner <ArrowRight size={16} /></span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="fade-up max-w-2xl">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-4">Scalability without the bloat.</h3>
                    <p className="text-textdark/70 leading-relaxed">
                        When you expand from 5 to 50 locations, your infrastructure shouldn't break. The Enterprise tier brings bespoke Headless architecture, allowing your marketing team to control global brand messaging from a single CMS, while maintaining hyper-local SEO ranking for every individual venue address. Say goodbye to fragmented legacy platforms.
                    </p>
                </div>

                <div className="fade-up mt-16 bg-accent/5 border border-accent/20 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex-shrink-0 text-center">
                            <p className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-1">Bundled value per location</p>
                            <p className="font-heading text-3xl font-bold text-primary">€100+/mo</p>
                            <p className="text-xs text-textdark/50">if sourced independently</p>
                        </div>
                        <div className="md:border-l md:border-primary/10 md:pl-6 flex-grow">
                            <p className="text-textdark/70 text-sm leading-relaxed">
                                Your enterprise retainer includes centralized
                                <strong className="text-primary"> Vonzie ReMesa</strong> licenses for all locations,
                                <strong className="text-primary"> Vonzie Nexus</strong> compliance across every venue,
                                dedicated hosting infrastructure, and continuous optimization. Tools that would cost hundreds per month per location if sourced independently.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-8 bg-white/50 border border-primary/10 rounded-[2rem] p-8 md:p-12 shadow-sm">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-6">What the monthly retainer includes:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Vonzie ReMesa Multi-Location</p>
                            <p className="text-sm text-textdark/70">Unified reservation management across all locations with location-specific dashboards and aggregate analytics.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Vonzie Nexus (All Venues)</p>
                            <p className="text-sm text-textdark/70">GDPR cookie consent and privacy compliance deployed across every location.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Scalable Hosting</p>
                            <p className="text-sm text-textdark/70">Enterprise-grade infrastructure that scales with your portfolio.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Ongoing Maintenance</p>
                            <p className="text-sm text-textdark/70">Security patches, content updates, and localized SEO indexing per venue.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Performance Analytics</p>
                            <p className="text-sm text-textdark/70">Aggregate network telemetry and per-venue conversion tracking.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Quarterly Optimization Rounds</p>
                            <p className="text-sm text-textdark/70">Data-driven review cycles across all locations to maximize network-wide ROI.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfferMulti;

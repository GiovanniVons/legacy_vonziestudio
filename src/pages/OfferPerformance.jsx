import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const OfferPerformance = () => {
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
        "Everything in Tier_01 Architecture",
        "Vonzie ReMesa Growth Suite",
        "Quarterly Optimization Rounds",
        "Social Proof Syndication",
        "Third-Party Ecosystem Hooks"
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen bg-primary text-background">
            <SEO
                title="Performance Web Architecture for Restaurants | Vonzie Studio"
                description="Engineered for growth-focused hospitality brands demanding custom aesthetic design, data analytics, and aggressive conversion optimization."
            />
            <div className="max-w-4xl mx-auto">
                <Link to="/offers" className="fade-up inline-block text-sm text-background/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Architecture Tiers
                </Link>

                <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-background tracking-tight mb-6">
                    Performance Tier
                </h1>
                <p className="fade-up text-xl text-background/70 mb-12 max-w-2xl">
                    Engineered for growth-focused restaurants demanding highly customized aesthetic design, intense data analytics, and aggressive conversion optimization.
                </p>

                <div className="fade-up bg-background/5 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden mb-16">
                    <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
                        <div className="w-full md:w-2/3">
                            <h3 className="font-heading text-3xl font-bold text-background mb-6">The Performance Matrix</h3>
                            <ul className="space-y-4 mb-8">
                                {features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-4 text-background/80">
                                        <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                                            <Check size={14} />
                                        </div>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full md:w-1/3 bg-background rounded-3xl p-8 border border-white/10 shrink-0 text-primary">
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-2 uppercase">Initial Investment</p>
                            <p className="font-heading text-4xl font-bold text-primary mb-1">€2,500</p>
                            <p className="font-sans text-sm text-textdark/60 mb-6 pb-6 border-b border-primary/10">custom setup build</p>

                            <p className="font-heading text-2xl font-bold text-primary mb-1">+ €175</p>
                            <p className="font-sans text-sm text-textdark/60 mb-8">monthly (12-mo commit)</p>

                            <Link to="/contact?tier=performance" className="magnetic-button flex justify-center items-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-bold shadow-lg hover:bg-accent/90 transition-colors">
                                <span className="relative z-10 flex items-center gap-2">Initiate Build <ArrowRight size={16} /></span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="fade-up max-w-2xl">
                    <h3 className="font-heading text-2xl font-bold text-background mb-4">Constant Telemetry.</h3>
                    <p className="text-background/70 leading-relaxed">
                        The web is not static. A successful operational instrument requires continuous tuning over time. We install heatmaps and analytics specifically looking for user friction points, optimizing the booking path and menu layout every quarter to squeeze maximum ROI from your digital presence.
                    </p>
                </div>

                <div className="fade-up mt-16 bg-accent/10 border border-accent/20 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex-shrink-0 text-center">
                            <p className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-1">Bundled monthly value</p>
                            <p className="font-heading text-3xl font-bold text-background">€145–€270</p>
                            <p className="text-xs text-background/50">if purchased separately</p>
                        </div>
                        <div className="md:border-l md:border-background/10 md:pl-6 flex-grow">
                            <p className="text-background/70 text-sm leading-relaxed">
                                Your €175/month retainer includes tools that would cost €145–€270/month separately:
                                <strong className="text-background"> Vonzie ReMesa Growth Suite</strong> (floor management, guest CRM, waitlist, analytics) +
                                <strong className="text-background"> Vonzie Nexus</strong> (GDPR compliance) +
                                enterprise hosting + quarterly optimization rounds.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-8 bg-background/5 border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-sm">
                    <h3 className="font-heading text-2xl font-bold text-background mb-6">What the monthly retainer includes:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Vonzie ReMesa Growth Suite</p>
                            <p className="text-sm text-background/70">Floor management, guest CRM, smart waitlist, booking consolidation, and advanced analytics.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Vonzie Nexus</p>
                            <p className="text-sm text-background/70">GDPR cookie consent, privacy policies, and consent analytics. Normally €5–€15/mo.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Secure Hosting</p>
                            <p className="text-sm text-background/70">Enterprise-grade CDN infrastructure with continuous uptime monitoring.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Quarterly Optimization Rounds</p>
                            <p className="text-sm text-background/70">Data-driven review cycles to maximize conversion rates and optimize user flow.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Performance Analytics</p>
                            <p className="text-sm text-background/70">Heatmaps, user-flow telemetry, and conversion tracking across all touchpoints.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Ongoing Maintenance</p>
                            <p className="text-sm text-background/70">Security patches, content updates, and localized SEO indexing.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfferPerformance;

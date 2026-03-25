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
        "Everything in Tier 1",
        "Vonzie ReMesa Growth Suite",
        "Quarterly Optimization Rounds",
        "Guest Reviews Built In",
        "Works With Your Existing Tools"
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen bg-primary text-background">
            <SEO
                title="Performance Web Architecture for Restaurants | Vonzie Studio"
                description="For restaurants ready to grow. Deeply customized design, real performance data, and continuous optimization to maximize your online revenue. 3-4 week build."
            />
            <div className="max-w-4xl mx-auto">
                <Link to="/offers" className="fade-up inline-block text-sm text-background/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Offers
                </Link>

                <h1 className="fade-up font-heading font-bold text-fluid-hero text-background tracking-tight mb-6">
                    Performance Tier
                </h1>
                <p className="fade-up text-xl text-background/70 mb-8 max-w-2xl">
                    For restaurants ready to grow. Deeply customized design, real performance data, and continuous optimization to maximize your online revenue.
                </p>

                <Link to="/webflow" className="fade-up flex items-center gap-3 mb-12 group">
                    <img src="/assets/certified_partner_badge_blue.svg" alt="Webflow Certified Expert" className="h-8 w-auto opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span className="font-data text-xs text-background/50 group-hover:text-accent tracking-widest uppercase transition-colors">Built by Webflow Certified Experts</span>
                </Link>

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
                        <div className="w-full md:w-1/3 bg-background rounded-[2rem] p-8 border border-white/10 shrink-0 text-primary">
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-2 uppercase">Initial Investment</p>
                            <p className="font-heading text-4xl font-bold text-primary mb-1">€2,500</p>
                            <p className="font-sans text-sm text-textdark/60 mb-6 pb-6 border-b border-primary/10">custom setup build (3-4 week delivery)</p>

                            <p className="font-heading text-2xl font-bold text-primary mb-1">+ €175</p>
                            <p className="font-sans text-sm text-textdark/60 mb-8">monthly (12-mo commit)</p>

                            <Link to="/contact?tier=performance" className="magnetic-button flex justify-center items-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-bold shadow-lg hover:bg-[#B84E2D] transition-colors">
                                <span className="relative z-10 flex items-center gap-2">Initiate Build <ArrowRight size={16} /></span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="fade-up max-w-3xl">
                    <h3 className="font-heading text-2xl font-bold text-background mb-8">How We Build Your Website</h3>

                    <div className="relative border-l border-background/20 ml-4 space-y-10 py-2">
                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-primary border-2 border-background/30 flex items-center justify-center font-data text-xs text-background font-bold">1</div>
                            <h4 className="font-heading font-bold text-lg text-background mb-1">Onboarding & Discovery</h4>
                            <p className="text-background/70 text-sm">A deep dive into your restaurant, your guest data, and your business goals. We analyze your competitors and map out the opportunity.</p>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-primary border-2 border-background/30 flex items-center justify-center font-data text-xs text-background font-bold">2</div>
                            <h4 className="font-heading font-bold text-lg text-background mb-1">Strategy & Architecture</h4>
                            <p className="text-background/70 text-sm">We define your booking flow, menu layout, and SEO strategy based on real data. Every decision is intentional.</p>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-primary border-2 border-background/30 flex items-center justify-center font-data text-xs text-background font-bold">3</div>
                            <h4 className="font-heading font-bold text-lg text-background mb-1">Design & Build</h4>
                            <p className="text-background/70 text-sm">Full custom design and development with performance optimization built in from the start.</p>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-primary border-2 border-background/30 flex items-center justify-center font-data text-xs text-background font-bold">4</div>
                            <h4 className="font-heading font-bold text-lg text-background mb-1">Review & Revise</h4>
                            <p className="text-background/70 text-sm">Multiple revision rounds until every detail is right. No compromises.</p>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-accent flex items-center justify-center font-data text-xs text-background font-bold shadow-[0_0_12px_rgba(204,88,51,0.4)]">5</div>
                            <h4 className="font-heading font-bold text-lg text-background mb-1">Launch & Optimize</h4>
                            <p className="text-background/70 text-sm">Your site goes live in 3-4 weeks. Then the real work starts: quarterly optimization based on real guest behavior data. More reservations, less friction.</p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-16 bg-accent/10 border border-accent/20 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex-shrink-0 text-center">
                            <p className="font-data text-xs text-background/70 font-bold tracking-widest uppercase mb-1">Bundled monthly value</p>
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
                            <p className="text-sm text-background/70">Floor management, guest CRM, smart waitlist, all your bookings in one place, and advanced analytics.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Vonzie Nexus</p>
                            <p className="text-sm text-background/70">GDPR cookie consent, privacy policies, and consent analytics. Normally €5–€15/mo.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Secure Hosting</p>
                            <p className="text-sm text-background/70">Fast, secure hosting with uptime monitoring.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Quarterly Optimization Rounds</p>
                            <p className="text-sm text-background/70">Quarterly reviews to improve how guests find and book your restaurant.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Performance Analytics</p>
                            <p className="text-sm text-background/70">We track how guests use your site and where you're losing bookings.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-background mb-1">Ongoing Maintenance</p>
                            <p className="text-sm text-background/70">Security updates, content changes, and local search optimization.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfferPerformance;

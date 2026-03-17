import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const OfferSmall = () => {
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
        "A Website Built for Your Restaurant",
        "Fast, Reliable Hosting & Custom Domain",
        "Vonzie ReMesa Essential",
        "GDPR & Privacy Compliance (Vonzie Nexus)",
        "Digital Menus (No PDFs)",
        "All the Pages You Need",
        "We Handle Updates for You",
        "Copy That Converts"
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Essential Architecture for Small Restaurants | Vonzie Studio"
                description="Fast, affordable web design for local cafes, bistros, and single-location restaurants. Live within a week. From €1,000 setup + €65/month."
            />
            <div className="max-w-4xl mx-auto">
                <Link to="/offers" className="fade-up inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Offers
                </Link>

                <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-6">
                    Small Restaurants & Cafes
                </h1>
                <p className="fade-up text-xl text-textdark/70 mb-12 max-w-2xl">
                    The Essential Tier is designed for local cafes, bistros, and single-location spots requiring a professional digital presence to capture local guests.
                </p>

                <div className="fade-up bg-white/50 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm relative overflow-hidden mb-16">
                    <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
                        <div className="w-full md:w-2/3">
                            <h3 className="font-heading text-3xl font-bold text-primary mb-6">What's included in the package?</h3>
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
                        <div className="w-full md:w-1/3 bg-background rounded-3xl p-8 border border-primary/10 shrink-0">
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-2 uppercase">Investment</p>
                            <p className="font-heading text-4xl font-bold text-primary mb-1">€1,000</p>
                            <p className="font-sans text-sm text-textdark/60 mb-6 pb-6 border-b border-primary/10">one-time setup fee</p>

                            <p className="font-heading text-2xl font-bold text-primary mb-1">+ €65</p>
                            <p className="font-sans text-sm text-textdark/60 mb-8">monthly retainer (min. 12 months)</p>

                            <Link to="/contact?tier=essential" className="magnetic-button flex justify-center items-center w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/90 transition-colors">
                                <span className="relative z-10 flex items-center gap-2">Initiate Build <ArrowRight size={16} /></span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="fade-up max-w-3xl">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-8">How We Build Your Website</h3>

                    <div className="relative border-l border-primary/20 ml-4 space-y-10 py-2">
                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-background border-2 border-accent flex items-center justify-center font-data text-xs text-accent font-bold">1</div>
                            <h4 className="font-heading font-bold text-lg text-primary mb-1">Onboarding Call</h4>
                            <p className="text-textdark/70 text-sm">We hop on a personal call to learn your restaurant, your guests, and your goals. Share your menu, brand assets, and any photos you love.</p>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-background border-2 border-primary/30 flex items-center justify-center font-data text-xs text-primary font-bold">2</div>
                            <h4 className="font-heading font-bold text-lg text-primary mb-1">Design & Build</h4>
                            <p className="text-textdark/70 text-sm">We design and build your entire website custom. No templates. No stock layouts.</p>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-background border-2 border-primary/30 flex items-center justify-center font-data text-xs text-primary font-bold">3</div>
                            <h4 className="font-heading font-bold text-lg text-primary mb-1">Review & Refine</h4>
                            <p className="text-textdark/70 text-sm">You see a full draft. Give us your feedback, we make your revisions.</p>
                        </div>

                        <div className="relative pl-10">
                            <div className="absolute top-1 left-[-17px] w-8 h-8 rounded-full bg-primary flex items-center justify-center font-data text-xs text-background font-bold shadow-[0_0_12px_rgba(46,64,54,0.3)]">4</div>
                            <h4 className="font-heading font-bold text-lg text-primary mb-1">Launch</h4>
                            <p className="text-textdark/70 text-sm">Your site goes live within a week. You focus on your guests, we handle the rest from here.</p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-8 bg-primary/5 border border-primary/15 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="flex-shrink-0">
                            <p className="font-heading text-lg font-bold text-primary">Express 24-Hour Delivery</p>
                        </div>
                        <div className="md:border-l md:border-primary/10 md:pl-6 flex-grow">
                            <p className="text-textdark/70 text-sm leading-relaxed">
                                Need it faster? Our Express option delivers your full website in 24 hours. +€500 on your setup fee. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-16 bg-accent/5 border border-accent/20 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex-shrink-0 text-center">
                            <p className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-1">Bundled monthly value</p>
                            <p className="font-heading text-3xl font-bold text-primary">€55–€140</p>
                            <p className="text-xs text-textdark/50">if purchased separately</p>
                        </div>
                        <div className="md:border-l md:border-primary/10 md:pl-6 flex-grow">
                            <p className="text-textdark/70 text-sm leading-relaxed">
                                Your €65/month retainer includes tools that would cost €55–€140/month separately:
                                <strong className="text-primary"> Vonzie ReMesa</strong> (reservation management, normally €50/mo + per-cover fees) +
                                <strong className="text-primary"> Vonzie Nexus</strong> (GDPR compliance, normally €5–€15/mo) +
                                enterprise hosting + ongoing maintenance.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-8 bg-white/50 border border-primary/10 rounded-[2rem] p-8 md:p-12 shadow-sm">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-6">What the monthly retainer includes:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Vonzie ReMesa</p>
                            <p className="text-sm text-textdark/70">Guest reservation management with no per-cover fees. Normally €50/mo at competitors.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Vonzie Nexus</p>
                            <p className="text-sm text-textdark/70">GDPR cookie consent, privacy policies, and consent analytics. Normally €5–€15/mo.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Secure Hosting</p>
                            <p className="text-sm text-textdark/70">Fast, secure hosting with continuous uptime monitoring.</p>
                        </div>
                        <div>
                            <p className="font-sans font-bold text-primary mb-1">Ongoing Maintenance</p>
                            <p className="text-sm text-textdark/70">Security updates, content changes, and local search optimization.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfferSmall;

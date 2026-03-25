import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const Pricing = () => {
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
                        Collaboration foundations
                    </h2>
                    <p className="font-data text-textdark/60 max-w-xl mx-auto uppercase tracking-widest text-sm">
                        Choose the architecture that aligns with your restaurant's volume.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-7xl mx-auto">
                    {/* Tier 1 */}
                    <div className="pricing-card bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-accent font-bold text-sm tracking-widest mb-4">TIER_01</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">Small Restaurants & Cafes</h3>
                        <p className="font-sans text-textdark/60 text-sm mb-4">
                            Best for local cafes, bistros, and single-location spots requiring an immediate upgrade.
                        </p>
                        <ul className="font-sans text-xs text-textdark/50 space-y-1.5 mb-6">
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Custom restaurant website</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Vonzie ReMesa (guest management)</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Vonzie Nexus (GDPR & privacy)</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Enterprise hosting & SSL</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Monthly maintenance</li>
                        </ul>
                        <div className="mb-8 mt-auto">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                €1,000 <span className="text-lg font-normal text-textdark/50 font-sans tracking-tight">setup</span>
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">+ €65/month retainer (min. 12-month)</p>
                        </div>
                        <Link to="/offers/essential" className="magnetic-button w-full border border-primary/20 bg-primary/5 flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/10 transition-colors text-primary">
                            <span className="relative z-10">View Offer Details</span>
                        </Link>
                    </div>

                    {/* Tier 2 (Pops) */}
                    <div className="pricing-card bg-primary text-background rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col h-full relative z-10 xl:-mt-6 xl:-mb-6">
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent px-4 py-1 rounded-full text-xs font-data font-bold tracking-wider text-background shadow-lg">
                            RECOMMENDED
                        </div>
                        <span className="font-data text-background/70 font-bold text-sm tracking-widest mb-4">TIER_02</span>
                        <h3 className="font-heading font-bold text-4xl mb-2 text-background">Performance</h3>
                        <p className="font-sans text-background/60 text-sm mb-4">
                            Growth-focused restaurants wanting highly customized design and deep data analytics.
                        </p>
                        <ul className="font-sans text-xs text-background/50 space-y-1.5 mb-4">
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Everything in Tier 1</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Custom UX/UI design</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />ReMesa Growth Suite</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Advanced analytics & heatmaps</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Quarterly optimization rounds</li>
                        </ul>
                        <Link to="/webflow" className="flex items-center gap-2 mb-6 group">
                            <img src="/assets/certified_partner_badge_blue.svg" alt="" className="h-5 w-auto opacity-60 group-hover:opacity-90 transition-opacity" />
                            <span className="font-data text-[10px] text-background/40 group-hover:text-accent tracking-widest uppercase transition-colors">Webflow Certified</span>
                        </Link>
                        <div className="mb-8 mt-auto">
                            <p className="font-heading text-5xl font-bold flex items-baseline gap-1 text-background">
                                €2,500 <span className="text-xl font-normal text-background/50 font-sans tracking-tight">setup</span>
                            </p>
                            <p className="font-data text-xs text-background/50 mt-1">+ €175/month (min. 12-month commit)</p>
                        </div>
                        <Link to="/offers/performance" className="magnetic-button w-full bg-accent text-background flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-bold shadow-lg hover:bg-[#B84E2D]">
                            <span className="relative z-10 flex items-center justify-center gap-2">View Offer Details</span>
                            <span className="hover-bg bg-white/10"></span>
                        </Link>
                    </div>

                    {/* Tier 3 */}
                    <div className="pricing-card bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-textdark/40 font-bold text-sm tracking-widest mb-4">TIER_03</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">Multi-Location & Chains</h3>
                        <p className="font-sans text-textdark/60 text-sm mb-4">
                            Enterprise-grade systems for multi-location restaurants requiring centralized architecture.
                        </p>
                        <ul className="font-sans text-xs text-textdark/50 space-y-1.5 mb-6">
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Multi-location architecture</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Centralized ReMesa Hub</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Per-venue Nexus compliance</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Dedicated account management</li>
                            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-accent shrink-0" />Custom integrations</li>
                        </ul>
                        <div className="mb-8 mt-auto">
                            <p className="font-heading text-4xl font-bold flex items-baseline gap-1">
                                Custom
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">Tailored to your portfolio</p>
                        </div>
                        <Link to="/offers/multi-location" className="magnetic-button w-full border border-primary/20 bg-primary/5 flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">View Offer Details</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { CheckCircle2, ArrowRight, Home, LayoutList } from 'lucide-react';
import SEO from '../components/SEO';

const Success = () => {
    const containerRef = useRef(null);
    const [searchParams] = useSearchParams();

    // Safely parse URL parameters, falling back to empty strings if missing
    const tier = searchParams.get('tier') || '';
    const addonsParam = searchParams.get('addons') || '';

    // Convert comma-separated string back to array, filter out empty
    const addons = useMemo(() => {
        return addonsParam.split(',').map(a => a.trim()).filter(Boolean);
    }, [addonsParam]);

    // Define content configurations based on the Tier
    const tierConfig = useMemo(() => {
        const normalizedTier = tier.toLowerCase();

        switch (normalizedTier) {
            case 'essential':
                return {
                    tag: "AUTOMATED PROTOCOL",
                    title: "Transmission Incoming...",
                    message: "Your onboarding sequence has formally initiated. Please verify your secure inbox for the automated deployment steps.",
                    closing: "Welcome to the future of independent dining architecture.",
                    themeColor: "text-accent"
                };
            case 'performance':
                return {
                    tag: "HYBRID PROTOCOL",
                    title: "Transmission Received.",
                    message: "The studio has processed your initial project parameters. The next phase towards your conversion-optimized architecture will be dispatched to your inbox shortly.",
                    closing: "Awaiting secondary verification.",
                    themeColor: "text-primary/80"
                };
            case 'enterprise':
                return {
                    tag: "HUMAN PROTOCOL",
                    title: "Automation Halts Here.",
                    message: "Transmission successfully secured. Given the bespoke scale of your inquiry, our automated ingestion ends here. A human architect will establish direct contact as soon as possible.",
                    closing: "We belong to your project now.",
                    themeColor: "text-primary"
                };
            default:
                // Fallback for general inquiries (no specific tier selected)
                return {
                    tag: "GENERAL PROTOCOL",
                    title: "Transmission Secured.",
                    message: "We have received your direct inquiry. The Vonzie Studio team will interpret your request and formulate a response within 24 working hours.",
                    closing: "Awaiting next steps.",
                    themeColor: "text-primary/70"
                };
        }
    }, [tier]);


    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial sequence
            const tl = gsap.timeline({ delay: 0.2 });

            tl.from(".success-icon", {
                scale: 0,
                opacity: 0,
                duration: 0.6,
                ease: "back.out(1.7)"
            })
                .from(".success-elem", {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out"
                }, "-=0.2");
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-[90vh] flex flex-col items-center justify-center">
            <SEO
                title="Transmission Success | Vonzie Studio"
                description="Your inquiry has been successfully transmitted to Vonzie Studio."
                // Prevents search engines from indexing this specialized dynamic completion page
                noindex={true}
            />

            <div className="max-w-2xl w-full bg-white/60 border border-primary/10 rounded-[3rem] p-10 md:p-16 shadow-lg backdrop-blur-sm relative overflow-hidden">
                {/* Decorative background gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle_at_top_right,rgba(204,88,51,0.06),transparent_70%)] rounded-full blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.03),transparent_70%)] rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center text-center">

                    {/* Animated Icon */}
                    <div className="success-icon w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center text-accent mb-8 shadow-inner border border-primary/10">
                        <CheckCircle2 size={48} className="drop-shadow-sm" />
                    </div>

                    {/* Protocol Tag */}
                    <span className="success-elem font-data font-bold tracking-[0.2em] text-[10px] uppercase text-accent/80 mb-4 px-3 py-1 bg-accent/10 rounded-full border border-accent/20">
                        {tierConfig.tag}
                    </span>

                    {/* Main Copy */}
                    <h1 className="success-elem font-heading font-bold text-4xl md:text-5xl text-primary tracking-tight mb-6">
                        {tierConfig.title}
                    </h1>

                    <p className="success-elem text-xl text-textdark/70 leading-relaxed mb-6 max-w-lg">
                        {tierConfig.message}
                    </p>

                    <p className={`success-elem font-heading italic text-lg mb-12 ${tierConfig.themeColor}`}>
                        {tierConfig.closing}
                    </p>


                    {/* Request Summary Receipt */}
                    {(tier || addons.length > 0) && (
                        <div className="success-elem w-full bg-primary/5 border border-primary/10 rounded-2xl p-6 text-left mb-12 relative overflow-hidden">
                            <div className="flex items-center gap-2 mb-6 border-b border-primary/10 pb-4">
                                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                <h4 className="font-data text-xs font-bold text-primary tracking-wider uppercase">Retained Parameters</h4>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                                {tier && (
                                    <div>
                                        <p className="font-sans text-[10px] text-textdark/50 tracking-widest uppercase mb-1">Architecture Scale</p>
                                        <p className="font-sans font-bold text-sm text-primary uppercase">{tier}</p>
                                    </div>
                                )}

                                {addons.length > 0 && (
                                    <div>
                                        <p className="font-sans text-[10px] text-textdark/50 tracking-widest uppercase mb-1">Injected Variables</p>
                                        <ul className="space-y-1">
                                            {addons.map((addon, index) => (
                                                <li key={index} className="font-sans font-bold text-sm text-primary flex items-start gap-2">
                                                    <span className="text-accent mt-0.5">•</span> {addon}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}


                    {/* Navigation Actions */}
                    <div className="success-elem flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <Link to="/" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-primary/20 text-primary font-bold text-sm hover:bg-primary/5 hover:border-primary/40 transition-all duration-300">
                            <Home size={16} /> Return to Base
                        </Link>
                        <Link to="/insights" className="inline-flex items-center justify-center gap-2 bg-primary text-background px-8 py-3 rounded-full font-bold text-sm hover:bg-primary/90 hover:-translate-y-0.5 transition-all duration-300 shadow-md">
                            Browse Intelligence <ArrowRight size={16} />
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Success;

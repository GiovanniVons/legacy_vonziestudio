import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Zap, Package, BarChart3, ShieldCheck } from 'lucide-react';
import { RemesaIcon, NexusIcon } from '../assets/icons';

const offersFeatures = [
    {
        icon: <RemesaIcon size={24} className="text-background" />,
        title: "ReMesa Included",
        description: "Every tier includes Vonzie ReMesa: reservation management that competitors charge €50–€80/month plus per-cover fees for. Zero transaction fees, ever.",
        value: "Save €600–€960+/year"
    },
    {
        icon: <NexusIcon size={24} className="text-background" />,
        title: "Nexus Included",
        description: "Full GDPR cookie consent, privacy policy generation, and consent analytics included natively. No third-party compliance tools needed.",
        value: "Save €84–€360/year"
    },
    {
        icon: <Zap size={24} className="text-background" />,
        title: "Continuous Optimization",
        description: "Your digital presence evolves with AI, search algorithms, and user behavior. We iterate based on real data, not guesswork.",
        value: "Ongoing ROI"
    }
];

const homeFeatures = [
    {
        icon: <Package size={24} className="text-background" />,
        label: "01",
        title: "All-Inclusive Stack",
        description: "Hosting, reservation tools, privacy compliance, and maintenance bundled into one retainer. No separate subscriptions."
    },
    {
        icon: <BarChart3 size={24} className="text-background" />,
        label: "02",
        title: "Data-Driven Growth",
        description: "We continuously gather behavioral data and make informed iterations to drive more guests through your door."
    },
    {
        icon: <ShieldCheck size={24} className="text-background" />,
        label: "03",
        title: "Zero Hidden Costs",
        description: "Transparent, predictable monthly pricing. No per-transaction fees, no surprise hosting bills."
    }
];

// --- Offers variant ---
const OffersVariant = () => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const cardsRef = useRef([]);
    const footerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (headerRef.current) {
                gsap.from(headerRef.current, {
                    y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
                    scrollTrigger: { trigger: headerRef.current, start: 'top 85%' }
                });
            }
            cardsRef.current.filter(Boolean).forEach((card, i) => {
                gsap.from(card, {
                    opacity: 0, duration: 0.8, delay: i * 0.15, ease: 'power3.out',
                    scrollTrigger: { trigger: card, start: 'top 85%' }
                });
            });
            if (footerRef.current) {
                gsap.from(footerRef.current, {
                    y: 20, opacity: 0, duration: 0.8, delay: 0.5, ease: 'power3.out',
                    scrollTrigger: { trigger: footerRef.current, start: 'top 90%' }
                });
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="w-full my-24 md:my-32 py-24 md:py-32 relative z-20 overflow-hidden bg-textdark">
            <img
                src="/assets/membership-background.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width="1920"
                height="1072"
                className="absolute inset-0 w-full h-full object-cover object-center z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-textdark/95 via-textdark/70 to-transparent z-0 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div
                    ref={headerRef}
                    className="max-w-3xl mb-16 md:mb-24 mt-32 md:mt-48"
                >
                    <p className="font-data text-xs md:text-sm font-bold tracking-widest text-[#F2F0E9]/80 uppercase mb-4">
                        The Model
                    </p>
                    <h2 className="font-heading font-bold text-4xl md:text-6xl text-background tracking-tighter leading-none mb-8">
                        Why a <span className="font-drama italic text-accent font-normal px-2">Membership?</span>
                    </h2>
                    <div className="font-sans text-background/80 text-lg md:text-xl leading-relaxed font-light flex flex-col gap-6">
                        <p>
                            Building the foundation of the website is just the start. The real value comes from gathering data over time and making calculated iterations based on that data.
                        </p>
                        <p>
                            Our membership model ensures your digital presence adapts alongside fast-moving changes in AI, search, and local findability. We get to know your users over time, and based on their behavior, we make informed decisions to maximize your ROI.
                        </p>
                        <p>
                            Every retainer includes full access to our proprietary ecosystem: Vonzie ReMesa for reservation management, Vonzie Nexus for GDPR compliance, enterprise-grade hosting, and ongoing maintenance. These are tools other providers charge separately for. We include them because we believe the complete stack should work as one.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {offersFeatures.map((feature, index) => (
                        <div
                            key={feature.title}
                            ref={el => cardsRef.current[index] = el}
                            className="bg-gradient-to-br from-background/20 to-background/5 border border-background/20 rounded-2xl p-8 hover:bg-background/20 hover:border-accent/40 transition-colors duration-500 group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent transition-all duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="font-sans font-medium text-xl text-background mb-3">
                                {feature.title}
                            </h3>
                            <p className="font-sans text-background/70 leading-relaxed font-light text-sm md:text-base">
                                {feature.description}
                            </p>
                            {feature.value && (
                                <div className="mt-4 pt-3 border-t border-background/10">
                                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase">
                                        {feature.value}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div
                    ref={footerRef}
                    className="mt-12 bg-accent/10 border border-accent/20 rounded-2xl p-6 md:p-8 text-center"
                >
                    <p className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-3">
                        Total bundled value in every retainer
                    </p>
                    <p className="font-heading text-3xl md:text-4xl font-bold text-background tracking-tight mb-2">
                        €680 – €1,320+<span className="text-lg font-normal text-background/50"> /year</span>
                    </p>
                    <p className="text-background/60 text-sm max-w-lg mx-auto">
                        in tools and licenses included at no additional cost, on top of hosting, maintenance, and continuous optimization.
                    </p>
                </div>
            </div>
        </section>
    );
};

// --- Home variant ---
const HomeVariant = () => {
    const sectionRef = useRef(null);
    const glowRef = useRef(null);
    const headerRef = useRef(null);
    const featuresRef = useRef([]);

    const handleMouseMove = React.useCallback((e) => {
        if (!glowRef.current || !sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glowRef.current.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
        glowRef.current.style.opacity = '1';
    }, []);

    const handleMouseLeave = React.useCallback(() => {
        if (!glowRef.current) return;
        glowRef.current.style.opacity = '0';
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (headerRef.current) {
                gsap.from(headerRef.current, {
                    y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
                    scrollTrigger: { trigger: headerRef.current, start: 'top 85%' }
                });
            }
            featuresRef.current.filter(Boolean).forEach((el, i) => {
                gsap.from(el, {
                    y: 20, opacity: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 88%' }
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full py-32 md:py-40 -mt-1 relative z-20 overflow-hidden bg-primary"
        >
            {/* Mouse-reactive glow */}
            <div
                ref={glowRef}
                className="absolute w-[600px] h-[600px] rounded-full pointer-events-none z-0 opacity-0 transition-opacity duration-500"
                style={{ background: 'radial-gradient(circle, rgba(204,88,51,0.08) 0%, transparent 70%)' }}
            />

            {/* Textured background layers */}
            <div className="absolute inset-0 z-0">
                <svg className="absolute inset-0 w-full h-full opacity-[0.35]" xmlns="http://www.w3.org/2000/svg">
                    <filter id="grain">
                        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                        <feColorMatrix type="saturate" values="0" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#grain)" opacity="0.12" />
                </svg>
                <div className="absolute top-12 left-12 w-24 h-24 border-l border-t border-background/[0.06] hidden md:block" />
                <div className="absolute bottom-12 right-12 w-24 h-24 border-r border-b border-background/[0.06] hidden md:block" />
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <div ref={headerRef} className="text-center mb-20">
                    <p className="font-data text-xs md:text-sm font-bold tracking-widest text-background/50 uppercase mb-6">
                        [_the_model]
                    </p>
                    <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-background tracking-tight leading-[1.1] mb-8">
                        Why a <span className="font-drama italic text-accent font-normal">Membership?</span>
                    </h2>
                    <p className="font-sans text-background/70 text-lg md:text-xl leading-relaxed font-light max-w-2xl mx-auto">
                        Your website isn't a one-time project. It's a living system. We bundle everything into one predictable retainer so you can focus on your guests, not your tech stack.
                    </p>
                </div>

                <div className="flex items-center justify-center gap-4 mb-20">
                    <div className="h-px w-16 bg-accent/30" />
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                    <div className="h-px w-16 bg-accent/30" />
                </div>

                <div className="flex flex-col gap-12 md:gap-16 max-w-xl mx-auto">
                    {homeFeatures.map((feature, index) => (
                        <div
                            key={feature.title}
                            ref={el => featuresRef.current[index] = el}
                            className="flex items-start gap-6"
                        >
                            <div className="flex items-center gap-4 shrink-0">
                                <span className="font-data text-accent/40 text-sm font-bold tracking-widest">
                                    {feature.label}
                                </span>
                                <div className="w-12 h-12 rounded-xl bg-background/10 border border-background/10 flex items-center justify-center">
                                    {feature.icon}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-heading font-bold text-xl md:text-2xl text-background mb-2">
                                    {feature.title}
                                </h3>
                                <p className="font-sans text-background/60 text-sm md:text-base leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const MembershipContext = ({ variant = "offers" }) => {
    return variant === "home" ? <HomeVariant /> : <OffersVariant />;
};

export default MembershipContext;

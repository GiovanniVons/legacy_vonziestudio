import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Check, ArrowRight, ChevronDown, Layout, BarChart3, Globe, Settings, Utensils, Gauge } from 'lucide-react';
import SEO from '../components/SEO';

const capabilities = [
    {
        icon: <Utensils className="text-accent" size={24} />,
        title: 'Dynamic Menu Architecture',
        desc: 'CMS-powered menus that your team updates in minutes. Seasonal rotations, daily specials, allergen info -- all managed without touching code.',
    },
    {
        icon: <Layout className="text-accent" size={24} />,
        title: 'Modular Component Systems',
        desc: 'Developers define strict UI logic. Your marketing team populates content safely, without breaking layouts or performance.',
    },
    {
        icon: <BarChart3 className="text-accent" size={24} />,
        title: 'Webflow Analyze',
        desc: 'Granular user journey tracking. See where guests hesitate, how far they scroll your menu, and what drives confirmed reservations.',
    },
    {
        icon: <Globe className="text-accent" size={24} />,
        title: 'Multi-Location Architecture',
        desc: 'Centralized brand consistency across every venue with per-location content autonomy. One CMS, many restaurants.',
    },
    {
        icon: <Settings className="text-accent" size={24} />,
        title: 'Booking Integration',
        desc: 'Vonzie ReMesa reservation management built into your Webflow architecture. No third-party widget conflicts.',
    },
    {
        icon: <Gauge className="text-accent" size={24} />,
        title: 'Performance Optimization',
        desc: 'Quarterly conversion optimization rounds based on real guest behavior data. We improve your site every single quarter.',
    },
];

const caseStudyKpis = [
    { value: '+25-30%', label: 'Bookings Increase' },
    { value: '+40%', label: 'Session Retention' },
    { value: '2', label: 'Sites, One CMS' },
];

const faqs = [
    {
        q: 'What does "Webflow Certified Expert" actually mean?',
        a: "Webflow's Certified Expert program is a vetted credential. It means we have proven, deep expertise in Webflow's platform -- architecture, CMS, interactions, performance optimization, and enterprise deployments. Fewer than 1% of Webflow users hold this certification.",
    },
    {
        q: 'Why Webflow instead of WordPress or Squarespace?',
        a: "WordPress requires plugins for everything and breaks constantly. Squarespace is rigid and slow. Webflow gives us full design control with enterprise-grade hosting, a visual CMS your team can actually use, and built-in analytics. It's the only platform that bridges engineering precision with marketing agility.",
    },
    {
        q: 'Can my team update the website themselves?',
        a: "Absolutely. That's the whole point. We build the architecture and components. Your team updates menus, specials, events, and blog posts through Webflow's Editor -- a clean, intuitive interface that requires zero technical knowledge.",
    },
    {
        q: 'Which tier includes Webflow?',
        a: 'Webflow is the CMS architecture for our Performance (Tier 2) and Multi-Location (Tier 3) builds. Tier 1 (Essential) uses a streamlined stack optimized for speed and simplicity. As your restaurant grows, you can upgrade to the Webflow architecture.',
    },
];

const seoSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Webflow Certified Expert Restaurant Website Development',
    provider: {
        '@type': 'Organization',
        name: 'Vonzie Studio',
        url: 'https://vonzie.studio',
    },
    description:
        'Webflow Certified Expert development for restaurants. Custom CMS architecture, dynamic menus, and quarterly performance optimization for hospitality brands.',
    areaServed: 'Europe',
    serviceType: 'Web Development',
});

const WebflowPage = () => {
    const containerRef = useRef(null);
    const [openFaq, setOpenFaq] = useState(null);
    const [showStickyCta, setShowStickyCta] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.fade-up', {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.1,
            });

            gsap.utils.toArray('.scroll-reveal').forEach((el) => {
                gsap.from(el, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                    },
                });
            });

            gsap.utils.toArray('.stagger-reveal').forEach((container) => {
                gsap.from(container.querySelectorAll('.stagger-item'), {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: container,
                        start: 'top 85%',
                    },
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const heroHeight = window.innerHeight;
            const finalCta = document.getElementById('webflow-cta');
            const nearBottom = finalCta && finalCta.getBoundingClientRect().top < window.innerHeight;
            setShowStickyCta(scrollY > heroHeight * 0.8 && !nearBottom);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div ref={containerRef} className="font-sans">
            <SEO
                title="Webflow Certified Expert for Restaurants | Vonzie Studio"
                description="Vonzie Studio is a Webflow Certified Expert building custom restaurant websites with dynamic menus, CMS-powered content, and quarterly performance optimization."
                url="https://vonzie.studio/webflow"
                keywords="webflow certified expert, webflow restaurant website, webflow hospitality, webflow cms restaurant, webflow expert developer"
                schema={seoSchema}
            />

            {/* ========== 1. HERO ========== */}
            <section className="bg-primary min-h-[85vh] flex flex-col justify-center relative overflow-hidden pt-32 pb-20 px-6 md:px-12 lg:px-24">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.15),transparent_70%)] pointer-events-none" />

                <div className="max-w-5xl">
                    <div className="fade-up mb-8">
                        <img
                            src="/assets/certified_partner_badge_blue.svg"
                            alt="Webflow Certified Expert Developer"
                            className="h-12 md:h-14 w-auto"
                        />
                    </div>
                    <p className="fade-up font-data text-background/50 text-xs tracking-[0.3em] uppercase mb-6">
                        Webflow Certified Expert
                    </p>
                    <h1 className="fade-up font-heading font-bold text-4xl md:text-6xl lg:text-8xl text-background tracking-tight leading-[1.05] mb-6">
                        Restaurant Websites<br />
                        Built on Webflow
                    </h1>
                    <p className="fade-up text-background/60 text-lg md:text-xl max-w-2xl mb-10">
                        We combine Webflow Certified expertise with 10+ years of restaurant industry knowledge. The result: websites your team can actually manage, with performance data that drives more reservations every quarter.
                    </p>
                    <div className="fade-up flex flex-col sm:flex-row items-start gap-4">
                        <Link
                            to="/contact?source=webflow"
                            className="magnetic-button group overflow-hidden relative w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-background px-8 py-5 rounded-[2rem] font-sans font-medium text-lg transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03]"
                        >
                            <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Discuss Your Project <ArrowRight size={20} />
                            </span>
                        </Link>
                        <Link
                            to="/offers/performance"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-background/20 text-background/70 hover:text-background px-8 py-5 rounded-[2rem] font-sans font-medium text-lg transition-colors"
                        >
                            View Performance Tier
                        </Link>
                    </div>

                    <div className="fade-up flex flex-wrap gap-4 mt-12">
                        {['Webflow Certified', 'Restaurant Specialists', 'Quarterly Optimization'].map((badge) => (
                            <span
                                key={badge}
                                className="font-data text-xs text-background/50 tracking-widest uppercase border border-background/10 rounded-full px-4 py-2"
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 2. PROBLEM ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        The problem
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-6 max-w-4xl">
                        Generic Websites Don't Work for Restaurants
                    </h2>
                    <p className="scroll-reveal text-textdark/70 text-lg mb-16 max-w-3xl">
                        Most web agencies treat restaurant websites like any other project. They don't understand seasonal menus, reservation flows, multi-location content, or how a Friday night surge breaks a poorly built booking system.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-reveal">
                        {[
                            {
                                title: 'Content Bottlenecks',
                                desc: "Your marketing team submits a ticket to developers every time the menu changes. By the time it's live, the special is already over.",
                            },
                            {
                                title: 'Template Limitations',
                                desc: "Squarespace and Wix templates can't handle dynamic menus, multi-location content, or the CMS complexity a growing restaurant group needs.",
                            },
                            {
                                title: 'No Performance Data',
                                desc: "You have no idea how guests interact with your website. No scroll data, no booking funnel analysis, no way to improve what you can't measure.",
                            },
                            {
                                title: 'Developer Dependency',
                                desc: 'Every small change requires a developer. Your website becomes a cost center instead of a revenue driver.',
                            },
                        ].map((item, i) => (
                            <div key={i} className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] p-6 md:p-8">
                                <h3 className="font-heading font-bold text-xl text-primary mb-3">{item.title}</h3>
                                <p className="text-textdark/70 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 3. CERTIFICATION + SOLUTION ========== */}
            <section className="bg-primary py-20 md:py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.12),transparent_70%)] pointer-events-none" />

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
                        <div className="md:w-2/3">
                            <p className="scroll-reveal font-data text-background/50 text-xs tracking-[0.3em] uppercase mb-4">
                                The solution
                            </p>
                            <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-background tracking-tight mb-6">
                                Webflow Expertise Meets Restaurant Knowledge
                            </h2>
                            <p className="scroll-reveal text-background/60 text-lg mb-8">
                                Vonzie Studio is one of the few agencies that combines Webflow Certified Expert credentials with real restaurant industry experience. Our founder spent 10+ years in the kitchen and on the floor before building websites for the industry. We don't just build Webflow sites -- we build restaurant systems that happen to run on Webflow.
                            </p>
                            <ul className="space-y-4 scroll-reveal">
                                {[
                                    'Certified by Webflow -- vetted expertise in architecture, CMS, and performance',
                                    'Custom CMS structures designed for hospitality operations',
                                    'Your team manages content. We handle engineering.',
                                    'Quarterly optimization with Webflow Analyze data',
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-background/80">
                                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check size={12} className="text-accent" />
                                        </div>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="md:w-1/3 flex flex-col items-center gap-6 md:pt-16">
                            <div className="bg-background/5 border border-background/10 rounded-[2rem] p-8 text-center">
                                <img
                                    src="/assets/certified_partner_badge_blue.svg"
                                    alt="Webflow Certified Expert Developer"
                                    className="h-16 w-auto mx-auto mb-6"
                                />
                                <p className="font-heading font-bold text-xl text-background mb-2">Certified Expert</p>
                                <p className="text-background/50 text-sm">
                                    Vonzie Studio holds official Webflow Certified Expert Developer credentials.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 4. CAPABILITIES GRID ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        What we build
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-16">
                        Restaurant-Grade Webflow Architecture
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-reveal">
                        {capabilities.map((cap, i) => (
                            <div
                                key={i}
                                className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] p-8 hover:border-accent/30 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                                    {cap.icon}
                                </div>
                                <h3 className="font-heading font-bold text-xl text-primary mb-3">{cap.title}</h3>
                                <p className="text-textdark/70 text-sm leading-relaxed">{cap.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 5. CASE STUDY ========== */}
            <section className="bg-background pb-20 md:pb-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Case study
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-12">
                        Plaza de Vogel: Webflow in Action
                    </h2>

                    <div className="scroll-reveal flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-full md:w-1/2 rounded-[2rem] overflow-hidden border border-primary/10">
                            <img
                                src="/assets/plaza de vogel.avif"
                                alt="Plaza de Vogel restaurant website built on Webflow by Vonzie Studio"
                                loading="lazy"
                                decoding="async"
                                width="800"
                                height="500"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        <div className="w-full md:w-1/2">
                            <p className="text-textdark/70 text-lg mb-6 leading-relaxed">
                                A family restaurant in the Netherlands needing both online ordering and dining reservations. We built a fully custom Webflow platform with dynamic CMS menus, dual-site architecture, and dynamic event booking forms.
                            </p>
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                {caseStudyKpis.map((kpi, i) => (
                                    <div key={i} className="bg-primary rounded-xl p-4 text-center">
                                        <p className="font-heading font-bold text-2xl md:text-3xl text-background mb-1">{kpi.value}</p>
                                        <p className="font-data text-[10px] text-background/50 tracking-widest uppercase">{kpi.label}</p>
                                    </div>
                                ))}
                            </div>
                            <Link
                                to="/projects/plaza-de-vogel"
                                className="inline-flex items-center gap-2 text-accent font-sans font-medium hover:text-primary transition-colors"
                            >
                                Read full case study <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 6. PRICING PATH ========== */}
            <section className="bg-primary py-20 md:py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="max-w-5xl mx-auto relative z-10">
                    <p className="scroll-reveal font-data text-background/50 text-xs tracking-[0.3em] uppercase mb-4">
                        Growth path
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-background tracking-tight mb-4">
                        Where Webflow Fits
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-16 max-w-2xl">
                        Webflow powers our Performance and Multi-Location tiers. Start with Essential, upgrade to the full Webflow CMS architecture when you're ready.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-reveal">
                        {/* Performance Tier */}
                        <div className="stagger-item bg-background/5 border border-background/10 rounded-[2rem] p-8 md:p-10">
                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src="/assets/certified_partner_badge_blue.svg"
                                    alt=""
                                    className="h-6 w-auto opacity-70"
                                />
                                <span className="font-data text-accent font-bold text-xs tracking-widest">TIER_02</span>
                            </div>
                            <h3 className="font-heading font-bold text-3xl text-background mb-2">Performance</h3>
                            <p className="text-background/60 text-sm mb-6">
                                Growth-focused restaurants wanting custom design, Webflow CMS, and deep data analytics.
                            </p>
                            <div className="border-t border-background/10 pt-6 mb-6">
                                <p className="font-heading text-4xl font-bold text-background mb-1">
                                    €2,500 <span className="text-lg font-normal text-background/50 font-sans">setup</span>
                                </p>
                                <p className="font-data text-xs text-background/50">+ €175/month (12-month commit)</p>
                            </div>
                            <ul className="space-y-3 text-sm text-background/60 mb-8">
                                {['Custom Webflow CMS Architecture', 'Dynamic Menu Management', 'Webflow Analyze Integration', 'Quarterly Optimization Rounds', 'ReMesa Growth Suite'].map(
                                    (item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check size={14} className="text-accent mt-0.5 flex-shrink-0" />
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>
                            <Link
                                to="/offers/performance"
                                className="magnetic-button w-full bg-accent text-background flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-bold hover:bg-[#B84E2D] transition-colors"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    View Performance Tier <ArrowRight size={16} />
                                </span>
                            </Link>
                        </div>

                        {/* Multi-Location Tier */}
                        <div className="stagger-item bg-background/5 border border-background/10 rounded-[2rem] p-8 md:p-10">
                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src="/assets/certified_partner_badge_blue.svg"
                                    alt=""
                                    className="h-6 w-auto opacity-70"
                                />
                                <span className="font-data text-background/50 font-bold text-xs tracking-widest">TIER_03</span>
                            </div>
                            <h3 className="font-heading font-bold text-3xl text-background mb-2">Multi-Location</h3>
                            <p className="text-background/60 text-sm mb-6">
                                Enterprise-grade Webflow systems for restaurant groups requiring centralized architecture.
                            </p>
                            <div className="border-t border-background/10 pt-6 mb-6">
                                <p className="font-heading text-4xl font-bold text-background">Custom</p>
                                <p className="font-data text-xs text-background/50">Tailored to your portfolio</p>
                            </div>
                            <ul className="space-y-3 text-sm text-background/60 mb-8">
                                {['Multi-Location Webflow Architecture', 'Centralized Brand CMS', 'Per-Venue Content Autonomy', 'Dedicated Account Management', 'Custom Integrations'].map(
                                    (item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check size={14} className="text-accent mt-0.5 flex-shrink-0" />
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>
                            <Link
                                to="/offers/multi-location"
                                className="magnetic-button w-full border border-background/20 text-background flex items-center justify-center px-6 py-4 rounded-[2rem] font-sans font-medium hover:bg-background/5 transition-colors"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    View Multi-Location Tier <ArrowRight size={16} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== FAQ ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-3xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Questions
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-12">
                        Straight Answers
                    </h2>

                    <div className="space-y-4 stagger-reveal">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] overflow-hidden cursor-pointer"
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            >
                                <div className="flex items-center justify-between p-6 md:p-8">
                                    <h3 className="font-heading font-bold text-lg text-primary pr-4">{faq.q}</h3>
                                    <ChevronDown
                                        size={20}
                                        className={`text-primary/40 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                                    />
                                </div>
                                <div
                                    className={`grid transition-all duration-300 ease-in-out ${openFaq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-textdark/70 leading-relaxed text-sm px-6 md:px-8 pb-6 md:pb-8">
                                            {faq.a}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 7. FINAL CTA ========== */}
            <section id="webflow-cta" className="bg-primary py-20 md:py-32 px-6 relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.12),transparent_70%)] pointer-events-none" />

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="scroll-reveal flex items-center gap-4 mb-8">
                        <img
                            src="/assets/certified_partner_badge_blue.svg"
                            alt=""
                            className="h-10 w-auto"
                        />
                    </div>
                    <h2 className="scroll-reveal font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-background tracking-tight mb-4">
                        Ready to Build on<br />
                        <span className="text-accent">Webflow?</span>
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-10 max-w-2xl">
                        Let's talk about your restaurant's digital architecture. Whether you're upgrading from a template or building your first serious website, we'll design the right Webflow system for your operation.
                    </p>
                    <div className="scroll-reveal flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/contact?source=webflow"
                            className="magnetic-button group overflow-hidden relative inline-flex items-center gap-2 bg-accent text-background px-10 py-5 rounded-[2rem] font-sans font-bold text-lg transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] shadow-lg"
                        >
                            <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
                            <span className="relative z-10 flex items-center gap-2">
                                Start Your Project <ArrowRight size={20} />
                            </span>
                        </Link>
                        <Link
                            to="/assessment"
                            className="inline-flex items-center gap-2 border border-background/20 text-background/70 hover:text-background px-10 py-5 rounded-[2rem] font-sans font-medium text-lg transition-colors"
                        >
                            Take the Assessment
                        </Link>
                    </div>
                </div>
            </section>

            {/* Sticky mobile CTA */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${showStickyCta ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
            >
                <div className="bg-primary/95 backdrop-blur-md border-t border-background/10 px-4 py-3 flex items-center justify-between">
                    <div>
                        <p className="font-heading font-bold text-background text-sm">Webflow Expert</p>
                        <p className="font-data text-background/40 text-[10px] tracking-wider">Restaurant Specialists</p>
                    </div>
                    <Link
                        to="/contact?source=webflow"
                        className="bg-accent text-background px-5 py-2.5 rounded-full font-sans text-sm font-medium hover:bg-[#B84E2D] transition-colors"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default WebflowPage;

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight, Rocket, Shield, Zap, Server, Lock, Wrench, Gauge, ChevronDown } from 'lucide-react';
import SEO from '../../components/SEO';

gsap.registerPlugin(ScrollTrigger);

const features = [
    "A Website Built for Your Restaurant",
    "Fast, Reliable Hosting & Custom Domain",
    "Vonzie ReMesa Essential (Reservations, No Per-Cover Fees)",
    "GDPR & Privacy Compliance (Vonzie Nexus)",
    "Digital Menus (No PDFs)",
    "All the Pages You Need",
    "We Handle Updates for You",
    "Copy That Converts",
    "Quarterly Search Optimization"
];

const problems = [
    {
        title: "Slow Load Times",
        desc: "53% of visitors leave if your site takes over 3 seconds to load. Speed is revenue."
    },
    {
        title: "Generic Templates",
        desc: "Copy-paste designs that fail to capture the atmosphere and identity of your venue."
    },
    {
        title: "Static PDF Menus",
        desc: "Broken on mobile, invisible to search engines, impossible to update quickly."
    },
    {
        title: "Bloated Timelines & Costs",
        desc: "Most agencies charge €2,000–€5,000+ and take months to deliver something mediocre."
    }
];

const steps = [
    {
        num: "1",
        title: "Take the 60-Second Assessment",
        desc: "Answer a few questions about your restaurant, your goals, and what you need."
    },
    {
        num: "2",
        title: "Get Your Personalized Recommendation",
        desc: "We instantly match you to the right package based on your answers."
    },
    {
        num: "3",
        title: "We Handle Everything",
        desc: "Branding, copywriting, architecture, deployment — all done for you."
    },
    {
        num: "4",
        title: "Live in 1 Week",
        desc: "Your fully built website goes live. Custom-made, not automated — this is where we invest all our effort."
    }
];

const retainerFeatures = [
    {
        icon: <Server className="text-background/80" size={24} />,
        title: "Secure Hosting",
        desc: "Fast, secure hosting with continuous uptime monitoring."
    },
    {
        icon: <Lock className="text-background/80" size={24} />,
        title: "Ecosystem Access",
        desc: "Full access to Vonzie ReMesa (reservations) and Nexus (privacy compliance)."
    },
    {
        icon: <Wrench className="text-background/80" size={24} />,
        title: "Ongoing Maintenance",
        desc: "Security updates, content changes, and local search optimization."
    },
    {
        icon: <Gauge className="text-background/80" size={24} />,
        title: "Performance Analytics",
        desc: "We track how guests use your site so we can improve it over time."
    }
];

const faqs = [
    {
        q: "\"It's too expensive for my restaurant.\"",
        a: "If your website brings in just 3 extra guests per week at €30 average spend, that's €4,680/year — a 468% return on your €1,000 investment. That's about €2/day. Less than a cup of coffee."
    },
    {
        q: "\"I already have social media, why do I need a website?\"",
        a: "77% of diners check a restaurant's website before visiting. Google (19%) beats social media (15%) for restaurant discovery. Social media is rented space — one algorithm change and your audience disappears. A website is owned real estate that works 24/7."
    },
    {
        q: "\"I don't have time for this.\"",
        a: "We only need 30 minutes of your time. You answer a few questions about your restaurant and send us your menu and brand assets. We handle everything else. Your website is ready within one week."
    },
    {
        q: "\"Can't I just use Wix or Squarespace?\"",
        a: "Wix/Squarespace with restaurant features cost €30–€50/month — that's €1,080–€1,800 over 3 years, plus 10–40 hours of your own time. Vonzie: €1,000 setup + €780/year, fully done-for-you, with reservation management and GDPR compliance included."
    }
];

const portfolio = [
    { name: "China Star Group", image: "/assets/projects/chinese.webp", tier: "TIER_02", desc: "Luxury brand platform for a 60+ location restaurant group in Hong Kong." },
    { name: "The Dog House Bali", image: "/assets/projects/doghousebali.webp", tier: "TIER_01", desc: "Sports bar & grill with live event booking in Canggu, Bali." },
    { name: "Plaza de Vogel", image: "/assets/plaza de vogel.avif", tier: "TIER_02", desc: "Family restaurant balancing online ordering with dining reservations." },
    { name: "Olympiana Creamery", image: "/assets/projects/olympiana.webp", tier: "TIER_02", desc: "Artisan Greek cheese brand with cinematic storytelling website." }
];

const seoSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Essential Restaurant Website Architecture",
    "provider": {
        "@type": "Organization",
        "name": "Vonzie Studio",
        "url": "https://vonzie.studio"
    },
    "description": "Custom-built restaurant website delivered in one week with hosting, GDPR compliance, digital menus, and reservation management included.",
    "offers": {
        "@type": "Offer",
        "price": "1000",
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock"
    },
    "areaServed": "Europe"
});

const Tier1AdsEN = () => {
    const containerRef = useRef(null);
    const [openFaq, setOpenFaq] = useState(null);
    const [showStickyCta, setShowStickyCta] = useState(false);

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

            gsap.utils.toArray(".scroll-reveal").forEach((el) => {
                gsap.from(el, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                    }
                });
            });

            gsap.utils.toArray(".stagger-reveal").forEach((container) => {
                gsap.from(container.querySelectorAll(".stagger-item"), {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: container,
                        start: "top 85%",
                    }
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const heroHeight = window.innerHeight;
            const finalCta = document.getElementById('get-started');
            const nearBottom = finalCta && finalCta.getBoundingClientRect().top < window.innerHeight;
            setShowStickyCta(scrollY > heroHeight * 0.8 && !nearBottom);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div ref={containerRef} className="font-sans bg-background">
            <SEO
                title="Restaurant Website Design | Built in 1 Week | From €1,000 | Vonzie Studio"
                description="Custom restaurant website delivered in one week. From €1,000 setup + €65/month. GDPR compliant. No templates. No bloated timelines."
                url="https://vonzie.studio/ads/restaurant-website"
                keywords="restaurant website design, cafe website, restaurant web design, affordable restaurant website, restaurant website builder"
                schema={seoSchema}
                noindex={true}
            />

            {/* Global Noise Overlay */}
            <div className="pointer-events-none fixed inset-0 z-[9999]">
                <svg className="absolute inset-0 w-full h-full opacity-[0.08] mix-blend-overlay" xmlns="http://www.w3.org/2000/svg">
                    <filter id="adsNoiseFilter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#adsNoiseFilter)" />
                </svg>
            </div>

            {/* ========== 1. HERO ========== */}
            <section className="bg-primary min-h-screen flex flex-col relative overflow-hidden">
                {/* Accent top bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />

                {/* Hero content */}
                <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-24 pb-16 md:pb-24 max-w-6xl">
                    <img src="/assets/vonzie-logo-white.svg" alt="Vonzie Studio" className="fade-up h-5 w-auto opacity-80 mb-8" />
                    <p className="fade-up font-data text-accent text-xs tracking-[0.3em] uppercase mb-8">
                        Tier_01 Architecture
                    </p>
                    <h1 className="fade-up font-heading font-bold text-4xl md:text-6xl lg:text-8xl text-background tracking-tight leading-[1.05] mb-6">
                        Restaurant Websites<br />
                        From €1,000
                    </h1>
                    <p className="fade-up text-background/60 text-lg md:text-xl max-w-xl mb-10">
                        Get a stunning, mobile-friendly website built exclusively for your restaurant. Ready in one week.
                    </p>
                    <div className="fade-up flex flex-col sm:flex-row items-start gap-4">
                        <Link
                            to="/ads/assessment"
                            className="magnetic-button group overflow-hidden relative w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-background px-8 py-5 rounded-[2rem] font-sans font-medium text-lg transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03]"
                        >
                            <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
                            <span className="relative z-10 flex items-center justify-center gap-2 text-center">
                                Get Your Free Website Recommendation <ArrowRight size={20} />
                            </span>
                        </Link>
                    </div>
                    <p className="fade-up font-data text-background/40 text-xs tracking-wider mt-4">
                        6 questions · Takes 60 seconds · 100% free
                    </p>
                    <a
                        href="https://wa.me/message/BLL3OKVECQCOD1"
                        target="_blank"
                        rel="noreferrer"
                        className="fade-up inline-block text-background/50 hover:text-background text-sm font-sans mt-3 underline underline-offset-4 decoration-background/20 hover:decoration-background/50 transition-colors"
                    >
                        Skip the quiz, start your project →
                    </a>

                    {/* Trust badges */}
                    <div className="fade-up flex flex-wrap gap-4 mt-12">
                        {["Built in 1 Week", "No Templates", "GDPR Compliant"].map((badge) => (
                            <span key={badge} className="font-data text-xs text-background/50 tracking-widest uppercase border border-background/10 rounded-full px-4 py-2">
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 2. PROBLEM/AGITATION ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        The problem with restaurant websites
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-6 max-w-4xl">
                        Is Your Restaurant Invisible Online?
                    </h2>
                    <p className="scroll-reveal text-textdark/70 text-lg mb-16 max-w-3xl">
                        77% of diners check a restaurant's website before visiting. Nearly 70% said poor website design discouraged them from going. If your digital presence isn't working, you're losing guests every single day.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-reveal">
                        {problems.map((item, i) => (
                            <div key={i} className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] p-6 md:p-8">
                                <h3 className="font-heading font-bold text-xl text-primary mb-3">{item.title}</h3>
                                <p className="text-textdark/70 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 3. SOLUTION ========== */}
            <section className="bg-background pb-20 md:pb-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        The solution
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-6 max-w-4xl">
                        A custom-built website for your restaurant.
                    </h2>
                    <p className="scroll-reveal text-textdark/70 text-lg max-w-3xl mb-12">
                        7 years of custom web design experience refined into a process that delivers in days, not months. We build the foundation of your website in one week, and optimize based on real guest data.
                    </p>

                    {/* Value props */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 stagger-reveal">
                        {[
                            {
                                icon: <Rocket className="text-accent" size={24} />,
                                text: "Done-for-you process. We only need 30 minutes of your time."
                            },
                            {
                                icon: <Shield className="text-accent" size={24} />,
                                text: "GDPR compliant from day one. Built-in cookie & privacy automation."
                            },
                            {
                                icon: <Zap className="text-accent" size={24} />,
                                text: "Minimal external dependencies. You own everything."
                            }
                        ].map((item, i) => (
                            <div key={i} className="stagger-item flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    {item.icon}
                                </div>
                                <p className="text-textdark/80 leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 stagger-reveal">
                        {[
                            { value: "1 week", label: "Build Time" },
                            { value: "0", label: "External Dependencies" },
                            { value: "100%", label: "Custom Architecture" }
                        ].map((stat, i) => (
                            <div key={i} className="stagger-item bg-primary rounded-[2rem] p-8 text-center">
                                <p className="font-heading font-bold text-4xl md:text-5xl text-accent mb-2">{stat.value}</p>
                                <p className="font-data text-xs text-background/60 tracking-widest uppercase">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== PORTFOLIO PROOF ========== */}
            <section className="bg-background pb-20 md:pb-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Our work
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-16">
                        Built for Restaurants Like Yours
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 stagger-reveal">
                        {portfolio.map((project, i) => (
                            <div key={i} className="stagger-item group rounded-[2rem] overflow-hidden bg-white/60 border border-primary/10">
                                <div className="aspect-[16/10] overflow-hidden relative">
                                    <img
                                        src={project.image}
                                        alt={`${project.name} website by Vonzie Studio`}
                                        loading="lazy"
                                        decoding="async"
                                        width="800"
                                        height="500"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <span className="absolute top-3 left-3 font-data text-[10px] font-bold tracking-widest text-background bg-primary/80 backdrop-blur-sm px-3 py-1 rounded-full">
                                        {project.tier}
                                    </span>
                                </div>
                                <div className="p-5">
                                    <p className="font-heading font-bold text-primary mb-1">{project.name}</p>
                                    <p className="text-textdark/50 text-sm">{project.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="scroll-reveal font-data text-center text-xs text-textdark/40 tracking-widest uppercase mt-12">
                        Restaurants launched across Europe & Asia
                    </p>
                </div>
            </section>

            {/* ========== 4. HOW IT WORKS ========== */}
            <section className="bg-primary py-20 md:py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-background/50 text-xs tracking-[0.3em] uppercase mb-4">
                        How it works
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-background tracking-tight mb-16">
                        From Quiz to Live Website in 4 Steps
                    </h2>

                    <div className="space-y-8 max-w-2xl stagger-reveal">
                        {steps.map((step, i) => (
                            <div key={i} className="stagger-item flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-background font-data text-sm font-bold flex-shrink-0">
                                    {step.num}
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-background mb-1">{step.title}</h4>
                                    <p className="text-background/60 text-sm">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="scroll-reveal mt-12">
                        <Link
                            to="/ads/assessment"
                            className="magnetic-button group overflow-hidden relative inline-flex items-center gap-2 bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03]"
                        >
                            <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
                            <span className="relative z-10 flex items-center gap-2">
                                Start the Assessment <ArrowRight size={18} />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ========== 5. WHAT'S INCLUDED + ANCHOR PRICING ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Tier_01 Architecture
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-4">
                        Everything in the Essential Package
                    </h2>
                    <p className="scroll-reveal text-textdark/60 text-lg mb-12 max-w-2xl">
                        The uncompromising foundation for every Vonzie Studio build. Ideal for local cafes, bistros, and single-location restaurants.
                    </p>

                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                        {/* Feature checklist */}
                        <div className="flex-1">
                            <ul className="space-y-4 stagger-reveal">
                                {features.map((feature, i) => (
                                    <li key={i} className="stagger-item flex items-start gap-3 text-textdark/80">
                                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check size={12} className="text-accent" />
                                        </div>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Pricing card */}
                        <div className="scroll-reveal w-full lg:w-80 bg-background rounded-[2rem] p-8 text-center flex-shrink-0">
                            <p className="font-data text-xs text-textdark/40 tracking-widest mb-2 line-through">
                                WHAT MOST AGENCIES CHARGE: €2,000–€5,000+
                            </p>
                            <p className="font-data text-xs text-accent tracking-[0.3em] uppercase font-bold mb-4">
                                Your Investment
                            </p>
                            <p className="font-heading text-6xl md:text-7xl font-bold text-primary mb-1">€1,000</p>
                            <p className="font-data text-sm text-textdark/50 mb-6">one-time setup</p>
                            <div className="border-t border-primary/10 pt-6 mb-6">
                                <p className="font-heading text-2xl font-bold text-primary mb-1">+ €65/month</p>
                                <p className="font-data text-xs text-textdark/50">min. 12 months retainer</p>
                            </div>

                            {/* ROI calculation */}
                            <div className="bg-accent/5 border border-accent/20 rounded-2xl p-4 mb-6 text-left">
                                <p className="text-xs text-textdark/70 leading-relaxed">
                                    <span className="text-accent font-bold">468% ROI:</span> If your website brings in just 3 extra guests per week at €30 average, that's €4,680/year on a €1,000 investment.
                                </p>
                            </div>

                            <Link
                                to="/ads/assessment"
                                className="magnetic-button group overflow-hidden relative flex justify-center items-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-medium transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03]"
                            >
                                <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
                                <span className="relative z-10 flex items-center gap-2">Get Your Recommendation <ArrowRight size={16} /></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 6. BUNDLED VALUE ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="scroll-reveal bg-accent/5 border border-accent/20 rounded-[2rem] p-6 md:p-8">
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
                                    <strong className="text-primary"> Vonzie Nexus</strong> (GDPR compliance, normally €7–€30/mo) +
                                    fast hosting + ongoing maintenance.
                                </p>
                                <p className="text-accent font-data text-xs font-bold tracking-widest uppercase mt-4">
                                    That's about €2/day — less than a cup of coffee.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Monthly retainer breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 stagger-reveal">
                        {retainerFeatures.map((item, i) => (
                            <div key={i} className="stagger-item bg-primary rounded-[2rem] p-8">
                                <div className="w-10 h-10 rounded-2xl bg-background/10 flex items-center justify-center mb-4">
                                    {item.icon}
                                </div>
                                <h3 className="font-heading font-bold text-xl text-background mb-3">{item.title}</h3>
                                <p className="text-background/60 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 7. BUILT IN 1 DAY ========== */}
            <section className="overflow-hidden">
                <div className="flex flex-col md:flex-row min-h-[80vh]">
                    {/* Left — accent background */}
                    <div className="w-full md:w-1/2 bg-accent px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center">
                        <p className="scroll-reveal font-data text-background/60 text-xs tracking-[0.3em] uppercase mb-6">
                            Live in
                        </p>
                        <p className="scroll-reveal font-heading font-bold text-7xl md:text-8xl lg:text-[10rem] text-background leading-none tracking-tight mb-8">
                            1<span className="text-primary">_</span>WEEK
                        </p>
                        <p className="scroll-reveal text-background/80 text-lg max-w-sm mb-6">
                            No months. No endless revisions.<br />
                            One focused week.
                        </p>
                        <p className="scroll-reveal font-data text-background/50 text-sm">
                            Need it faster? Express 24-hour delivery available for +€500.
                        </p>
                    </div>

                    {/* Right — light background */}
                    <div className="w-full md:w-1/2 bg-background px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center">
                        <h3 className="scroll-reveal font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
                            Speed is a feature.
                        </h3>
                        <p className="scroll-reveal text-textdark/70 mb-8 max-w-md">
                            Every week your website sits in an agency pipeline is a week you lose potential guests. We get you live fast so you can start gathering real guest data.
                        </p>
                        <div className="scroll-reveal">
                            <Link
                                to="/ads/assessment"
                                className="magnetic-button group overflow-hidden relative inline-flex items-center gap-2 bg-primary text-background px-8 py-4 rounded-[2rem] font-sans font-medium transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03]"
                            >
                                <div className="absolute inset-0 bg-accent translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
                                <span className="relative z-10 flex items-center gap-2">
                                    Start Your Assessment <ArrowRight size={18} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 9. OBJECTION HANDLING / FAQ ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-3xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Common questions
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

            {/* ========== 10. GROWTH PATH ========== */}
            <section className="bg-background pb-20 md:pb-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Growth path
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-4">
                        Scale When You're Ready
                    </h2>
                    <p className="scroll-reveal text-textdark/60 text-lg mb-16 max-w-2xl">
                        Start with Tier_01 and upgrade as your restaurant grows. Each tier builds on the previous.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-reveal">
                        {/* Tier 01 — highlighted */}
                        <div className="stagger-item bg-primary text-background rounded-[2rem] p-8 md:p-10 flex flex-col">
                            <span className="font-data text-accent font-bold text-xs tracking-widest mb-3">TIER_01</span>
                            <h3 className="font-heading font-bold text-3xl mb-2">Essential</h3>
                            <p className="text-accent font-data text-sm font-bold mb-6">€1,000 + €65/mo</p>
                            <div className="border-t border-background/10 pt-6">
                                <ul className="space-y-3 text-sm text-background/70">
                                    {["Custom Architecture", "Fast, Reliable Hosting", "Digital Menus", "GDPR Compliance"].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Tier 02 */}
                        <div className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] p-8 md:p-10 flex flex-col">
                            <span className="font-data text-accent font-bold text-xs tracking-widest mb-3">TIER_02</span>
                            <h3 className="font-heading font-bold text-3xl text-primary mb-2">Performance</h3>
                            <p className="text-accent font-data text-sm font-bold mb-6">€2,500 + €175/mo</p>
                            <div className="border-t border-primary/10 pt-6">
                                <ul className="space-y-3 text-sm text-textdark/70">
                                    {["Everything in Tier_01", "Advanced Reservations", "Quarterly Optimization", "Conversion Analytics"].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Tier 03 */}
                        <div className="stagger-item bg-white/60 border border-primary/10 rounded-[2rem] p-8 md:p-10 flex flex-col">
                            <span className="font-data text-accent font-bold text-xs tracking-widest mb-3">TIER_03</span>
                            <h3 className="font-heading font-bold text-3xl text-primary mb-2">Enterprise</h3>
                            <p className="text-accent font-data text-sm font-bold mb-6">Custom — multi-location</p>
                            <div className="border-t border-primary/10 pt-6">
                                <ul className="space-y-3 text-sm text-textdark/70">
                                    {["Everything in Tier_01 & 02", "Custom CMS", "Central Reservation Hub", "Multi-Localization"].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 11. FINAL CTA ========== */}
            <section id="get-started" className="bg-primary py-20 md:py-32 px-6 relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Ready to start?
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-background tracking-tight mb-4">
                        Find Out Which Package<br />
                        <span className="text-accent">Fits Your Restaurant</span>
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-4 max-w-2xl">
                        Take our 60-second assessment. Get a personalized recommendation with exact pricing. No commitment, instant results.
                    </p>
                    <p className="scroll-reveal font-data text-background/30 text-xs tracking-widest mb-10">
                        6 QUESTIONS · NO COMMITMENT · INSTANT RESULTS
                    </p>
                    <div className="scroll-reveal">
                        <Link
                            to="/ads/assessment"
                            className="magnetic-button group overflow-hidden relative inline-flex items-center gap-2 bg-accent text-background px-10 py-5 rounded-[2rem] font-sans font-bold text-lg transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] shadow-lg"
                        >
                            <div className="absolute inset-0 bg-primary/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
                            <span className="relative z-10 flex items-center gap-2">
                                GET YOUR FREE RECOMMENDATION <ArrowRight size={20} />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ========== 12. PRIVACY FOOTER ========== */}
            <footer className="bg-primary border-t border-background/10 py-8 px-6">
                <div className="max-w-5xl mx-auto text-center">
                    <p className="font-data text-background/30 text-xs tracking-widest mb-4">
                        VONZIE STUDIO. &nbsp;|&nbsp; EST. 2026
                    </p>
                    <p className="text-background/40 text-xs leading-relaxed max-w-2xl mx-auto mb-4">
                        This page does not use tracking cookies. We use Google Tag Manager for anonymized analytics and ad performance measurement. Your data is processed in accordance with GDPR. By taking the assessment, you consent to being contacted about our services.
                    </p>
                    <div className="flex items-center justify-center gap-4 text-xs">
                        <Link to="/terms" target="_blank" rel="noopener noreferrer" className="text-background/40 hover:text-background/70 transition-colors underline">
                            Terms & Privacy Policy
                        </Link>
                    </div>
                    <p className="font-data text-background/20 text-xs tracking-widest mt-6">
                        &copy; 2026 Vonzie Studio. Rotterdam, Netherlands.
                    </p>
                </div>
            </footer>

            {/* Sticky mobile CTA */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${showStickyCta ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
            >
                <div className="bg-primary/95 backdrop-blur-md border-t border-background/10 px-4 py-3 flex items-center justify-between">
                    <div>
                        <p className="font-heading font-bold text-background text-sm">From €1,000</p>
                        <p className="font-data text-background/40 text-[10px] tracking-wider">Live in 1 week</p>
                    </div>
                    <Link
                        to="/ads/assessment"
                        className="bg-accent text-background px-5 py-2.5 rounded-full font-sans text-sm font-medium hover:bg-accent/90 transition-colors"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Tier1AdsEN;

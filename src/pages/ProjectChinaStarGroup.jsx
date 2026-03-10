import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, ExternalLink, Activity, Users, Search } from 'lucide-react';
import SEO from '../components/SEO';

gsap.registerPlugin(ScrollTrigger);

const ProjectChinaStarGroup = () => {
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

            gsap.from(".kpi-card", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".kpi-container",
                    start: "top 75%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const features = [
        {
            title: "Luxury Visual Architecture",
            desc: "Dark-theme design with gold accents, editorial photography, and Cormorant Garamond typography creating a premium brand atmosphere that signals sophistication from the first scroll."
        },
        {
            title: "Multi-Brand Portfolio System",
            desc: "Each of the four dining concepts -- China Star Buffet, Jade Wok, Lucky Bowl Express, and Golden Dragon Grill -- is presented as a distinct collection with its own visual identity, feature set, and positioning, while the grid layout maintains corporate cohesion."
        },
        {
            title: "Corporate Authority Engine",
            desc: "Prominent statistics section (60+ locations, 25+ years, 4 brands, 1,500+ team) provides instant credibility for stakeholders and franchise prospects evaluating the group's scale and operational maturity."
        },
        {
            title: "Consumer Journey Architecture",
            desc: "Clear pathways for reservations, location finding, menu exploration, and careers -- structured so visitors reach their intent within two clicks regardless of entry point."
        },
        {
            title: "Vonzie Hosting & Performance",
            desc: "Image-heavy luxury design served on globally-optimized Vonzie hosting, ensuring the cinematic experience loads fast across all US regions without sacrificing visual fidelity."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: China Star Group | Vonzie Studio Projects"
                description="How Vonzie Studio built a luxury brand platform for China Star Group, unifying 60+ restaurant locations and four dining concepts under the Yuan Dining identity."
                url="https://vonzie.studio/projects/china-star-group"
                image="https://vonzie.studio/assets/projects/chinese.jpg"
                keywords="China Star Group, Yuan Dining, restaurant group website, multi-brand hospitality, luxury restaurant design"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "China Star Group Case Study",
                    "description": "How Vonzie Studio built a luxury brand platform for China Star Group, unifying 60+ restaurant locations and four dining concepts under the Yuan Dining identity.",
                    "url": "https://vonzie.studio/projects/china-star-group",
                    "image": "https://vonzie.studio/assets/projects/chinese.jpg",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "Web Design Case Study",
                    "keywords": "China Star Group, Yuan Dining, restaurant group website, multi-brand hospitality, luxury restaurant design"
                })}
            />
            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <Link to="/projects" className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Projects
                </Link>
                <div className="flex items-center gap-4 mb-4">
                    <span className="font-data text-xs px-3 py-1 bg-accent border border-accent text-background rounded-full uppercase font-bold tracking-widest shadow-sm">
                        Tier_02
                    </span>
                    <span className="font-data text-xs text-textdark/50 tracking-widest uppercase">Performance Architecture</span>
                </div>
                <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    China Star Group
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">China Star Group</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Tier_02</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://cgi-group.vonzie-host.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">United States</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary text-sm leading-tight">Food & Hospitality / Multi-Brand</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Agency</p>
                        <p className="font-bold text-primary">Vonzie Studio</p>
                    </div>
                </div>
            </div>

            {/* Hero Image */}
            <div className="w-full max-w-6xl mx-auto mb-24 px-4 md:px-6 fade-up">
                <div className="w-full aspect-video rounded-[3rem] overflow-hidden bg-primary/5">
                    <img
                        src="/assets/projects/chinese.jpg"
                        alt="China Star Group luxury brand platform showcasing Yuan Dining's elevated restaurant portfolio"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Content Sections */}
            <div className="max-w-4xl mx-auto px-6">

                {/* 1. Overview */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">1. Overview</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-6">
                            China Star Group has quietly built one of the largest Chinese restaurant networks in America. With 60+ locations across US malls, four distinct dining concepts, and a team of 1,500+, the group has spent 25 years growing through operational excellence and consistent quality.
                        </p>
                        <p className="mb-6">
                            But scale alone doesn't build a brand. Despite the impressive footprint, the group lacked a digital presence that could communicate the sophistication and ambition behind the operation. The gap between what China Star Group had built and how the world perceived it was widening.
                        </p>
                        <p>
                            Vonzie Studio was brought on to architect a luxury brand platform under the Yuan Dining identity -- a site that repositions the group from mall food court to curated dining portfolio, giving stakeholders, franchise prospects, and consumers a digital experience worthy of the enterprise behind it.
                        </p>
                    </div>
                </div>

                {/* 2. Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">Building a digital identity for a 60+ location restaurant group requires solving problems most single-venue brands never face:</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Brand Elevation:</strong> Transitioning 25 years of mall-based operations into a luxury dining group identity. The digital experience needed to communicate premium without disconnecting from the accessible, family-friendly reality of the restaurants.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Multi-Brand Architecture:</strong> Four distinct restaurant concepts -- China Star Buffet, Jade Wok, Lucky Bowl Express, and Golden Dragon Grill -- each with different value propositions and audiences, unified under one corporate umbrella without diluting individual brand identity.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Dual Audience Navigation:</strong> The site serves both consumers (finding locations, browsing menus, making reservations) and corporate stakeholders (investors, franchise partners, mall operators) evaluating the group's scale and professionalism.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Mid-page Image Break */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up">
                    <img
                        src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2670&auto=format&fit=crop"
                        alt="Upscale restaurant dining environment reflecting the premium brand positioning of China Star Group"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 3. The Solution */}
                <div className="mb-32 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">3. The Solution</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">
                            Vonzie Studio designed a luxury corporate platform that treats each restaurant brand as a curated collection within a larger portfolio. The site architecture mirrors the group's operational structure: unified at the top, distinct at the brand level.
                        </p>
                        <h3 className="font-heading font-bold text-xl text-primary mb-6">Key Features & Execution:</h3>
                        <div className="space-y-6">
                            {features.map((feature, i) => (
                                <div key={i} className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                                    <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                                            <Check size={12} />
                                        </div>
                                        {feature.title}
                                    </h4>
                                    <p className="text-sm">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. EXPECTED RESULTS (TIER_02 KPI TRACKER) */}
            <div className="bg-textdark py-24 px-6 md:px-12 rounded-[3rem] mx-4 md:mx-auto max-w-6xl relative overflow-hidden mb-24 kpi-container">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Activity size={200} className="text-background" />
                </div>

                <div className="max-w-4xl mx-auto relative z-10 fade-up">
                    <span className="font-data text-accent font-bold text-sm tracking-widest uppercase mb-4 block">Tier_02 Performance Telemetry</span>
                    <h2 className="font-heading font-bold text-4xl text-background mb-4">4. Expected Results & Optimization</h2>
                    <p className="text-background/70 text-lg mb-12">
                        With the platform freshly launched, our partnership transitions into an active growth phase. In our upcoming quarterly optimization round, we are actively tracking and forecasting growth across three primary vectors:
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 max-w-5xl mx-auto">
                    {/* KPI 1: Brand Authority */}
                    <div className="kpi-card bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                            <Activity className="text-accent" size={24} />
                        </div>
                        <h3 className="font-heading font-bold text-xl text-background mb-2">Brand Authority Index</h3>
                        <div className="mb-4">
                            <span className="font-heading text-4xl font-bold text-accent">+35-40%</span>
                        </div>
                        <p className="text-sm text-background/60">
                            Premium positioning and portfolio presentation projected to increase corporate inquiry conversion and franchise interest through elevated brand perception.
                        </p>
                    </div>

                    {/* KPI 2: Multi-Location Visibility */}
                    <div className="kpi-card bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                            <Search className="text-accent" size={24} />
                        </div>
                        <h3 className="font-heading font-bold text-xl text-background mb-2">Multi-Location Visibility</h3>
                        <div className="mb-4">
                            <span className="font-heading text-4xl font-bold text-accent">60+ Pages</span>
                        </div>
                        <p className="text-sm text-background/60">
                            Location-specific landing pages and structured data primed to capture local search traffic across all 60+ markets nationwide.
                        </p>
                    </div>

                    {/* KPI 3: Engagement */}
                    <div className="kpi-card bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                            <Users className="text-accent" size={24} />
                        </div>
                        <h3 className="font-heading font-bold text-xl text-background mb-2">Engagement & Session Depth</h3>
                        <div className="mb-4">
                            <span className="font-heading text-4xl font-bold text-accent">+45% Session</span>
                        </div>
                        <p className="text-sm text-background/60">
                            Luxury editorial design and multi-brand exploration paths projected to significantly increase average session duration and pages per visit.
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6">
                {/* 5. Summary Quote */}
                <div className="mb-32 fade-up">
                    <div className="bg-textdark text-background p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
                        <span className="absolute top-4 left-6 text-9xl text-background/10 font-heading leading-none">"</span>
                        <p className="font-drama italic text-2xl md:text-3xl lg:text-4xl text-center relative z-10 leading-tight">
                            China Star Group didn't need a website. They needed a brand instrument. Vonzie Studio built a luxury digital platform that transforms 25 years of operational excellence into a visual portfolio worthy of the group's ambition -- positioning four distinct dining concepts under one commanding identity.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Building a restaurant empire?</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-8">Let's architect your brand platform.</h2>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/contact" className="magnetic-button bg-primary text-background px-8 py-4 rounded-full font-sans font-bold hover:bg-primary/90 transition-colors w-full sm:w-auto text-center flex items-center justify-center gap-2">
                            <span className="relative z-10 flex items-center gap-2">Start a Project <ArrowRight size={18} /></span>
                        </Link>
                        <Link to="/builder" className="magnetic-button border border-primary/20 bg-transparent text-primary px-8 py-4 rounded-full font-sans font-bold hover:bg-primary/5 transition-colors w-full sm:w-auto text-center">
                            <span className="relative z-10">Use Project Builder</span>
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ProjectChinaStarGroup;

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, ExternalLink, Activity, Users, Search } from 'lucide-react';
import SEO from '../components/SEO';

gsap.registerPlugin(ScrollTrigger);

const ProjectPlaza = () => {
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
            title: "Distinct User Journeys",
            desc: "Structured site architecture to instantly segment visitors. The UI visually and functionally separates the Restaurant and the Cafeteria. Restaurant visitors go to 'Reserve a Table', while Cafeteria visitors go to online ordering."
        },
        {
            title: "Fully Dynamic Menu Management",
            desc: "A custom Content Management System (CMS) allows the team to easily edit, hide, or update menu items in real-time. This keeps both the digital menu and downloadable PDFs perfectly synced."
        },
        {
            title: "Dynamic Event Forms",
            desc: "To streamline group bookings, we implemented intelligent dynamic forms. Building a kids' party package or requesting a family buffet quote adapts to user inputs before it even reaches the inbox."
        },
        {
            title: "Atmospheric & Family-Centric UI",
            desc: "The design uses warm, inviting visuals highlighting the venue’s greatest assets: fresh food, friendly service, and endless fun for children."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: Plaza de Vogel | Vonzie Studio Projects"
                description="Explore how Vonzie Studio built the custom digital platform for Plaza de Vogel, separating a family restaurant and fast-paced cafeteria into one hybrid experience."
                url="https://vonzie.studio/projects/plaza-de-vogel"
                image="https://vonzie.studio/assets/plaza%20de%20vogel.avif"
                keywords="Plaza de Vogel Hengstdijk, family restaurant website, cafeteria online ordering, Netherlands hospitality design"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "Plaza de Vogel Case Study",
                    "description": "Explore how Vonzie Studio built the custom digital platform for Plaza de Vogel, separating a family restaurant and fast-paced cafeteria into one hybrid experience.",
                    "url": "https://vonzie.studio/projects/plaza-de-vogel",
                    "image": "https://vonzie.studio/assets/plaza%20de%20vogel.avif",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "Web Design Case Study",
                    "keywords": "Plaza de Vogel Hengstdijk, family restaurant website, cafeteria online ordering, Netherlands hospitality design"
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
                    Plaza de Vogel
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">Plaza de Vogel</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Tier_02</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://plazadevogel.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">Hengstdijk, NL</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary text-sm leading-tight">Family Restaurant & Cafeteria</p>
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
                        src="/assets/plaza de vogel.avif"
                        alt="High traffic family restaurant and cafeteria web architecture built for Plaza de Vogel Hengstdijk"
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
                            Plaza de Vogel is a beloved family destination located in Hengstdijk, near Hulst. Known for its warm, no-nonsense Zeeuws-Vlaanderen hospitality, the venue serves a dual purpose: it is both an expansive family restaurant offering fresh, accessible dining, and the fastest, most popular cafeteria (snackbar) in the region.
                        </p>
                        <p className="mb-6">
                            Beyond food, it’s a haven for families, offering an indoor swimming pool, playgrounds, a spray park, and a petting zoo.
                        </p>
                        <p>
                            As they approached their busy season, Vonzie Studio was commissioned to entirely rebuild their digital presence. The goal was to create a modern, high-performing website that perfectly balances the diverse offerings of the venue while significantly streamlining backend operations for the management team.
                        </p>
                    </div>
                </div>

                {/* 2. Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">Plaza de Vogel operates on high volume and caters to very different customer needs simultaneously. They required a digital identity that could solve the following operational hurdles:</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Dual-Identity Management:</strong> Clearly separating the "Family Restaurant" (which requires table reservations and a relaxed dining atmosphere) from the "Cafeteria" (focused on speed, takeout, and online ordering) without confusing the user.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Menu Agility:</strong> The management team needed to be able to update seasonal dishes, pricing, and cafeteria specials on the fly without writing code or waiting on a developer.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Complex Group Bookings:</strong> The venue hosts numerous kids' parties (kinderfeestjes), weddings, and large group events. The previous process of handling these inquiries manually was time-consuming and prone to friction.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Mid-page Image Break */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up">
                    <img
                        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2574&auto=format&fit=crop"
                        alt="Dynamic event booking form and family restaurant reservation system interface"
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
                            Vonzie Studio developed a fully custom-built platform using Webflow, designed to handle high traffic and deliver a flawless user experience for both guests and the internal team.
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
                        Because this project is freshly launched, our partnership transitions into an active growth phase. In our upcoming quarterly optimization round, we are actively tracking and forecasting growth across three primary APIs:
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 max-w-5xl mx-auto">
                    {/* KPI 1: Bookings / Conversions */}
                    <div className="kpi-card bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                            <Activity className="text-accent" size={24} />
                        </div>
                        <h3 className="font-heading font-bold text-xl text-background mb-2">Bookings (Guests Generated)</h3>
                        <div className="mb-4">
                            <span className="font-heading text-4xl font-bold text-accent">+25-30%</span>
                        </div>
                        <p className="text-sm text-background/60">
                            By minimizing booking friction and integrating direct table reservations alongside quick cafeteria ordering, we project a 25-30% increase in digital conversions.
                        </p>
                    </div>

                    {/* KPI 2: Website Visitors / Retention */}
                    <div className="kpi-card bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                            <Users className="text-accent" size={24} />
                        </div>
                        <h3 className="font-heading font-bold text-xl text-background mb-2">Website Visitor Retention</h3>
                        <div className="mb-4">
                            <span className="font-heading text-4xl font-bold text-accent">+40% Session</span>
                        </div>
                        <p className="text-sm text-background/60">
                            With the improved mobile-first design, faster loading speeds, and clear navigation, we anticipate a significant drop in bounce rates as visitors explore the menus and events.
                        </p>
                    </div>

                    {/* KPI 3: Local SEO */}
                    <div className="kpi-card bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                            <Search className="text-accent" size={24} />
                        </div>
                        <h3 className="font-heading font-bold text-xl text-background mb-2">Local SEO Dominance</h3>
                        <div className="mb-4">
                            <span className="font-heading text-4xl font-bold text-accent">Target: #1</span>
                        </div>
                        <p className="text-sm text-background/60">
                            Built with best-in-class technical SEO, the site is primed to capture regional search traffic for "Familierestaurant Hulst" and "Kinderfeestje Zeeuws-Vlaanderen".
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6">
                {/* 5. Summary Quote */}
                <div className="mb-32 fade-up">
                    <div className="bg-primary/5 border border-primary/10 text-primary p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
                        <span className="absolute top-4 left-6 text-9xl text-primary/5 font-heading leading-none">"</span>
                        <p className="font-drama italic text-2xl md:text-3xl lg:text-4xl text-center relative z-10 leading-tight">
                            Plaza de Vogel is all about bringing people together effortlessly. With this fully custom build, Vonzie Studio ensured that the digital experience matches the physical one: fast, friendly, and built for everyone. By automating the heavy lifting... the team can focus on what they do best.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Looking for a custom digital solution?</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-8">Discover more at vonzie.studio</h2>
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

export default ProjectPlaza;

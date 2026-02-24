import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { CheckCircle2, ShieldCheck, Sparkles, Activity, Settings2, Code2 } from 'lucide-react';
import SEO from '../components/SEO';

const features = [
    {
        icon: <Activity className="w-8 h-8 text-accent" />,
        name: "Vonzie ReMesa (Reservations)",
        category: "Ecosystem Tool",
        tiers: ["Essential", "Performance", "Enterprise"],
        rationale: "We eliminated costly third-party booking widgets that gouge per-cover fees. ReMesa is natively integrated, reducing drop-offs with a seamless UX and keeping data internal."
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-accent" />,
        name: "Vonzie Nexus (Privacy & GDPR)",
        category: "Ecosystem Tool",
        tiers: ["Essential", "Performance", "Enterprise"],
        rationale: "Hospitality data privacy is complex. Nexus automates cookie consent and policy generation based on EU standards, protecting your restaurant from liability automatically."
    },
    {
        icon: <Settings2 className="w-8 h-8 text-accent" />,
        name: "Vonzie Manager (Dashboard)",
        category: "Ecosystem Tool",
        tiers: ["Performance", "Enterprise"],
        rationale: "Centralizes asynchronous client communication. Instead of losing tasks in email threads, submit menu changes or image updates directly to our build queue."
    },
    {
        icon: <Code2 className="w-8 h-8 text-accent" />,
        name: "Headless Content Management",
        category: "Architecture",
        tiers: ["Performance", "Enterprise"],
        rationale: "Separating the frontend presentation from the backend database allows extreme speed and multi-platform deployment (e.g. updating a menu once and it deploys to the web, an app, and digital signage instantly)."
    },
    {
        icon: <Sparkles className="w-8 h-8 text-accent" />,
        name: "Server-side Image Compression",
        category: "Performance",
        tiers: ["Essential", "Performance", "Enterprise"],
        rationale: "Cinematic photography should not ruin page speed. Our compression pipeline serves next-gen WebP formats at exact viewports, ensuring sub-second loads on mobile."
    },
    {
        icon: <CheckCircle2 className="w-8 h-8 text-accent" />,
        name: "Local SEO Telemetry",
        category: "Optimization",
        tiers: ["Performance", "Enterprise"],
        rationale: "Restaurants rely on local 'near me' searches. We structure Schema.org microdata (menus, hours, reviews) to communicate directly with Google's Knowledge Graph."
    }
];

const FeaturesIndex = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".fade-up", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.1
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Platform Features & Architecture | Vonzie Studio"
                description="Explore the technical capabilities, proprietary ecosystem tools, and architectural features included in our restaurant web builds."
            />
            <div className="max-w-6xl mx-auto">
                <div className="mb-20 text-center md:text-left">
                    <span className="fade-up inline-block text-sm text-accent font-data tracking-widest uppercase mb-4">
                        SYSTEM ARCHITECTURE
                    </span>
                    <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-6">
                        Platform Features
                    </h1>
                    <p className="fade-up text-xl text-textdark/70 max-w-2xl">
                        A transparent breakdown of the functional modules, proprietary tools, and structural decisions powering our hospitality instruments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="fade-up bg-white/50 border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                            <div className="mb-6 bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>

                            <div className="flex gap-2 mb-4 flex-wrap">
                                <span className="font-data text-[10px] uppercase tracking-widest bg-primary/5 text-primary px-2 py-1 rounded">
                                    {feature.category}
                                </span>
                            </div>

                            <h3 className="font-heading font-bold text-2xl text-primary mb-4">{feature.name}</h3>
                            <p className="text-sm text-textdark/70 leading-relaxed mb-6 flex-grow">
                                <span className="font-bold text-primary block mb-1">Rationale:</span>
                                {feature.rationale}
                            </p>

                            <div className="mt-auto border-t border-primary/10 pt-4">
                                <p className="font-data text-[10px] text-textdark/50 tracking-widest uppercase mb-2">Available in Tiers</p>
                                <div className="flex gap-2 flex-wrap">
                                    {feature.tiers.map((tier, i) => (
                                        <span key={i} className={`text-xs px-2 py-1 rounded-full font-medium ${tier === 'Enterprise' ? 'bg-textdark text-background' : tier === 'Performance' ? 'bg-primary text-background' : 'bg-primary/10 text-primary'}`}>
                                            {tier}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="fade-up mt-24 bg-primary text-background rounded-[3rem] p-12 md:p-16 text-center shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.2),transparent_70%)] pointer-events-none mix-blend-screen" />
                    <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6 relative z-10">Access the full telemetry.</h2>
                    <p className="relative z-10 text-background/80 mb-8 max-w-xl mx-auto">
                        Ready to deploy these features for your venue? Start the project builder to configure your custom architectural stack.
                    </p>
                    <Link to="/builder" className="relative z-10 inline-block magnetic-button bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-accent/90">
                        <span className="relative z-10">Initialize Build</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FeaturesIndex;

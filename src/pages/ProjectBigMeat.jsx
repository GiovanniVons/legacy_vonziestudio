import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const ProjectBigMeat = () => {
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
        {
            title: "The 'Vonzie Framework' Build",
            desc: "Built on Vonzie’s proprietary infrastructure, the site is optimized for speed and privacy, avoiding the 'clutter' of traditional CMS platforms like WordPress."
        },
        {
            title: "Interactive Digital Menu",
            desc: "A clean, visually-driven menu that allows guests to quickly browse Australian meat cuts, sides, and butchery offerings."
        },
        {
            title: "Integrated Booking Workflows",
            desc: "Implementation of a direct reservation link that allows the small-concept venue to manage its seating capacity effectively without losing revenue to third-party commissions."
        },
        {
            title: "Direct WhatsApp Integration",
            desc: "Recognizing the local Bali market’s reliance on instant messaging, the site features a seamless WhatsApp bridge for quick inquiries and butchery orders."
        },
        {
            title: "SEO for Pererenan/Canggu",
            desc: "Targeted local search optimization to ensure the site ranks for tourists and expats searching for 'best steak in Pererenan' or 'premium butcher Bali'."
        }
    ];

    const results = [
        {
            title: "Strong Brand Recognition",
            desc: "The '0% Vegan' messaging was successfully translated into a bold visual UI that resonates with the target audience."
        },
        {
            title: "Operational Simplicity",
            desc: "The 'set it and forget it' nature of Vonzie’s managed service allows the owners to focus on meat quality while the studio handles all digital updates and maintenance."
        },
        {
            title: "Increased Direct Bookings",
            desc: "By placing the reservation tool front-and-center, the venue has seen a steady flow of pre-booked tables, maximizing the small footprint of the restaurant."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: The Big Meat | Vonzie Studio Projects"
                description="Explore how Vonzie Studio built the digital storefront for The Big Meat Bali, a premium butchery and steakhouse in Pererenan."
                url="https://vonzie.studio/projects/the-big-meat-bali"
                image="https://vonzie.studio/assets/projects/bigmeat.jpg"
                keywords="The Big Meat Bali, Pererenan steakhouse, Bali butchery website, hospitality web design"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "The Big Meat Case Study",
                    "description": "Explore how Vonzie Studio built the digital storefront for The Big Meat Bali, a premium butchery and steakhouse in Pererenan.",
                    "url": "https://vonzie.studio/projects/the-big-meat-bali",
                    "image": "https://vonzie.studio/assets/projects/bigmeat.jpg",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "Web Design Case Study",
                    "keywords": "The Big Meat Bali, Pererenan steakhouse, Bali butchery website, hospitality web design"
                })}
            />
            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <Link to="/projects" className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Projects
                </Link>
                <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    The Big Meat
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">The Big Meat Bali</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Tier_01</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://thebigmeat.vonzie-host.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">Pererenan, Bali</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary text-sm leading-tight">Premium Butchery & Steakhouse</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Agency</p>
                        <p className="font-bold text-primary">Vonzie Studio</p>
                    </div>
                </div>
            </div>

            {/* Hero Image */}
            <div className="w-full max-w-6xl mx-auto mb-24 px-4 md:px-6 fade-up">
                <div className="w-full aspect-video rounded-[3rem] overflow-hidden">
                    <img
                        src="/assets/projects/bigmeat.jpg"
                        alt="Bold, conversion-focused landing page design for The Big Meat Bali steakhouse and butchery"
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
                            The Big Meat is a specialized butchery and steakhouse located in the thriving culinary hub of Pererenan. Defined by its unapologetic focus on high-quality proteins, the brand identifies as a "0% Vegan" establishment.
                        </p>
                        <p className="mb-6">
                            It serves as both a retail butchery, providing premium Australian cuts, and a small-concept restaurant where guests can enjoy expertly grilled steaks in an intimate, focused setting.
                        </p>
                        <p>
                            Vonzie Studio was tasked with building a digital storefront that reflects this "no-nonsense" meat-centric philosophy while offering the modern functionality required for a high-traffic Bali eatery.
                        </p>
                    </div>
                </div>

                {/* 2. Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">The Big Meat needed a digital identity that could:</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Establish Brand Boldness:</strong> Communicate a strong, niche identity (the "0% Vegan" concept) that appeals directly to meat enthusiasts.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Hybrid Functionality:</strong> Act as both a digital menu for the restaurant and a showcase for the butchery’s premium product line.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Streamline Operations:</strong> Manage the flow of a "small restaurant concept" where space is limited and efficient booking is critical.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">High Performance:</strong> Ensure the site loads instantly for users on mobile devices who are often browsing while on the road in Bali.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Mid-page Image Break - Steakhouse vibe */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up">
                    <img
                        src="https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=2670&auto=format&fit=crop"
                        alt="Interactive digital menu and butchery interface designed for mobile users booking tables at The Big Meat"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 3. The Solution */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">3. The Solution</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">
                            Vonzie Studio applied its "Built by an Ex-Chef" philosophy to create a streamlined, high-conversion website that cuts through the noise of generic restaurant templates.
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

                {/* 4. Results */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">4. Results</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">The partnership with Vonzie Studio provided The Big Meat with a professional edge in a competitive market:</p>
                        <ul className="space-y-6">
                            {results.map((result, i) => (
                                <li key={i} className="flex gap-4">
                                    <span className="font-heading font-bold text-3xl text-accent/50 leading-none mt-1">0{i + 1}</span>
                                    <div>
                                        <strong className="text-primary font-bold block mb-1">{result.title}</strong>
                                        <span>{result.desc}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* 5. Summary Quote */}
                <div className="mb-32 fade-up">
                    <div className="bg-textdark text-background p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
                        <span className="absolute top-4 left-6 text-9xl text-background/10 font-heading leading-none">"</span>
                        <p className="font-drama italic text-2xl md:text-3xl lg:text-4xl text-center relative z-10 leading-tight">
                            The Big Meat is about quality, simplicity, and zero compromise. Vonzie Studio mirrored this by stripping away the digital fluff and building a high-speed, high-impact platform that does exactly what a restaurant site should: get people to the table.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Does your restaurant need a digital upgrade?</span>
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

export default ProjectBigMeat;

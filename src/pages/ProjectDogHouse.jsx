import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const ProjectDogHouse = () => {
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
            title: "Identity-Forward Design",
            desc: "A clean, modern aesthetic that mirrors the cafe's \"mindful\" approach. The UI uses warm, approachable tones to bridge the gap between high-end culinary standards and the warmth of a community pet rescue."
        },
        {
            title: "Integrated Reservation System",
            desc: "Implementation of a direct \"Reserve a Table\" functionality to capture bookings without third-party friction."
        },
        {
            title: "Dynamic Menu Display",
            desc: "A mobile-optimized digital menu that allows tourists and locals to browse offerings (brunch, coffee, etc.) quickly while on the move."
        },
        {
            title: "Social Impact Storytelling",
            desc: "Dedicated sections for \"Happenings\" and \"About\" that highlight their investment in Bali's street dogs, turning casual diners into mission-driven supporters."
        },
        {
            title: "SEO & Speed Optimization",
            desc: "As a custom build by Vonzie Studio, the site is optimized for fast loading on Bali's mobile networks and localized SEO to capture \"Cafe in Canggu\" search traffic."
        }
    ];

    const results = [
        {
            title: "Establish Authority",
            desc: "Solidified their reputation as the go-to spot for \"clean eaters\" in Bali."
        },
        {
            title: "Drive Foot Traffic",
            desc: "Increased table bookings through a frictionless digital reservation flow."
        },
        {
            title: "Community Growth",
            desc: "Successfully linked the dining experience to their social cause, fostering a loyal following of \"mindful\" consumers and dog lovers."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: The Dog House Bali | Vonzie Studio Projects"
                description="Discover how Vonzie Studio designed and developed a high-conversion digital platform for The Dog House Bali, a conscious cafe in Canggu."
                url="https://vonzie.studio/projects/the-dog-house-bali"
                image="https://vonzie.studio/assets/projects/doghousebali.png"
                keywords="The Dog House Bali, Canggu cafe website, conscious eating Bali, restaurant web design"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "The Dog House Bali Case Study",
                    "description": "Discover how Vonzie Studio designed and developed a high-conversion digital platform for The Dog House Bali, a conscious cafe in Canggu.",
                    "url": "https://vonzie.studio/projects/the-dog-house-bali",
                    "image": "https://vonzie.studio/assets/projects/doghousebali.png",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "Web Design Case Study",
                    "keywords": "The Dog House Bali, Canggu cafe website, conscious eating Bali, restaurant web design"
                })}
            />
            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <Link to="/projects" className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Projects
                </Link>
                <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    The Dog House Bali
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">The Dog House Bali</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Tier_01</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://thedoghousebali.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">Canggu, Bali</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary">Food & Bev / Social Impact</p>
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
                        src="/assets/projects/doghousebali.png"
                        alt="Hero section web design for The Dog House Cafe, featuring cinematic typography and conscious messaging"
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
                            The Dog House Bali is a "Conscious Cafe" located in the heart of Canggu. Built on the philosophy of "Conscious Cooking for Mindful Eaters," the establishment prioritizes high-quality, ethically sourced ingredients, specifically excluding seed oils and using only free-range produce.
                        </p>
                        <p className="mb-6">
                            Beyond the plate, the cafe serves as a community hub with a mission: a portion of their revenue is dedicated to rescuing and supporting Bali's local dog population.
                        </p>
                        <p>
                            Vonzie Studio was tasked with creating a digital home for the brand that reflects its dual identity as a premium health-conscious eatery and a philanthropic organization.
                        </p>
                    </div>
                </div>

                {/* 2. Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">The client needed a digital presence that could achieve three distinct goals:</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Brand Positioning:</strong> Differentiate the cafe in the competitive Canggu market by highlighting its "no seed oil" and "free-range" USP.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Operational Efficiency:</strong> Provide an easy way for guests to view the menu and book tables in real-time.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Mission Transparency:</strong> Clearly communicate their commitment to dog rescue to build trust and community loyalty.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Mid-page Image Break */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up">
                    <img
                        src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop"
                        alt="Minimalist coastal web design aesthetics used for The Dog House Cafe digital platform in Bali"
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
                            Vonzie Studio developed a custom-built website (thedoghousebali.com) designed for high conversion and seamless user experience.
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

                {/* Secondary Image */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up bg-background">
                    <img
                        src="/assets/projects/doghousebali-noseedoils.jpg"
                        alt="High conversion landing page design highlighting the 100% Healthy 0% Seed Oils mission statement"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 4. Results */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">4. Results</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">The partnership resulted in a professional, scalable platform that has helped The Dog House Bali:</p>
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
                            Vonzie Studio took the 'Conscious Cooking' ethos and translated it into a 'Conscious Digital Experience.' By focusing on the unique health benefits and the social mission, the website doesn't just sell food; it sells a movement.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Ready to upgrade?</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-8">Build your own digital presence.</h2>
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

export default ProjectDogHouse;

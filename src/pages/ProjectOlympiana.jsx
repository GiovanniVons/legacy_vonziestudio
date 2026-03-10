import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const ProjectOlympiana = () => {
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
            title: "Cinematic Storytelling Design",
            desc: "Full-bleed hero imagery of the Greek farmstead paired with layered serif typography creates an editorial, magazine-quality feel. The visual language evokes the warmth of the Mediterranean landscape and the heritage of the brand."
        },
        {
            title: "Origin Narrative Architecture",
            desc: "The site is structured to walk visitors through the 'Born in Boston, Made in Greece' journey, building an emotional connection to the land, the animals, and the family before ever presenting a product."
        },
        {
            title: "Farm Transparency Section",
            desc: "A dedicated farmstead page showcases the solar-powered, fully off-grid operation with real sustainability credentials. Visitors can see the farm, the sheep, and the process that makes Olympiana different."
        },
        {
            title: "Product-Forward Layout",
            desc: "Clean product presentation emphasizing the unique value propositions: 100% sheep milk, grass-fed, no fillers, 85% butterfat. Each product tells its own story of provenance and craft."
        },
        {
            title: "Vonzie Hosting & Performance",
            desc: "Globally-optimized hosting ensures the image-heavy storytelling site loads quickly for US-based consumers, maintaining the cinematic experience without sacrificing speed."
        }
    ];

    const results = [
        {
            title: "Authentic Brand Presence",
            desc: "A digital experience that matches the artisanal quality of the product itself, giving Olympiana a platform worthy of their heritage and craft."
        },
        {
            title: "Story-Driven Conversion",
            desc: "Visitors experience the farm, the heritage, and the values before ever seeing a product, building trust and desire through narrative rather than hard selling."
        },
        {
            title: "Sustainability Credibility",
            desc: "Transparent presentation of the off-grid solar farm operation gives real substance to their environmental claims, resonating with conscious consumers."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: Olympiana Creamery | Vonzie Studio Projects"
                description="How Vonzie Studio crafted a cinematic storytelling website for Olympiana Creamery, the only farmstead Greek cheese brand in the United States."
                url="https://vonzie.studio/projects/olympiana-creamery"
                image="https://vonzie.studio/assets/projects/olympiana.jpg"
                keywords="Olympiana Creamery, Greek cheese website, farmstead dairy branding, artisan food web design, storytelling website"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "Olympiana Creamery Case Study",
                    "description": "How Vonzie Studio crafted a cinematic storytelling website for Olympiana Creamery, the only farmstead Greek cheese brand in the United States.",
                    "url": "https://vonzie.studio/projects/olympiana-creamery",
                    "image": "https://vonzie.studio/assets/projects/olympiana.jpg",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "Web Design Case Study",
                    "keywords": "Olympiana Creamery, Greek cheese website, farmstead dairy branding, artisan food web design, storytelling website"
                })}
            />
            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <Link to="/projects" className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Projects
                </Link>
                <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    Olympiana Creamery
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">Olympiana Creamery</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Tier_02</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://olympiana-creamery.vonzie-host.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">Boston / Greece</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary text-sm leading-tight">Food & Bev / Artisan Dairy</p>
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
                        src="/assets/projects/olympiana.jpg"
                        alt="Grass-fed sheep grazing on Olympiana Creamery's farmstead in the Greek countryside"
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
                            Olympiana Creamery is the only farmstead Greek cheese brand in the United States. Founded in 2009 by Paul Hatziiliades, a Boston native with deep roots in Greek food culture, the company began by distributing family olive oil to James Beard award-winning restaurants across New England.
                        </p>
                        <p className="mb-6">
                            That passion evolved into something bigger. In 2011, Paul established a fully off-grid, solar-powered sheep farm in the mountainous Arcadia region of Greece. Today, Olympiana produces grass-fed sheep feta, sheep butter, and sheep ghee using time-honored Greek methods and only fresh milk from their own flock and neighboring family farms.
                        </p>
                        <p>
                            Vonzie Studio was brought on to build a digital home that could do justice to this story: a website that captures the heritage, the land, and the craft behind every product.
                        </p>
                    </div>
                </div>

                {/* 2. Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">Olympiana needed a website that could bridge two continents, educate a market, and honor a tradition:</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Heritage Translation:</strong> Conveying the authenticity of a centuries-old Greek cheesemaking tradition through a modern digital experience, without reducing it to marketing cliches.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Dual Identity:</strong> The brand lives between two worlds. Born in Boston, made in Greece. The site needed to honor both origins and make the transatlantic story feel seamless, not fragmented.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Product Education:</strong> Most American consumers default to cow or goat dairy. Olympiana needed to educate visitors on why sheep milk is different, why grass-fed matters, and what farmstead production actually means.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* 3. The Solution */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">3. The Solution</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">
                            Vonzie Studio designed a cinematic, narrative-driven website that lets the story sell the product. Every section is sequenced to deepen the visitor's connection to the brand before presenting anything for sale.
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
                        <p className="mb-8">The new digital presence gave Olympiana Creamery a platform that matches the quality of their craft:</p>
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
                            Olympiana Creamery doesn't just sell cheese. They sell a connection to the land, the animals, and a centuries-old tradition. Vonzie Studio built a digital home that lets visitors feel the Greek sun, hear the sheep, and understand why this milk is different -- before they ever taste it.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Have a story worth telling?</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-8">Let's build something authentic.</h2>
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

export default ProjectOlympiana;

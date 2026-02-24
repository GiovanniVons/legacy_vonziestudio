import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SEO from '../components/SEO';

const About = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".about-reveal", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                delay: 0.2
            });

            gsap.from(".value-card", {
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".values-grid",
                    start: "top 80%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <SEO
                title="About Vonzie Studio | Web Design for Hospitality"
                description="We are a digital studio focused entirely on restaurants and hospitality brands. We understand the chaotic beauty of the kitchen, and build websites that mirror that experience."
            />
            {/* Hero / Mission */}
            <div className="max-w-4xl mb-32">
                <h1 className="about-reveal font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    The Mission
                </h1>
                <p className="about-reveal font-drama italic text-3xl md:text-5xl text-primary/80 leading-tight mb-12">
                    "Restaurant websites built with and for the AI era. Cheaper, faster AND better."
                </p>
                <p className="about-reveal font-sans text-lg text-textdark/70 max-w-2xl leading-relaxed">
                    We don't do generic templates. Custom-built restaurant websites for the now and beyond. You run your restaurant, we run your website.
                </p>
            </div>

            {/* The Founder */}
            <div className="about-reveal mb-32 flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-5/12 aspect-[4/5] bg-primary/5 rounded-[2rem] overflow-hidden relative">
                    <img
                        src="https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1000"
                        alt="Founder portrait analog"
                        className="object-cover w-full h-full grayscale mix-blend-multiply opacity-80"
                    />
                    <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                </div>
                <div className="w-full md:w-7/12">
                    <span className="font-data text-accent font-bold text-sm tracking-widest mb-4 block">THE FOUNDER</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-6">Giovanni Vons</h2>
                    <p className="font-sans text-lg text-textdark/70 mb-6">
                        Designer, Developer, and ex-chef.
                    </p>
                    <p className="font-sans text-lg text-textdark/70">
                        Giovanni bridges the gap between digital design and 10+ years of firsthand restaurant experience. He understands the pressures of the kitchen, the chaos of the floor, and the absolute necessity of a booking system that actually performs without crashing on Friday night.
                    </p>
                </div>
            </div>

            {/* Value Proposition Grid */}
            <div className="values-grid mb-32">
                <h2 className="font-heading font-bold text-4xl text-primary mb-12">Core Value Parameters</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">Industry Focus</h3>
                        <p className="font-sans text-textdark/70">Exclusively built for hospitality. No generic e-commerce templates forced into fitting a restaurant menu.</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">Integrated Apps</h3>
                        <p className="font-sans text-textdark/70">Proprietary tools like Vonzie ReMesa (reservations) and Vonzie Nexus (privacy/GDPR) are included natively.</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">Efficiency</h3>
                        <p className="font-sans text-textdark/70">Fast delivery—as quick as 24 hours for small spots. We optimize the build process so you can get back to service.</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">AI-Ready</h3>
                        <p className="font-sans text-textdark/70">Sites are structurally optimized for search engines, voice search, and LLM platforms like ChatGPT data scraping.</p>
                    </div>
                </div>
            </div>

            {/* Core Values List */}
            <div className="bg-primary text-background rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.2),transparent_70%)] pointer-events-none mix-blend-screen" />

                <h2 className="font-heading font-bold text-4xl mb-12 relative z-10">Brand Values</h2>

                <div className="space-y-8 relative z-10">
                    <div className="border-t border-white/20 pt-8">
                        <h3 className="font-data text-accent font-bold tracking-widest text-sm mb-2">01. FOR THE NOW & BEYOND</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">Using the absolute best modern tooling for immediate performance results.</p>
                    </div>
                    <div className="border-t border-white/20 pt-8">
                        <h3 className="font-data text-accent font-bold tracking-widest text-sm mb-2">02. BEAUTY + PERFORMANCE</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">High-end design that tastes as good as it looks. Speed without sacrificing aesthetics.</p>
                    </div>
                    <div className="border-t border-white/20 pt-8">
                        <h3 className="font-data text-accent font-bold tracking-widest text-sm mb-2">03. PARTNERSHIP APPROACH</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">Long-term commitment. We are not a "build and disappear" agency.</p>
                    </div>
                    <div className="border-t border-white/20 pt-8 pb-8">
                        <h3 className="font-data text-accent font-bold tracking-widest text-sm mb-2">04. BEST VALUE</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">Guaranteed return on investment through continued add-ons and memberships.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;

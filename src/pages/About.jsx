import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Helmet } from 'react-helmet-async';
import { Target, Zap, TrendingUp } from 'lucide-react';
import SEO from '../components/SEO';
import FAQSchema from '../components/FAQSchema';

const aboutFaqs = [
    {
        question: "Who founded Vonzie Studio?",
        answer: "Vonzie Studio was founded by Giovanni Vons, a designer, developer, and ex-chef with 10+ years of firsthand restaurant experience."
    },
    {
        question: "Why choose Vonzie Studio over a generic template?",
        answer: "We understand the specific operational needs of a restaurant, like booking systems and local SEO, and build bespoke architectures that perform much better than generic e-commerce templates."
    }
];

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
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-32 pt-8">
                {/* Left: Mission + Quote */}
                <div className="md:col-span-7">
                    <h1 className="about-reveal font-heading font-bold text-fluid-hero text-primary tracking-tight leading-[1.1] mb-8">
                        The mission
                    </h1>
                    <p className="about-reveal font-drama italic text-3xl md:text-5xl text-primary/80 leading-tight mb-12">
                        "Restaurant websites built with and for the AI era. Cheaper, faster AND better."
                    </p>
                    <p className="about-reveal font-sans text-lg text-textdark/70 max-w-2xl leading-relaxed">
                        We have taken our custom website build procedure which we developed over the last 7 years and created a system to build websites with 250% more speed, more precision and better results.
                    </p>
                </div>

                {/* Right: 3 Pillars stacked */}
                <div className="md:col-span-4 md:col-start-9 flex flex-col gap-8 about-reveal md:pt-4">
                    <div className="border-l-2 border-accent/30 pl-6">
                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-3 text-accent">
                            <Target className="w-5 h-5" />
                        </div>
                        <h4 className="font-heading font-bold text-xl text-primary mb-1">Cheaper</h4>
                        <p className="font-sans text-sm text-textdark/60">Obvious value without the agency bloat.</p>
                    </div>
                    <div className="border-l-2 border-accent/30 pl-6">
                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-3 text-accent">
                            <Zap className="w-5 h-5" />
                        </div>
                        <h4 className="font-heading font-bold text-xl text-primary mb-1">Faster</h4>
                        <p className="font-sans text-sm text-textdark/60">Higher ROI through immediate deployment.</p>
                    </div>
                    <div className="border-l-2 border-accent/30 pl-6">
                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center mb-3 text-accent">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <h4 className="font-heading font-bold text-xl text-primary mb-1">Better</h4>
                        <p className="font-sans text-sm text-textdark/60">A fine-tuned instrument for more guests.</p>
                    </div>
                </div>
            </div>

            {/* The Founder */}
            <Helmet>
                <script src="https://fast.wistia.com/player.js" async />
                <script src="https://fast.wistia.com/embed/gpsusksbu0.js" async type="module" />
                <style>{`wistia-player[media-id='gpsusksbu0']:not(:defined) { background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/gpsusksbu0/swatch'); display: block; filter: blur(5px); padding-top:56.25%; }`}</style>
            </Helmet>

            <div className="about-reveal mb-32 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-center">
                <div className="md:col-span-5 md:-ml-12 bg-primary/5 rounded-[2rem] overflow-hidden relative drop-shadow-2xl">
                    <wistia-player media-id="gpsusksbu0" aspect="1.7777777777777777"></wistia-player>
                </div>
                <div className="md:col-span-6 md:col-start-7">
                    <span className="font-data text-accent font-bold text-sm tracking-widest mb-4 block">THE FOUNDER</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-6">Giovanni Vons</h2>
                    <p className="font-sans text-lg text-textdark/70 mb-6">
                        Vonzie Studio bridges the gap between Giovanni's 7 years experience in the webdesign industry, digital design and 10+ years of firsthand restaurant experience. He understands the pressures of the kitchen, the chaos of the floor, and the absolute necessity of a booking system that actually performs without crashing on Friday night.
                    </p>
                    <p className="font-sans text-lg text-textdark/70">
                        Now combining these skillsets to build websites exclusively for the restaurant industry in the era of AI, with AI.
                    </p>
                </div>
            </div>

            {/* Credentials */}
            <div className="about-reveal mb-32 flex items-center gap-4 border border-primary/10 rounded-[2rem] px-8 py-6 bg-primary/[0.02]">
                <Link to="/webflow" className="flex items-center gap-4 group">
                    <img src="/assets/certified_partner_badge_blue.svg" alt="Webflow Certified Expert" className="h-10 w-auto opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div>
                        <p className="font-heading font-bold text-primary text-sm group-hover:text-accent transition-colors">Webflow Certified Expert Developer</p>
                        <p className="font-data text-xs text-textdark/40 tracking-widest uppercase">Official Certification</p>
                    </div>
                </Link>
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
                        <p className="font-sans text-textdark/70">Vonzie ReMesa reservation management is included in every tier and scales with your needs: Essential for single locations, Growth for performance venues, and Multi-Location for chains. Vonzie Nexus (GDPR & privacy) is included natively across all tiers.</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">Efficiency</h3>
                        <p className="font-sans text-textdark/70">Fast delivery, as quick as 1 week for small spots. We optimize the build process so you can get back to service.</p>
                    </div>
                    <div className="value-card bg-background border border-primary/20 rounded-[2rem] p-8 shadow-sm">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-4">AI-Ready</h3>
                        <p className="font-sans text-textdark/70">Sites are structurally optimized for search engines, voice search, and LLM platforms like ChatGPT data scraping.</p>
                    </div>
                </div>
                <p className="font-sans text-xs text-textdark/40 mt-6 italic">* Performance websites only.</p>
            </div>

            {/* Core Values List */}
            <div className="bg-primary text-background rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.2),transparent_70%)] pointer-events-none mix-blend-screen" />

                <h2 className="font-heading font-bold text-4xl mb-12 relative z-10">Brand Values</h2>

                <div className="space-y-8 relative z-10">
                    <div className="border-t border-white/20 pt-8">
                        <h3 className="font-data text-background/70 font-bold tracking-widest text-sm mb-2">01. FOR THE NOW & BEYOND</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">Using the absolute best modern tooling for immediate performance results.</p>
                    </div>
                    <div className="border-t border-white/20 pt-8">
                        <h3 className="font-data text-background/70 font-bold tracking-widest text-sm mb-2">02. BEAUTY + PERFORMANCE</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">High-end design that tastes as good as it looks. Speed without sacrificing aesthetics.</p>
                    </div>
                    <div className="border-t border-white/20 pt-8">
                        <h3 className="font-data text-background/70 font-bold tracking-widest text-sm mb-2">03. PARTNERSHIP APPROACH</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">Long-term commitment. We are not a "build and disappear" agency.</p>
                    </div>
                    <div className="border-t border-white/20 pt-8 pb-8">
                        <h3 className="font-data text-background/70 font-bold tracking-widest text-sm mb-2">04. BEST VALUE</h3>
                        <p className="font-sans text-xl text-background/80 max-w-2xl">Guaranteed return on investment through continued add-ons and memberships.</p>
                    </div>
                </div>
            </div>

            <FAQSchema faqs={aboutFaqs} />
        </div>
    );
};

export default About;

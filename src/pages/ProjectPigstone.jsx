import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const ProjectPigstone = () => {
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
            title: "Atmospheric Visual Design",
            desc: "The site utilizes high-impact imagery and a \"laid-back coastal\" UI to transport users to the venue. The design balances the grit of a skate park with the refinement of an Italian taphouse."
        },
        {
            title: "Segmented Digital Menus",
            desc: "Real-time access to separate Breakfast, Food, Drink, and Dessert menus. This allows the kitchen to highlight specific items (like their signature Pappardelle Bolognese or craft beer selection) based on the time of day."
        },
        {
            title: "\"Play\" & Event Integration",
            desc: "A dedicated section for happenings (Sunday Markets, live bands, and skate sessions) ensures the venue is perceived as a community hub rather than just a restaurant."
        },
        {
            title: "Accessibility & UX",
            desc: "Integrated accessibility features (text scaling, readable fonts) and a streamlined \"Save Your Seat\" reservation flow to maximize conversion from social media traffic."
        },
        {
            title: "Localized SEO",
            desc: "Strategically optimized for the \"Kedungu/Tabanan\" area to capture traffic from travelers looking for alternatives to the crowded Canggu scene."
        }
    ];

    const results = [
        {
            title: "Destination Status",
            desc: "Elevated the venue from a local \"hidden gem\" to a destination for surfers and foodies across Bali."
        },
        {
            title: "Community Engagement",
            desc: "Provided a central hub for event updates, leading to increased attendance at their weekly live music and market events."
        },
        {
            title: "Operational Flow",
            desc: "Reduced friction in the booking process, allowing the staff to focus on the \"No Rush\" service experience while the website handles the logistics."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: Pigstone Taphouse | Vonzie Studio Projects"
                description="Explore how Vonzie Studio built the digital gateway for Pigstone Taphouse, blending a European craft brewery with Bali's coastal skate scene."
                url="https://vonzie.studio/projects/pigstone-taphouse"
                image="https://vonzie.studio/assets/projects/pigstone.jpg"
                keywords="Pigstone Taphouse, Kedungu web design, Bali restaurant website, hospitality digital agency"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "Pigstone Taphouse Case Study",
                    "description": "Explore how Vonzie Studio built the digital gateway for Pigstone Taphouse, blending a European craft brewery with Bali's coastal skate scene.",
                    "url": "https://vonzie.studio/projects/pigstone-taphouse",
                    "image": "https://vonzie.studio/assets/projects/pigstone.jpg",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "Web Design Case Study",
                    "keywords": "Pigstone Taphouse, Kedungu web design, Bali restaurant website, hospitality digital agency"
                })}
            />
            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <Link to="/projects" className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Projects
                </Link>
                <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    Pigstone Taphouse
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">Pigstone Taphouse</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Tier_01</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://pigstonetaphouse.vonzie-host.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">Kedungu, Bali</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary text-sm leading-tight">Hospitality / Craft Brewery</p>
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
                        src="/assets/projects/pigstone.jpg"
                        alt="Atmospheric hospitality web design for Pigstone Taphouse combining craft brewery UI with Bali's coastal skate culture"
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
                            Pigstone Taphouse is a cornerstone of the Kedungu surf scene, blending the energy of a classic European beer garden with the laid-back coastal vibes of Bali.
                        </p>
                        <p className="mb-6">
                            It is a multi-concept venue featuring craft beers brewed by European master brewers, authentic Italian cuisine (notably wood-fired pizzas and handmade pastas), and a unique lifestyle hub that includes a skate bowl, live music, and boutique retail shops.
                        </p>
                        <p>
                            Vonzie Studio was engaged to build a comprehensive digital presence (pigstonetaphouse.com) that captures the "Good beer, Great waves, No bad days" ethos of the brand.
                        </p>
                    </div>
                </div>

                {/* 2. Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">As Kedungu emerges as a new hotspot in Bali, Pigstone Taphouse needed a digital identity that could:</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Merge Diverse Offerings:</strong> Seamlessly present their craft brewery, high-end Italian kitchen, and event-centric "play" space (skate bowl/live music) under one cohesive digital roof.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Target a Specific Demographic:</strong> Appeal to the "digital nomad" and "surf-traveler" community who value authenticity and high-quality food over typical tourist traps.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Operational Integration:</strong> Manage high-traffic inquiries for their Sunday Markets, live music nights, and daily reservations.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Mid-page Image Break - Pizza/Italian vibe */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up">
                    <img
                        src="https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?q=80&w=2671&auto=format&fit=crop"
                        alt="Segmented digital menu interface for authentic Italian cuisine and wood-fired pizzas"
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
                            Vonzie Studio designed and deployed a high-performance website tailored for the mobile-first traveler while maintaining a "classy yet casual" aesthetic.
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

                {/* Secondary Image - Skate Bowl/Surf vibe */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up bg-background">
                    <img
                        src="https://images.unsplash.com/photo-1564982752979-3f7bc974d29a?q=80&w=2574&auto=format&fit=crop"
                        alt="Event integration module showcasing live bands and skate bowl sessions at Pigstone Taphouse"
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
                        <p className="mb-8">The digital platform has become a vital tool in Pigstone Taphouse's growth within the Tabanan Regency:</p>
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
                            Vonzie Studio didn't just build a website; they built a digital gateway to the Kedungu lifestyle. By capturing the soul of Pigstone, from the skate bowl to the brew tank, the site invites users to experience the 'soul of paradise' before they even arrive.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Elevate your brand's digital footprint.</span>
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

export default ProjectPigstone;

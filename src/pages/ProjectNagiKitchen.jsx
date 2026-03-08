import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const ProjectNagiKitchen = () => {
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
            title: "\"Digital Zen\" Aesthetic",
            desc: "The UI was crafted using a clean, minimalist design language inspired by Japanese aesthetics. Ample whitespace, elegant typography, and high-quality food photography ensure the site feels premium and uncluttered."
        },
        {
            title: "Categorized Smart Menu",
            desc: "To handle the diverse culinary offerings, Vonzie Studio implemented a dynamic digital menu with intuitive tabs. This allows users to seamlessly switch between the Sushi Bar, Main Kitchen, and Cafe sections without endless scrolling."
        },
        {
            title: "Streamlined Booking Infrastructure",
            desc: "A fast, one-click reservation flow was integrated directly into the site. This captures high-intent users immediately, keeping the booking process entirely in-house to reduce third-party friction."
        },
        {
            title: "Localized SEO Optimization",
            desc: "The platform was technically optimized to rank for highly competitive local search terms like \"Best Sushi in Ubud\" and \"Ubud Japanese Cafe,\" driving organic discovery."
        },
        {
            title: "Vonzie Hosting & Speed",
            desc: "Hosted on Vonzie Studio’s tailored architecture, the site guarantees lightning-fast load times even on varying local mobile networks, preventing drop-offs from impatient travelers."
        }
    ];

    const results = [
        {
            title: "Unified Brand Identity",
            desc: "Successfully bridged the gap between a casual cafe and a premium sushi restaurant, resulting in stronger brand recall and perceived value."
        },
        {
            title: "Increased Direct Reservations",
            desc: "The frictionless booking widget led to a noticeable uptick in direct table reservations, securing covers before guests even walk through the door."
        },
        {
            title: "Enhanced User Engagement",
            desc: "The smart menu structure drastically reduced bounce rates, keeping visitors on the site longer as they explore the extensive food and drink offerings."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: Nagi Kitchen | Vonzie Studio Projects"
                description="Explore how Vonzie Studio designed a 'Digital Zen' aesthetic and high-converting architecture for Nagi Kitchen in Ubud, Bali."
                url="https://vonzie.studio/projects/nagi-kitchen"
                image="https://vonzie.studio/assets/projects/Nagi%20Kitchen.jpg"
                keywords="Nagi Kitchen Ubud, Ubud restaurant web design, Bali cafe website, hospitality digital architecture"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "Nagi Kitchen Case Study",
                    "description": "Explore how Vonzie Studio designed a 'Digital Zen' aesthetic and high-converting architecture for Nagi Kitchen in Ubud, Bali.",
                    "url": "https://vonzie.studio/projects/nagi-kitchen",
                    "image": "https://vonzie.studio/assets/projects/Nagi%20Kitchen.jpg",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "Web Design Case Study",
                    "keywords": "Nagi Kitchen Ubud, Ubud restaurant web design, Bali cafe website, hospitality digital architecture"
                })}
            />
            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <Link to="/projects" className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Projects
                </Link>
                <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    Nagi Kitchen
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">Nagi Kitchen (凪)</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Tier_01</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://nagikitchen.vonzie-host.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">Ubud, Bali</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary text-sm leading-tight">Hospitality / Japanese Fusion</p>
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
                        src="/assets/projects/Nagi Kitchen.jpg"
                        alt="Minimalist, Zen-inspired digital architecture for Nagi Kitchen in Ubud"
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
                            Located in the cultural and culinary heart of Ubud, Nagi Kitchen is a dynamic dining destination that merges Japanese culinary precision with global comfort food. The character "凪" (Nagi) translates to a calm or lull in the wind, reflecting the restaurant's ambition to be a peaceful retreat for diners.
                        </p>
                        <p className="mb-6">
                            Offering an expansive menu that includes everything from premium sushi rolls and Japanese curries to artisanal coffee, wood-fired pizzas, and hearty local favorites like Pork Belly Nasi Goreng, the venue caters to a diverse crowd of expats, digital nomads, and tourists.
                        </p>
                        <p>
                            Vonzie Studio was brought on board to create a digital home that could elegantly organize their wide-ranging menu while capturing the brand’s "Zen" aesthetic.
                        </p>
                    </div>
                </div>

                {/* 2. Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">For a restaurant situated in Ubud's fiercely competitive dining scene, standing out requires more than just good food. Nagi Kitchen needed a website that could solve several key challenges:</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Menu Cohesion:</strong> Presenting a highly diverse menu (Sushi, Italian, Indonesian, and a Coffee bar) without confusing the user or diluting the brand’s premium Japanese-inspired core identity.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Atmospheric Translation:</strong> Translating the physical calmness and minimalist aesthetic of the "Nagi" concept into a digital user interface.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Mobile-First Conversion:</strong> Capturing the high volume of foot traffic and "near me" searches from tourists exploring Ubud on their smartphones, requiring instant load times and a frictionless booking process.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Mid-page Image Break */}
                <div className="w-full h-[50vh] mb-24 rounded-[2rem] overflow-hidden fade-up">
                    <img
                        src="/assets/projects/nagi-kitchen-side-terrace.webp"
                        alt="Mobile-responsive digital menu and booking interface for Nagi Kitchen"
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
                            Leveraging their deep understanding of hospitality dynamics, Vonzie Studio designed a sleek, high-performing website built to guide users effortlessly from menu browsing to table reservation.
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
                        <p className="mb-8">The new digital presence provided Nagi Kitchen with a sophisticated edge in the Ubud market:</p>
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
                            Nagi Kitchen offers a diverse culinary journey, but a complex menu shouldn't mean a complicated user experience. Vonzie Studio stripped away the digital noise, creating a platform that embodies the calmness of 'Nagi': delivering a fast, beautiful, and highly functional website that turns casual browsers into seated guests.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Ready to bring your restaurant's vision to life online?</span>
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

export default ProjectNagiKitchen;

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import gsap from 'gsap';
import { ArrowRight, Info, Smartphone, Layers, Zap, CheckCircle } from 'lucide-react';

const pillars = [
    {
        num: '01',
        icon: Zap,
        title: 'The AI Visibility Gap',
        body: 'Tourists and expats in Bali are increasingly using AI (ChatGPT, Perplexity, Apple Siri) to find places to eat and drink. These engines do not read Instagram profiles; they read structured data from official websites.',
        fix: 'Build a site with local business schema markup embedded in the code. When someone asks AI "What\'s a good cafe to work from near me with strong wifi?", Machinery becomes the definitive answer.'
    },
    {
        num: '02',
        icon: Smartphone,
        title: 'Mobile Experience & Menu Control',
        body: 'Instagram is great for discovery, but terrible for utility. Linktrees look cheap, and clicking through a bio link to a slow-loading PDF menu creates friction that costs you customers.',
        fix: 'A blazing-fast, edge-hosted website where the menu is native, searchable, and looks beautiful on any device. You control the exact narrative and customer journey the moment they show interest.'
    },
    {
        num: '03',
        icon: Layers,
        title: 'Custom Architecture Plan',
        body: 'Hospitality doesn\'t need bloated WordPress sites that take 3 months to build and constantly break. You need an industrial-grade digital storefront that works flawlessly.',
        fix: null,
        checklist: [
            'Built by an ex-chef who understands the hospitality industry inside out.',
            'Built on React / modern edge infrastructure.',
            'Launched in one week.'
        ]
    }
];

const MachineryBlueprint = () => {
    const mainRef = useRef(null);
    const headerRef = useRef(null);
    const contextRef = useRef(null);
    const pillarsRef = useRef([]);
    const ctaRef = useRef(null);

    const seoSchema = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Digital Architecture Blueprint | Machinery Bali",
        "description": "A diagnostic report analyzing Machinery Bali's digital footprint with a roadmap for AI-ready web architecture.",
        "publisher": {
            "@type": "Organization",
            "name": "Vonzie Studio",
            "url": "https://vonzie.studio"
        }
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (headerRef.current) {
                gsap.from(headerRef.current, {
                    y: 24, opacity: 0, duration: 0.6, ease: 'power2.out'
                });
            }
            if (contextRef.current) {
                gsap.from(contextRef.current, {
                    y: 24, opacity: 0, duration: 0.6, delay: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: contextRef.current, start: 'top 85%' }
                });
            }
            pillarsRef.current.filter(Boolean).forEach((el, i) => {
                gsap.from(el, {
                    y: 24, opacity: 0, duration: 0.6, delay: i * 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: el, start: 'top 85%' }
                });
            });
            if (ctaRef.current) {
                gsap.from(ctaRef.current, {
                    y: 24, opacity: 0, duration: 0.6, delay: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: ctaRef.current, start: 'top 90%' }
                });
            }
        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="min-h-screen relative overflow-x-hidden selection:bg-accent selection:text-white"
            style={{ backgroundColor: '#0a0a0a', color: '#f5f5f5' }}>

            <SEO
                title="Digital Architecture Blueprint | Machinery Bali | Vonzie Studio"
                description="An analysis of Machinery's current digital footprint, identifying invisible gaps costing local foot traffic, and a roadmap to fix them."
                url="https://vonzie.studio/machinery-blueprint"
                schema={seoSchema}
            />

            {/* Background Grid */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-30"
                style={{
                    backgroundImage: 'linear-gradient(#262626 1px, transparent 1px), linear-gradient(90deg, #262626 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    backgroundPosition: 'center center'
                }}
            />

            {/* Top Nav */}
            <nav className="relative z-10 border-b sticky top-0"
                style={{ borderColor: '#262626', backgroundColor: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(12px)' }}>
                <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="font-heading font-bold tracking-tight text-white text-sm">
                        Vonzie Studio
                    </Link>
                    <span className="text-sm text-gray-400 font-data">Prepared for: Machinery Bali</span>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 max-w-4xl mx-auto px-6 pt-16 pb-12">

                {/* Header */}
                <header
                    ref={headerRef}
                    className="mb-16"
                >
                    <div className="inline-block px-3 py-1 mb-6 rounded-full border text-xs font-data font-semibold tracking-widest uppercase"
                        style={{ borderColor: 'rgba(204,88,51,0.3)', backgroundColor: 'rgba(204,88,51,0.1)', color: '#cc5833' }}>
                        Diagnostic Report
                    </div>
                    <h1 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight mb-6"
                        style={{
                            background: 'linear-gradient(to right, #ffffff, #a3a3a3)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                        Digital Architecture Blueprint
                    </h1>
                    <p className="text-xl text-gray-400 leading-relaxed max-w-2xl font-sans">
                        An analysis of Machinery's current digital footprint, identifying the "invisible gaps" costing you local foot traffic, and a straightforward roadmap to fix them.
                    </p>
                </header>

                {/* The Context */}
                <div
                    ref={contextRef}
                    className="mb-16 p-8 rounded-2xl border"
                    style={{ backgroundColor: '#171717', borderColor: '#262626' }}
                >
                    <h2 className="text-xl font-heading font-bold mb-4 flex items-center gap-3">
                        <Info className="w-5 h-5 text-accent" />
                        The Current Situation
                    </h2>
                    <p className="text-gray-300 leading-relaxed mb-4 font-sans">
                        Machinery has a strong physical brand and a solid aesthetic. However, relying entirely on Instagram and Google Maps creates a fragile digital foundation.
                    </p>
                    <p className="text-gray-300 leading-relaxed font-sans">
                        By not owning a dedicated <code className="text-accent">.com</code> with structured data, you are essentially renting your audience from Meta and Google, and missing out entirely on the next generation of AI-driven search. Here is exactly what is being left on the table.
                    </p>
                </div>

                {/* The 3 Core Pillars */}
                <div className="space-y-6 mb-16">
                    {pillars.map((pillar, idx) => (
                        <div
                            key={pillar.num}
                            ref={el => pillarsRef.current[idx] = el}
                            className="p-8 rounded-2xl border relative overflow-hidden group transition-colors hover:border-[rgba(204,88,51,0.5)]"
                            style={{
                                backgroundColor: '#0a0a0a',
                                borderColor: '#262626'
                            }}
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 font-data text-6xl font-black text-white group-hover:text-accent transition-colors">
                                {pillar.num}
                            </div>

                            <h3 className="text-2xl font-heading font-bold mb-3 flex items-center gap-3">
                                <pillar.icon className="w-5 h-5 text-accent" />
                                {pillar.title}
                            </h3>

                            <p className="text-gray-400 leading-relaxed mb-4 max-w-2xl font-sans">
                                {pillar.body}
                            </p>

                            {pillar.fix && (
                                <div className="p-4 rounded-lg border text-sm font-sans"
                                    style={{ backgroundColor: '#171717', borderColor: 'rgba(38,38,38,0.5)' }}>
                                    <span className="text-accent font-semibold">The Fix:</span>{' '}
                                    <span className="text-gray-300">{pillar.fix}</span>
                                </div>
                            )}

                            {pillar.checklist && (
                                <ul className="space-y-2 text-sm text-gray-400 font-sans">
                                    {pillar.checklist.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                                            <span dangerouslySetInnerHTML={{
                                                __html: item.replace(/one week/, '<strong class="text-white">one week</strong>')
                                            }} />
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div
                    ref={ctaRef}
                    className="border-t pt-12"
                    style={{ borderColor: '#262626' }}
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h4 className="text-lg font-heading font-bold text-white mb-1">Let's build your foundation.</h4>
                            <p className="text-gray-400 text-sm font-sans">No agency fluff. Just architecture that fills seats.</p>
                        </div>
                        <a
                            href="https://wa.me/message/BLL3OKVECQCOD1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-sans font-medium text-sm transition-all duration-300 hover:scale-[1.03]"
                            style={{ backgroundColor: '#cc5833', color: '#fff' }}
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Chat on WhatsApp
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>

            </main>

            {/* Footer */}
            <footer className="text-center text-sm text-gray-600 pb-8 pt-12 relative z-10 font-data">
                &copy; 2026 Vonzie Studio. Rotterdam, Netherlands.<br />
                Giovanni Vons. Designer, Developer, Ex-Chef.
            </footer>
        </div>
    );
};

export default MachineryBlueprint;

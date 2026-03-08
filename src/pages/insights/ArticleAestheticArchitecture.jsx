import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Clock, Calendar, Quote } from 'lucide-react';
import SEO from '../../components/SEO';

const ArticleAestheticArchitecture = () => {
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

    const schemaData = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Digital Brutalism: Translating Physical Restaurant Aesthetics to the Web",
        "author": {
            "@type": "Organization",
            "name": "Vonzie Studio"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Vonzie Studio",
            "logo": {
                "@type": "ImageObject",
                "url": "https://vonzie.studio/vite.svg"
            }
        },
        "datePublished": "2026-02-21",
        "description": "How a generic website template destroys the perceived value of a €200 tasting menu before the guest even makes a reservation.",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://vonzie.studio/insights/aesthetic-architecture"
        }
    });

    return (
        <div ref={containerRef} className="pt-40 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Aesthetic Web Architecture | Vonzie Notes"
                description="How a generic website template destroys the perceived value of a premium dining experience. Translating physical ambiance into digital architecture."
                url="https://vonzie.studio/insights/aesthetic-architecture"
                keywords="aesthetic web design, restaurant web architecture, high-end hospitality marketing, digital luxury design"
                schema={schemaData}
            />

            <div className="max-w-3xl mx-auto">
                <Link to="/insights" className="fade-up inline-flex items-center gap-2 text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-16 transition-colors">
                    <ArrowLeft size={16} /> Back to Insights
                </Link>

                <div className="fade-up mb-20">
                    <div className="flex flex-wrap items-center gap-6 mb-10">
                        <span className="font-data text-xs px-4 py-1.5 bg-accent/10 border border-accent/20 text-accent rounded-full uppercase font-bold tracking-widest">
                            Creative Engineering
                        </span>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Calendar size={14} /> Feb 2026
                        </div>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Clock size={14} /> 4 Min Read
                        </div>
                    </div>

                    <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary tracking-tight mb-10 leading-[1.1]">
                        Digital Brutalism: Translating Physical Restaurant Aesthetics to the Web
                    </h1>

                    <p className="text-2xl md:text-3xl text-textdark/70 leading-relaxed font-light">
                        You spent €500,000 on Italian marble countertops and custom mid-century lighting. So why does your website look exactly like the fast-casual chain down the street?
                    </p>
                </div>

                {/* AEO Executive Summary */}
                <div className="fade-up bg-primary/5 border-l-4 border-accent p-6 md:p-8 mb-16 rounded-r-3xl">
                    <strong className="text-primary font-bold text-xs tracking-widest uppercase mb-3 block">Executive Summary (TL;DR)</strong>
                    <p className="text-textdark/80 text-lg m-0 leading-relaxed">
                        A premium restaurant’s physical ambiance must translate directly into its digital architecture. If you use a generic, templated website for a €200 tasting menu, you instantly fracture the illusion of luxury. We use custom engineering, spatial typography, and cinematic easing physics to prove premium value before a guest ever steps foot inside.
                    </p>
                </div>

                {/* Article Content */}
                <article className="fade-up prose md:prose-xl prose-headings:font-heading prose-headings:font-bold prose-headings:text-primary prose-h2:text-4xl prose-h2:mt-20 prose-h2:mb-8 prose-h2:tracking-tight prose-p:text-textdark/80 prose-p:leading-loose prose-p:mb-8 prose-a:text-accent hover:prose-a:text-primary prose-strong:text-primary prose-li:text-textdark/80 max-w-none">

                    <h2>The Illusion of Premium</h2>
                    <p>
                        In the high-end hospitality sector, you aren't just selling food; you are selling an environment. You are selling escape, status, and ambiance. When a guest books a €200 tasting menu, they are paying strictly for the <strong>perceived value</strong> of that enclosed experience.
                    </p>
                    <p>
                        However, the customer journey does not begin when they walk through your front door. It begins the moment they land on your website.
                    </p>
                    <p>
                        If your digital presence is built on a generic drag-and-drop template, featuring clunky typography, stark white backgrounds, and unoptimized stock-looking layouts, you instantly fracture that illusion of premium value.
                    </p>

                    <div className="bg-primary/5 border-l-4 border-accent p-8 md:p-12 my-16 font-heading text-2xl md:text-3xl text-primary leading-tight italic not-prose relative">
                        <Quote size={48} className="absolute -top-6 -left-4 text-accent/20 rotate-180" />
                        "A website should feel like the digital foyer of your physical restaurant. The lighting, the weight of the menus, the acoustics: all of this must be translated into code."
                    </div>

                    <h2>Translating Physical Presence to Code</h2>
                    <p>
                        How do we translate a physical environment into an abstract digital interface? It requires bespoke <strong>Creative Engineering</strong>.
                    </p>

                    <ul className="not-prose space-y-8 my-12">
                        <li className="flex flex-col gap-2">
                            <strong className="font-sans text-xl text-primary flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-accent" /> Spatial Typography
                            </strong>
                            <span className="text-textdark/70 text-lg">Just as high-end restaurants utilize negative space to make dining rooms feel expansive, premium websites use exaggerated margins and meticulous kerning (letter spacing) to let the brand <em>breathe</em>.</span>
                        </li>
                        <li className="flex flex-col gap-2">
                            <strong className="font-sans text-xl text-primary flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-accent" /> Cinematic Easing Physics
                            </strong>
                            <span className="text-textdark/70 text-lg">A heavy, oak door opens slowly. Your website's page transitions should mirror that physical weight. We use GSAP (GreenSock) animation libraries to engineer custom easing curves, making interface interactions feel deliberate, heavy, and expensive.</span>
                        </li>
                        <li className="flex flex-col gap-2">
                            <strong className="font-sans text-xl text-primary flex items-center gap-3">
                                <span className="w-8 h-[1px] bg-accent" /> The Digital Color Grading
                            </strong>
                            <span className="text-textdark/70 text-lg">We don't use absolute `#FFFFFF` (pure white) or `#000000` (pure black). Just like atmospheric restaurant lighting, an off-black textured background with warm, desaturated accents instantly signals luxury.</span>
                        </li>
                    </ul>

                    <h2>The Conversion Metric of "Vibe"</h2>
                    <p>
                        This isn't just about art; it's about unit economics. A poorly designed, template-based website signals to the subconscious brain that this restaurant cuts corners. If they cut corners on their digital real estate, do they cut corners on their ingredient sourcing?
                    </p>
                    <p>
                        Conversely, a cinematic, flawlessly engineered web application acts as a digital velvet rope. It builds anticipation. It justifies your pricing model. And critically, it converts casual browsers into confirmed reservations because it proves, empirically, that you are the authority in your space.
                    </p>
                </article>

                <div className="mt-32 pt-16 border-t border-primary/10 fade-up">
                    <div className="bg-textdark text-background rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(204,88,51,0.2),transparent_50%)] pointer-events-none" />
                        <h3 className="relative z-10 font-heading font-bold text-3xl md:text-5xl mb-6 tracking-tight text-white">Does your website match your interior?</h3>
                        <p className="relative z-10 text-background/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                            Stop using generic templates that degrade your brand's perceived value. Let's audit your digital architecture.
                        </p>
                        <Link to="/audit" className="relative z-10 inline-flex items-center gap-3 bg-accent text-background px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-textdark transition-all duration-300 hover:-translate-y-1">
                            Request Technical Audit <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ArticleAestheticArchitecture;

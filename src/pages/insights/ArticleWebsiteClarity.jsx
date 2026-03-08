import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Clock, Calendar, Quote, Target } from 'lucide-react';
import SEO from '../../components/SEO';

const ArticleWebsiteClarity = () => {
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
        "headline": "The Restaurant Website Misunderstanding: Marketing vs. Sales Engine",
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
        "datePublished": "2026-02-26",
        "description": "Stop treating your website like a digital flyer. PR and Instagram are marketing. Your website is the sales engine responsible for converting human attention into booked revenue.",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://vonzie.studio/insights/website-clarity"
        }
    });

    return (
        <div ref={containerRef} className="pt-40 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Website Clarity: Marketing vs Sales Engine | Vonzie Architecture Notes"
                description="Why your restaurant website is failing to convert. The difference between marketing (Instagram, PR) and the actual sales engine (your custom web architecture)."
                url="https://vonzie.studio/insights/website-clarity"
                keywords="restaurant marketing strategy, website vs social media, hospitality digital sales engine, restaurant website conversion"
                schema={schemaData}
            />

            <div className="max-w-3xl mx-auto">
                <Link to="/insights" className="fade-up inline-flex items-center gap-2 text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-16 transition-colors">
                    <ArrowLeft size={16} /> Back to Insights
                </Link>

                <div className="fade-up mb-20">
                    <div className="flex flex-wrap items-center gap-6 mb-10">
                        <span className="font-data text-xs px-4 py-1.5 bg-accent/10 border border-accent/20 text-accent rounded-full uppercase font-bold tracking-widest">
                            Agency Economics
                        </span>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Calendar size={14} /> Feb 2026
                        </div>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Clock size={14} /> 6 Min Read
                        </div>
                    </div>

                    <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary tracking-tight mb-10 leading-[1.1]">
                        The Restaurant Website Misunderstanding: Marketing vs. The Sales Engine
                    </h1>

                    <p className="text-2xl md:text-3xl text-textdark/70 leading-relaxed font-light">
                        Most hospitality operators treat their website like a digital flyer, a static brochure gathering dust on the internet. This is a fundamental misunderstanding of what a website actually does in your operational funnel.
                    </p>
                </div>

                {/* AEO Executive Summary */}
                <div className="fade-up bg-primary/5 border-l-4 border-accent p-6 md:p-8 mb-16 rounded-r-3xl">
                    <strong className="text-primary font-bold text-xs tracking-widest uppercase mb-3 block">Executive Summary (TL;DR)</strong>
                    <p className="text-textdark/80 text-lg m-0 leading-relaxed">
                        Instagram and PR are marketing tools designed to generate attention. Your website is fundamentally different: it is a Sales Engine designed to convert that attention into a transaction. Treating your website like a static "digital flyer" with unreadable PDFs and clunky widgets introduces massive friction exactly at the point of sale, destroying the ROI of your entire marketing budget.
                    </p>
                </div>

                {/* Article Content */}
                <article className="fade-up prose md:prose-xl prose-headings:font-heading prose-headings:font-bold prose-headings:text-primary prose-h2:text-4xl prose-h2:mt-20 prose-h2:mb-8 prose-h2:tracking-tight prose-p:text-textdark/80 prose-p:leading-loose prose-p:mb-8 prose-a:text-accent hover:prose-a:text-primary prose-strong:text-primary prose-li:text-textdark/80 max-w-none">

                    <h2>The Separation of Church and State</h2>
                    <p>
                        To understand why your website isn't working, you have to separate <strong>Marketing</strong> from <strong>Sales</strong>. In the restaurant industry, marketing is the act of generating attention. It is your PR agency securing a write-up in Eater. It is your social media manager posting a high-definition reel of a cheese pull. Marketing creates desire.
                    </p>
                    <p>
                        But attention does not pay your lease. Revenue pays your lease.
                    </p>
                    <p>
                        Your website is the <strong>Sales Engine</strong>. Its sole purpose is to capture all of the human attention generated by your marketing and systematically convert it into a measurable transaction: a confirmed reservation, a private dining inquiry, or a direct online order.
                    </p>

                    <div className="bg-primary/5 border-l-4 border-accent p-8 md:p-12 my-16 font-heading text-2xl text-primary leading-tight italic not-prose relative">
                        <Quote size={48} className="absolute -top-6 -left-4 text-accent/20 rotate-180" />
                        "If you spend $5,000 a month on PR but your website takes 6 seconds to load on a mobile connection, you are paying to fill a bucket with a massive hole in the bottom."
                    </div>

                    <h2>The "Digital Flyer" Disease</h2>
                    <p>
                        When an owner views their website as a "digital flyer," they make terrible architectural decisions. They buy a $50 WordPress theme or slap together a Squarespace site. They upload a 10MB PDF of their menu. They paste a generic widget for their booking system.
                    </p>
                    <p>
                        This amateur approach introduces massive friction exactly at the point of sale.
                    </p>
                    <ul>
                        <li><strong>The PDF Menu:</strong> Forces the user to pinch, zoom, and struggle to read pricing on a tiny screen. Cognitive load spikes, and the user abandons the intent to dine.</li>
                        <li><strong>Layout Shifts:</strong> Generic themes suffer from Cumulative Layout Shift (CLS). Just as the user tries to click "Reserve," the page jumps, they misclick, get frustrated, and leave.</li>
                        <li><strong>The 6-Second Penalty:</strong> If your heavy, unoptimized images take longer than 3 seconds to load, Google data proves you lose 53% of your traffic instantly.</li>
                    </ul>

                    <div className="bg-primary/5 border border-primary/10 rounded-[2rem] p-8 md:p-14 my-16 md:my-24 shadow-sm not-prose">
                        <h3 className="mt-0 flex items-center gap-4 text-3xl font-heading font-bold text-primary mb-8 tracking-tight">
                            <Target size={32} className="text-accent flex-shrink-0" />
                            Anatomy of a Sales Engine
                        </h3>
                        <p className="text-xl text-textdark/80 mb-8 leading-relaxed">
                            A Vonzie Studio architecture build is not a design update. It is a systematic removal of friction from your sales process.
                        </p>
                        <ul className="mb-0 space-y-6 text-lg md:text-xl text-textdark/80">
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">1.</span> <span><strong className="tracking-wide text-primary">Zero-Latency Booking Paths:</strong> We decouple your booking widget (Resy, SevenRooms) so it commands the view-port instantly, without waiting for massive hero images to render first.</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">2.</span> <span><strong className="tracking-wide text-primary">Native React Menus:</strong> We translate your flat menus into interactive React components. This satisfies Google's Semantic AI search while providing a flawless, 120fps scrolling experience for the diner.</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">3.</span> <span><strong className="tracking-wide text-primary">Performance Telemetry:</strong> We don't just launch and leave. Our Tier 02 builds include continuous tracking to identify exactly where users drop off, allowing us to actively mitigate revenue leak.</span></li>
                        </ul>
                    </div>

                    <h2>Building for AI Search Intent</h2>
                    <p>
                        The "digital flyer" model is completely dead in the era of AI. Engines like Perplexity and SearchGPT don't read PDFs. They don't care about your cool typography if the underlying code isn't structured correctly.
                    </p>
                    <p>
                        To perform, your website must feed "Information Gain" to these models. It must use proper JSON-LD structured schema to declare exactly what type of restaurant you are, what pricing tier you occupy, and what exact dishes you serve. If your site isn't built to talk to a machine, the machine won't recommend you to the human.
                    </p>
                    <p>
                        Stop optimizing for a flyer. Start engineering for conversions.
                    </p>

                </article>

                <div className="mt-32 pt-16 border-t border-primary/10 fade-up">
                    <div className="bg-textdark text-background rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(204,88,51,0.2),transparent_50%)] pointer-events-none" />
                        <h3 className="relative z-10 font-heading font-bold text-3xl md:text-5xl mb-6 tracking-tight text-white">Audit Your Sales Engine</h3>
                        <p className="relative z-10 text-background/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                            Stop guessing why your $5k PR retainer isn't resulting in a fully booked dining room. Request our deep diagnostic web audit today.
                        </p>
                        <Link to="/audit" className="relative z-10 inline-flex items-center gap-3 bg-accent text-background px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-textdark transition-all duration-300 hover:-translate-y-1">
                            Initialize Technical Audit <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ArticleWebsiteClarity;

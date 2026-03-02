import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BookOpen } from 'lucide-react';
import SEO from '../components/SEO';

gsap.registerPlugin(ScrollTrigger);

const Insights = () => {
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
            ScrollTrigger.batch(".insight-card", {
                onEnter: batch => gsap.fromTo(batch,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.1,
                        ease: "power3.out",
                        overwrite: true,
                        delay: 0.1,
                        clearProps: "all"
                    }
                ),
                start: "top 95%",
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const articles = [
        {
            id: 'webflow-performance-architecture',
            title: 'Webflow for Hospitality: Engineering the Ultimate Collaborative CMS',
            category: 'Infrastructure Strategy',
            date: 'February 2026',
            description: 'How modern hospitality groups use Webflow to bridge the gap between engineering and marketing, enabling dynamic menus, rapid content deployment, and quarterly conversion optimization.',
            readTime: '5 min read'
        },
        {
            id: 'website-clarity',
            title: 'The Restaurant Website Misunderstanding: Marketing vs. The Sales Engine',
            category: 'Agency Economics',
            date: 'February 2026',
            description: 'Stop treating your website like a digital flyer. PR and Instagram are marketing. Your website is the sales engine responsible for converting human attention into booked revenue.',
            readTime: '6 min read'
        },
        {
            id: 'google-ads-venue-architecture',
            title: 'Why Spending on Google Ads Without Tier 02 Architecture is Financial Arson',
            category: 'Agency Economics',
            date: 'February 2026',
            description: 'Stop pouring thousands into Google Maps if your website takes 6 seconds to load. Why bespoke web architecture must precede digital advertising.',
            readTime: '6 min read'
        },
        {
            id: 'three-pillars-restaurant-architecture',
            title: 'The 3 Non-Negotiable Pillars of Modern Restaurant Architecture',
            category: 'Infrastructure Strategy',
            date: 'February 2026',
            description: 'The ultimate blueprint for hospitality websites. Why zero-friction reservations, native React menus, and aligned aesthetics are the only metrics that matter.',
            readTime: '6 min read'
        },
        {
            id: 'ai-search-infrastructure',
            title: 'Why Any Website Built in 2025 or Earlier Needs an Infrastructure Upgrade',
            category: 'Digital Strategy',
            date: 'February 2026',
            description: 'The era of generic restaurant templates is over. Why your current website is structurally invisible to AI search engines like Perplexity, and how to engineer bespoke architecture for the new discovery model.',
            readTime: '6 min read'
        },
        {
            id: 'systematic-speed',
            title: 'The \'Built in a Day\' Myth: How 7 Years of Engineering Compressed Restaurant Web Design',
            category: 'Engineering & Operations',
            date: 'February 2026',
            description: 'How Vonzie Studio deploys custom Tier 01 Restaurant Architecture in 24 hours without using templates. A look inside our 7-year proprietary engineering system.',
            readTime: '5 min read'
        },
        {
            id: 'performance-tier-value',
            title: 'Min/Maxing Restaurant Conversions: The Engineering ROI of Tier 02 Architecture',
            category: 'Data Optimization',
            date: 'February 2026',
            description: 'Why launch-and-leave web development is dead. How our Tier 02 Performance package uses continuous telemetry and custom React infrastructure to aggressively scale restaurant revenue.',
            readTime: '7 min read'
        },
        {
            id: 'essential-tier-value',
            title: 'Why The "Essential" Architecture Tier is the Ultimate ROI for Local Dining',
            category: 'Agency Economics',
            date: 'February 2026',
            description: 'Stop paying €5,000 for a slow WordPress theme. How our entry-level decoupled React package democratizes enterprise engineering for independent restaurants.',
            readTime: '6 min read'
        },
        {
            id: 'cafe-architecture',
            title: 'Why Your Neighborhood Café Actually Needs Enterprise Architecture',
            category: 'Local SEO & Performance',
            date: 'February 2026',
            description: 'A local coffee shop doesn\'t need a complex 50-page web application. But the three pages they *do* need must be engineered for zero-latency loading and #1 local search rankings.',
            readTime: '4 min read'
        },
        {
            id: 'aesthetic-architecture',
            title: 'Digital Brutalism: Translating Physical Restaurant Aesthetics to the Web',
            category: 'Creative Engineering',
            date: 'February 2026',
            description: 'A deep-dive on why generic template websites fracture the luxury illusion of a high-end dining space before the guest even makes a reservation.',
            readTime: '4 min read'
        },
        {
            id: 'digital-menu-vs-pdf',
            title: 'The Death of the PDF Menu: How Native Digital Architecture Increases Spend by 14%',
            category: 'Data & UX',
            date: 'February 2026',
            description: 'A technical UX teardown of why QR code PDF menus destroy conversion rates, and how native decoupled React menus drive higher average order values and SEO visibility.',
            readTime: '5 min read'
        },
        {
            id: 'restaurant-performance-architecture',
            title: 'Performance Architecture for Restaurants: Why We Abandoned WordPress',
            category: 'Engineering',
            date: 'February 2026',
            description: 'A technical deep-dive into why modern, high-volume hospitality groups are migrating away from monolithic templates to decoupled React architecture to improve zero-layout-shift and reservation conversions.',
            readTime: '6 min read'
        }
    ];

    const schemaData = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Vonzie Studio Engineering Insights",
        "description": "Technical architecture notes and digital strategy for modern hospitality.",
        "url": "https://vonzie.studio/insights"
    });

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Engineering Insights | Vonzie Studio"
                description="Technical architecture notes, case studies, and digital strategy thought leadership for modern restaurants and hospitality groups."
                schema={schemaData}
            />
            <div className="max-w-4xl mx-auto">
                <div className="mb-20">
                    <span className="fade-up inline-block text-sm text-accent font-data tracking-widest uppercase mb-4 flex items-center gap-2">
                        <BookOpen size={16} /> Knowledge Base
                    </span>
                    <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-6">
                        Architecture Notes
                    </h1>
                    <p className="fade-up text-xl text-textdark/70 max-w-2xl">
                        Technical deep-dives, engineering insights, and digital strategy specifically published for ambitious hospitality brands overriding the status quo.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {articles.map((article) => (
                        <Link
                            key={article.id}
                            to={`/insights/${article.id}`}
                            className="insight-card group block p-8 md:p-12 rounded-[2.5rem] bg-primary/5 border border-primary/10 transition-[background-color,border-color,box-shadow] duration-300 hover:bg-background hover:border-accent/40 hover:shadow-2xl"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="font-data text-xs px-3 py-1 bg-accent border border-accent text-background rounded-full uppercase font-bold tracking-widest shadow-sm">
                                        {article.category}
                                    </span>
                                    <span className="font-data text-xs px-3 py-1 bg-primary/10 text-primary rounded-full uppercase font-bold tracking-widest">
                                        {article.date}
                                    </span>
                                </div>
                                <span className="font-data text-xs text-textdark/50 tracking-widest uppercase">
                                    {article.readTime}
                                </span>
                            </div>

                            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4 group-hover:text-accent transition-colors">
                                {article.title}
                            </h2>
                            <p className="text-textdark/70 text-lg mb-8 max-w-3xl">
                                {article.description}
                            </p>

                            <div className="flex items-center gap-2 font-data text-sm font-bold tracking-widest uppercase text-primary group-hover:text-accent transition-colors">
                                Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Insights;

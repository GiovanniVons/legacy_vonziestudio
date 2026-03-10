import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BookOpen } from 'lucide-react';
import SEO from '../components/SEO';
import { allArticles } from '../data/articles';

gsap.registerPlugin(ScrollTrigger);

const ARTICLES_PER_PAGE = 9;

// Type-level filters (top-level distinction)
const TYPE_FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'architecture-note', label: 'Architecture Notes' },
    { key: 'build-journal', label: 'Build Journal' }
];

const Insights = () => {
    const containerRef = useRef(null);
    const [activeType, setActiveType] = useState('all');
    const [visibleCount, setVisibleCount] = useState(ARTICLES_PER_PAGE);

    const filteredArticles = activeType === 'all'
        ? allArticles
        : allArticles.filter(a => a.type === activeType);

    const visibleArticles = filteredArticles.slice(0, visibleCount);
    const hasMore = visibleCount < filteredArticles.length;

    const handleFilterChange = useCallback((type) => {
        setActiveType(type);
        setVisibleCount(ARTICLES_PER_PAGE);
    }, []);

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

    // Re-animate cards when filter changes
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".insight-card",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.06,
                    ease: "power3.out",
                    clearProps: "all"
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, [activeType, visibleCount]);

    const schemaData = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Vonzie Studio Engineering Insights",
        "description": "Technical architecture notes, build journals, and digital strategy for modern hospitality.",
        "url": "https://vonzie.studio/insights"
    });

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Engineering Insights | Vonzie Studio"
                description="Technical architecture notes, build journals, and digital strategy thought leadership for modern restaurants and hospitality groups."
                schema={schemaData}
            />
            <div className="max-w-4xl mx-auto">
                <div className="mb-16">
                    <span className="fade-up inline-block text-sm text-accent font-data tracking-widest uppercase mb-4 flex items-center gap-2">
                        <BookOpen size={16} /> Knowledge Base
                    </span>
                    <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-6">
                        Architecture Notes
                    </h1>
                    <p className="fade-up text-xl text-textdark/70 max-w-2xl">
                        Technical deep-dives, engineering insights, build journals, and digital strategy specifically published for ambitious hospitality brands overriding the status quo.
                    </p>
                </div>

                {/* Category Filters */}
                <div className="fade-up flex flex-wrap items-center gap-3 mb-12">
                    {TYPE_FILTERS.map(filter => (
                        <button
                            key={filter.key}
                            onClick={() => handleFilterChange(filter.key)}
                            className={`font-data text-xs px-5 py-2 rounded-full uppercase font-bold tracking-widest transition-all duration-200 ${
                                activeType === filter.key
                                    ? 'bg-accent text-background shadow-sm'
                                    : 'bg-primary/5 text-primary/60 hover:bg-primary/10 hover:text-primary'
                            }`}
                        >
                            {filter.label}
                            <span className="ml-2 opacity-60">
                                {filter.key === 'all'
                                    ? allArticles.length
                                    : allArticles.filter(a => a.type === filter.key).length
                                }
                            </span>
                        </button>
                    ))}
                </div>

                {/* Article Grid */}
                <div className="grid grid-cols-1 gap-8">
                    {visibleArticles.map((article, index) => (
                        <Link
                            key={article.id}
                            to={article.linkTo}
                            className="insight-card group block p-8 md:p-12 rounded-[2.5rem] bg-primary/5 border border-primary/10 transition-[background-color,border-color,box-shadow] duration-300 hover:bg-background hover:border-accent/40 hover:shadow-2xl"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="font-data text-xs px-3 py-1 bg-accent border border-accent text-background rounded-full uppercase font-bold tracking-widest shadow-sm">
                                        {article.category}
                                    </span>
                                    {article.type === 'build-journal' && (
                                        <span className="font-data text-xs px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full uppercase font-bold tracking-widest">
                                            Remesa
                                        </span>
                                    )}
                                    <span className="font-data text-xs px-3 py-1 bg-primary/10 text-primary rounded-full uppercase font-bold tracking-widest">
                                        {article.displayDate}
                                    </span>
                                </div>
                                <span className="font-data text-xs text-textdark/50 tracking-widest uppercase">
                                    {article.readTime} min read
                                </span>
                            </div>

                            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4 group-hover:text-accent transition-colors">
                                {article.title}
                            </h2>
                            <p className="text-textdark/70 text-lg mb-8 max-w-3xl">
                                {article.excerpt}
                            </p>

                            <div className="flex items-center gap-2 font-data text-sm font-bold tracking-widest uppercase text-primary group-hover:text-accent transition-colors">
                                Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Load More */}
                {hasMore && (
                    <div className="mt-16 text-center">
                        <button
                            onClick={() => setVisibleCount(prev => prev + ARTICLES_PER_PAGE)}
                            className="inline-flex items-center gap-3 font-data text-sm font-bold tracking-widest uppercase px-10 py-4 rounded-full border-2 border-primary/20 text-primary hover:border-accent hover:text-accent transition-all duration-300"
                        >
                            Load More Articles
                            <span className="text-textdark/40">
                                ({filteredArticles.length - visibleCount} remaining)
                            </span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Insights;

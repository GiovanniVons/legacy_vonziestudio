import React, { useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Clock, Calendar } from 'lucide-react';
import SEO from '../../components/SEO';
import JournalBlockRenderer from '../../components/JournalBlockRenderer';
import journalArticles from '../../data/journal/remesa/index.json';

// Build a slug-keyed map for O(1) lookup
const articleMap = {};
journalArticles.forEach(article => {
    articleMap[article.slug] = article;
});

const JournalRemesaArticle = () => {
    const { slug } = useParams();
    const containerRef = useRef(null);
    const article = articleMap[slug];

    useEffect(() => {
        if (!article) return;
        window.scrollTo(0, 0);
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
    }, [slug, article]);

    if (!article) {
        return <Navigate to="/insights" replace />;
    }

    const displayDate = new Date(article.date + 'T00:00:00').toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric'
    });

    const schemaData = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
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
        "datePublished": article.date,
        "description": article.seoDescription || article.excerpt,
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://vonzie.studio/insights/build-journal/remesa/${article.slug}`
        }
    });

    return (
        <div ref={containerRef} className="pt-40 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title={article.seoTitle || `${article.title} | Remesa Build Journal`}
                description={article.seoDescription || article.excerpt}
                url={`https://vonzie.studio/insights/build-journal/remesa/${article.slug}`}
                schema={schemaData}
            />

            <div className="max-w-3xl mx-auto">
                <Link to="/insights" className="fade-up inline-flex items-center gap-2 text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-16 transition-colors">
                    <ArrowLeft size={16} /> Back to Insights
                </Link>

                <div className="fade-up mb-20">
                    <div className="flex flex-wrap items-center gap-6 mb-10">
                        <span className="font-data text-xs px-4 py-1.5 bg-accent/10 border border-accent/20 text-accent rounded-full uppercase font-bold tracking-widest">
                            {article.category}
                        </span>
                        <span className="font-data text-xs px-4 py-1.5 bg-primary/10 text-primary rounded-full uppercase font-bold tracking-widest">
                            Remesa Build Journal
                        </span>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Calendar size={14} /> {displayDate}
                        </div>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Clock size={14} /> {article.readTime} Min Read
                        </div>
                    </div>

                    <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary tracking-tight mb-10 leading-[1.1]">
                        {article.title}
                    </h1>

                    <p className="text-2xl md:text-3xl text-textdark/70 leading-relaxed font-light">
                        {article.excerpt}
                    </p>
                </div>

                <div className="fade-up">
                    <JournalBlockRenderer body={article.body} />
                </div>

                <div className="mt-32 pt-16 border-t border-primary/10 fade-up">
                    <div className="bg-textdark text-background rounded-[3rem] p-12 md:p-20 text-center shadow-2xl">
                        <h3 className="font-heading font-bold text-3xl md:text-5xl mb-6 tracking-tight text-white">Built for Restaurants</h3>
                        <p className="text-background/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                            Remesa is the reservation system we wished existed. No per-cover fees, no marketplace, no compromises.
                        </p>
                        <Link to="/contact" className="inline-flex items-center gap-3 bg-accent text-background px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-textdark transition-all duration-300 hover:-translate-y-1">
                            Get in Touch <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JournalRemesaArticle;

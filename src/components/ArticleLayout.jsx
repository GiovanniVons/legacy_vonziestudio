import React, { useEffect, useRef } from 'react';
import LangLink from './LangLink';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Clock, Calendar } from 'lucide-react';
import SEO from './SEO';
import { useLangOptional } from '../context/LanguageContext';
import { articleChrome } from '../data/copy/misc';

const ArticleLayout = ({ meta, header, summary, children, cta }) => {
    const { t } = useLangOptional();
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.fade-up', {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.1,
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const schemaData = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: meta.schemaHeadline || header.title,
        author: { '@type': 'Organization', name: 'Vonzie Studio' },
        publisher: {
            '@type': 'Organization',
            name: 'Vonzie Studio',
            logo: { '@type': 'ImageObject', url: 'https://vonzie.studio/vite.svg' },
        },
        datePublished: meta.schemaDate,
        description: meta.seoDescription,
        mainEntityOfPage: { '@type': 'WebPage', '@id': meta.seoUrl },
    });

    return (
        <div ref={containerRef} className="pt-40 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title={meta.seoTitle}
                description={meta.seoDescription}
                url={meta.seoUrl}
                keywords={meta.seoKeywords}
                schema={schemaData}
            />

            <div className="max-w-3xl mx-auto">
                <LangLink
                    to="/insights"
                    className="fade-up inline-flex items-center gap-2 text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-16 transition-colors"
                >
                    <ArrowLeft size={16} /> {t(articleChrome.backToInsights)}
                </LangLink>

                <div className="fade-up mb-20">
                    <div className="flex flex-wrap items-center gap-6 mb-10">
                        <span className="font-data text-xs px-4 py-1.5 bg-accent/10 border border-accent/20 text-accent rounded-full uppercase font-bold tracking-widest">
                            {header.category}
                        </span>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Calendar size={14} /> {header.date}
                        </div>
                        <div className="flex items-center gap-2 text-textdark/50 font-data text-xs tracking-widest uppercase">
                            <Clock size={14} /> {header.readTime}
                        </div>
                    </div>

                    <h1 className="font-heading font-bold text-4xl md:text-5xl text-primary tracking-tight mb-10 leading-[1.1]">
                        {header.title}
                    </h1>

                    <p className="text-2xl md:text-3xl text-textdark/70 leading-relaxed font-light">
                        {header.subtitle}
                    </p>
                </div>

                {/* AEO Executive Summary */}
                <div className="fade-up bg-primary/5 border-l-4 border-accent p-6 md:p-8 mb-16 rounded-r-3xl">
                    <strong className="font-data text-primary font-bold text-xs tracking-widest uppercase mb-3 block">
                        {t(articleChrome.executiveSummary)}
                    </strong>
                    <p className="text-textdark/80 text-lg m-0 leading-relaxed">{summary}</p>
                </div>

                {/* Article Content */}
                <article className="fade-up prose md:prose-xl prose-headings:font-heading prose-headings:font-bold prose-headings:text-primary prose-h2:text-4xl prose-h2:mt-20 prose-h2:mb-8 prose-h2:tracking-tight prose-p:text-textdark/80 prose-p:leading-loose prose-p:mb-8 prose-a:text-accent hover:prose-a:text-primary prose-strong:text-primary prose-li:text-textdark/80 max-w-none">
                    {children}
                </article>

                <div className="mt-32 pt-16 border-t border-primary/10 fade-up">
                    <div className="bg-textdark text-background rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(204,88,51,0.2),transparent_50%)] pointer-events-none" />
                        <h3 className="relative z-10 font-heading font-bold text-3xl md:text-5xl mb-6 tracking-tight text-white">
                            {cta.heading}
                        </h3>
                        <p className="relative z-10 text-background/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                            {cta.description}
                        </p>
                        <LangLink
                            to={cta.buttonTo}
                            className="relative z-10 inline-flex items-center gap-3 bg-accent text-background px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-textdark transition-all duration-300 hover:-translate-y-1"
                        >
                            {cta.buttonText} <ArrowRight size={20} />
                        </LangLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticleLayout;

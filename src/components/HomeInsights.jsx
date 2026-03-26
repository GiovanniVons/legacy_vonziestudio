import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BookOpen } from 'lucide-react';
import { allArticles } from '../data/articles';
import LangLink from './LangLink';
import { useLang } from '../context/LanguageContext';
import { homeInsights } from '../data/copy/home';

// Take the 3 most recent articles across all categories
const latestArticles = allArticles.slice(0, 3);

const HomeInsights = () => {
    const { t } = useLang();
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".home-insight-header",
                { y: 30, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%"
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    clearProps: "all"
                }
            );

            // Set initial state explicitly so there is no flash before triggering
            gsap.set(".home-insight-card", { y: 40, opacity: 0 });

            ScrollTrigger.batch(".home-insight-card", {
                onEnter: batch => gsap.to(batch,
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.1,
                        ease: "power3.out",
                        overwrite: true,
                        clearProps: "all"
                    }
                ),
                start: "top 90%",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 bg-background rounded-t-[4rem] relative z-20 border-t border-primary/5 -mt-10 overflow-hidden">
            {/* Soft background glow */}
            <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20 relative z-10">
                    <div className="max-w-2xl">
                        <span className="home-insight-header inline-block text-sm text-accent font-data tracking-widest uppercase mb-4 flex items-center gap-2">
                            <BookOpen size={16} /> {t(homeInsights.knowledgeBase)}
                        </span>
                        <h2 className="home-insight-header font-heading font-bold text-4xl md:text-6xl text-primary tracking-tight mb-4">
                            {t(homeInsights.heading)}
                        </h2>
                        <p className="home-insight-header text-lg text-textdark/70">
                            {t(homeInsights.subheading)}
                        </p>
                    </div>
                    <div className="home-insight-header shrink-0 pb-2">
                        <LangLink to="/insights" className="group inline-flex items-center gap-2 font-data text-xs uppercase tracking-widest font-bold text-primary hover:text-accent transition-colors">
                            {t(homeInsights.viewAllNotes)} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </LangLink>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    {latestArticles.map((article) => (
                        <LangLink
                            key={article.id}
                            to={article.linkTo}
                            className="home-insight-card group flex flex-col h-full p-8 md:p-10 rounded-[2.5rem] bg-primary/5 border border-primary/10 transition-[background-color,border-color,box-shadow] duration-300 hover:bg-white hover:border-accent/40 hover:shadow-xl"
                        >
                            <div className="flex flex-wrap items-center gap-2 mb-6">
                                <span className="font-data text-[10px] px-3 py-1 bg-accent border border-accent text-background rounded-full uppercase font-bold tracking-widest shadow-sm">
                                    {article.category}
                                </span>
                                {article.type === 'build-journal' && (
                                    <span className="font-data text-[10px] px-3 py-1 bg-primary/10 border border-primary/20 text-primary rounded-full uppercase font-bold tracking-widest">
                                        Remesa
                                    </span>
                                )}
                            </div>

                            <h3 className="font-heading font-bold text-2xl text-primary mb-4 group-hover:text-accent transition-colors leading-[1.1]">
                                {article.title}
                            </h3>

                            <p className="text-textdark/70 text-sm mb-8 flex-grow line-clamp-3">
                                {article.excerpt}
                            </p>

                            <div className="flex items-center gap-2 font-data text-xs font-bold tracking-widest uppercase text-primary group-hover:text-accent transition-colors mt-auto">
                                {t(homeInsights.readArticle)} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </LangLink>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HomeInsights;

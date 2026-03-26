import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import LangLink from './LangLink';
import { useLang } from '../context/LanguageContext';
import { caseStudies } from '../data/copy/home';

const projects = [
    {
        id: 'china-star-group',
        title: 'China Star Group',
        image: '/assets/projects/chinese.webp'
    },
    {
        id: 'olympiana-creamery',
        title: 'Olympiana Creamery',
        image: '/assets/projects/olympiana.webp'
    },
    {
        id: 'the-dog-house-bali',
        title: 'The Dog House Bali',
        image: '/assets/projects/doghousebali.webp'
    }
];

const HomeCaseStudies = () => {
    const { t } = useLang();
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header reveal
            if (headerRef.current) {
                gsap.from(headerRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 85%',
                    }
                });
            }

            // Staggered card reveals using direct refs
            const cards = cardsRef.current.filter(Boolean);
            if (cards.length) {
                cards.forEach((card, i) => {
                    gsap.from(card, {
                        y: 60,
                        opacity: 0,
                        duration: 0.9,
                        ease: 'power3.out',
                        delay: i * 0.12,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 88%',
                        }
                    });
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
                    <div>
                        <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">
                            {t(caseStudies.label)}
                        </span>
                        <h2 className="font-heading font-bold text-fluid-section text-primary tracking-tight">
                            {t(caseStudies.heading)}
                        </h2>
                    </div>
                    <LangLink to="/projects" className="group inline-flex items-center gap-2 font-data text-xs uppercase tracking-widest font-bold text-primary hover:text-accent transition-colors shrink-0">
                        {t(caseStudies.viewAllProjects)} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </LangLink>
                </div>

                {/* Cards */}
                <div className="flex flex-col gap-6">
                    {projects.map((project, i) => {
                        const copyProject = caseStudies.projects.find(p => p.id === project.id);
                        return (
                            <LangLink
                                key={project.id}
                                ref={el => cardsRef.current[i] = el}
                                to={`/projects/${project.id}`}
                                className="group relative block w-full rounded-[2rem] overflow-hidden border border-primary/10 hover:border-accent/30 transition-colors duration-500"
                            >
                                {/* Image */}
                                <div className="relative w-full aspect-video overflow-hidden border-b border-primary/10">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        width="1600"
                                        height="900"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                    />
                                </div>

                                {/* Content below image */}
                                <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-start md:justify-between gap-4 bg-background/50">
                                    <div>
                                        <span className="font-data text-[10px] px-3 py-1 border border-primary/20 text-primary rounded-full uppercase font-bold tracking-widest inline-block mb-3 md:mb-4">
                                            {copyProject ? t(copyProject.category) : ''}
                                        </span>
                                        <h3 className="font-heading font-bold text-2xl md:text-3xl text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                                            {project.title}
                                        </h3>
                                        <p className="font-sans text-primary/70 text-sm md:text-base max-w-lg break-words">
                                            {copyProject ? t(copyProject.description) : ''}
                                        </p>
                                    </div>
                                    <div className="font-data text-xs font-bold tracking-widest uppercase text-primary/80 group-hover:text-accent transition-colors flex items-center gap-2 shrink-0 md:mt-1">
                                        {t(caseStudies.viewStudy)} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </LangLink>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HomeCaseStudies;

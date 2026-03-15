import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const Projects = () => {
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
            gsap.set(".project-card", { y: 40, opacity: 0 });

            ScrollTrigger.batch(".project-card", {
                onEnter: batch => gsap.to(batch, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",
                    overwrite: true
                }),
                start: "top 85%",
                once: true
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const projects = [
        {
            id: 'china-star-group',
            title: 'China Star Group',
            client: 'China Star Group',
            category: 'Food & Hospitality / Multi-Brand',
            tier: 'Tier_02',
            description: 'A luxury brand platform for a 60+ location restaurant group, unifying four dining concepts under one commanding corporate identity with Yuan Dining.',
            image: '/assets/projects/chinese.webp'
        },
        {
            id: 'olympiana-creamery',
            title: 'Olympiana Creamery',
            client: 'Olympiana Creamery',
            category: 'Artisan Dairy / Food & Beverage',
            tier: 'Tier_02',
            description: 'A cinematic storytelling website for the only farmstead Greek cheese brand in the United States. Born in Boston, made on a solar-powered sheep farm in Greece.',
            image: '/assets/projects/olympiana.webp'
        },
        {
            id: 'remesa',
            title: 'Remesa',
            client: 'Vonzie Studio',
            category: 'Restaurant Reservation Platform',
            tier: 'Vonzie Manager',
            description: 'A full-stack reservation platform built for independent restaurants. No per-cover fees, no data hoarding, no locked-in contracts. Just elegant flow and intelligent CRM.',
            image: '/assets/projects/remesa-hero.webp'
        },
        {
            id: 'nagi-kitchen',
            title: 'Nagi Kitchen',
            client: 'Nagi Kitchen (凪)',
            category: 'Hospitality / Japanese Fusion',
            tier: 'Tier_01',
            description: 'Minimalist "Digital Zen" architecture that elegantly organizes a diverse cafe footprint into a frictionless, high-converting mobile reservation system.',
            image: '/assets/projects/Nagi Kitchen.webp'
        },
        {
            id: 'plaza-de-vogel',
            title: 'Plaza de Vogel',
            client: 'Plaza de Vogel',
            category: 'Family Restaurant & Cafeteria',
            tier: 'Tier_02',
            description: 'A robust dual-purpose platform balancing online ordering velocity with relaxed dining reservations, managed entirely by a custom Webflow architecture.',
            image: '/assets/plaza de vogel.avif'
        },
        {
            id: 'the-big-meat-bali',
            title: 'The Big Meat',
            client: 'The Big Meat Bali',
            category: 'Premium Butchery & Steakhouse',
            tier: 'Tier_01',
            description: 'A "0% Vegan" fast-loading digital storefront managing high-traffic reservations and butchery operations for a highly specialized small-concept venue.',
            image: '/assets/projects/bigmeat.webp'
        },
        {
            id: 'pigstone-taphouse',
            title: 'Pigstone Taphouse',
            client: 'Pigstone Taphouse',
            category: 'Hospitality / Craft Brewery',
            tier: 'Tier_01',
            description: 'A multi-concept venue in Kedungu featuring craft beers, authentic Italian cuisine, and a unique lifestyle hub combining a skate bowl and live music.',
            image: '/assets/projects/pigstone.webp'
        },
        {
            id: 'the-dog-house-bali',
            title: 'The Dog House Bali',
            client: 'The Dog House Cafe',
            category: 'Food & Beverage',
            tier: 'Tier_01',
            description: 'A "Conscious Cafe" in Canggu requiring a digital platform to bridge premium free-range dining with a philanthropic mission.',
            image: '/assets/projects/doghousebali.webp'
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title="Vonzie Studio Case Studies & Featured Work"
                description="Explore our latest digital architecture builds. See how we help premium restaurants, cafes, and hospitality groups capture more reservations online."
            />
            <div className="max-w-6xl mx-auto">
                <div className="mb-20">
                    <span className="fade-up inline-block text-sm text-accent font-data tracking-widest uppercase mb-4">
                        Case Studies
                    </span>
                    <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-6">
                        Featured Projects
                    </h1>
                    <p className="fade-up text-xl text-textdark/70 max-w-2xl">
                        A selection of digital instruments built exclusively for ambitious hospitality brands.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <Link
                            key={project.id}
                            to={`/projects/${project.id}`}
                            className={`project-card group flex flex-col h-full relative overflow-hidden rounded-[3rem] bg-background border border-primary/20 shadow-sm transition-colors duration-300 hover:shadow-2xl hover:border-accent/40 ${index === 0 ? 'md:col-span-2' : ''}`}
                        >
                            <div className="relative w-full shrink-0 overflow-hidden aspect-video">
                                <div className="absolute inset-0 bg-primary/20 z-20 group-hover:bg-transparent transition-colors duration-500" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    width="1600"
                                    height="900"
                                    loading={index === 0 ? "eager" : "lazy"}
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 relative z-10"
                                />
                            </div>

                            <div className="p-8 md:p-10 flex flex-col md:flex-row justify-between flex-grow items-start md:items-end gap-6">
                                <div>
                                    <div className="flex flex-wrap items-center gap-3 mb-4">
                                        <span className="font-data text-xs px-3 py-1 bg-accent border border-accent text-background rounded-full uppercase font-bold tracking-widest shadow-sm">
                                            {project.tier}
                                        </span>
                                        <span className="font-data text-xs px-3 py-1 bg-primary/10 text-primary rounded-full uppercase font-bold tracking-widest">
                                            {project.category}
                                        </span>
                                    </div>
                                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-3 group-hover:text-accent transition-colors">
                                        {project.title}
                                    </h2>
                                    <p className="text-textdark/70 text-lg max-w-xl line-clamp-2">
                                        {project.description}
                                    </p>
                                </div>
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-background transition-colors">
                                        <ArrowRight size={20} className="group-hover:-rotate-45 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;

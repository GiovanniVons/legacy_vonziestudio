import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';
import membershipBg from '../assets/images/membership-bg.jpg';

gsap.registerPlugin(ScrollTrigger);

const MembershipContext = () => {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Main content fade in
            gsap.from(contentRef.current, {
                opacity: 0,
                y: 20,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 85%',
                }
            });

            // Staggered cards
            gsap.from(cardsRef.current, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: cardsRef.current[0],
                    start: 'top 95%',
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const features = [
        {
            icon: <ArrowUpRight size={24} className="text-background" />,
            title: "Higher ROI",
            description: "Continuous optimization ensures your website actively converts visitors into loyal guests."
        },
        {
            icon: <ShieldCheck size={24} className="text-background" />,
            title: "Full Website Management",
            description: "We handle the technical ecosystem, security, and updates, so you can focus on the restaurant."
        },
        {
            icon: <Zap size={24} className="text-background" />,
            title: "Always Up-to-Date",
            description: "Stay ahead of rapid shifts in AI, local search algorithms, and user expectations."
        }
    ];

    return (
        <section
            ref={sectionRef}
            className="w-full my-24 md:my-32 py-24 md:py-32 relative overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${membershipBg})` }}
        >
            {/* Dark Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-textdark/95 via-textdark/70 to-transparent z-0"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

                {/* Header Content */}
                <div ref={contentRef} className="max-w-3xl mb-16 md:mb-24 mt-32 md:mt-48">
                    <p className="font-data text-xs md:text-sm font-bold tracking-widest text-primary/60 uppercase mb-4">
                        The Model
                    </p>
                    <h2 className="font-heading font-bold text-4xl md:text-6xl text-background tracking-tighter leading-none mb-8">
                        Why a <span className="font-drama italic text-accent font-normal px-2">Membership?</span>
                    </h2>
                    <p className="font-sans text-background/80 text-lg md:text-xl leading-relaxed font-light">
                        Building the foundation of the website is just the start. The real value comes from gathering data over time and making calculated iterations based on that data.
                        <br /><br />
                        Our membership model ensures your digital presence adapts alongside fast-moving changes in AI, search, and local findability. We get to know your users over time, and based on their behavior, we make informed decisions to maximize your ROI.
                    </p>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            ref={el => cardsRef.current[index] = el}
                            className="bg-background/10 border border-background/20 backdrop-blur-sm rounded-2xl p-8 hover:bg-background/20 hover:border-accent/40 transition-all duration-500 group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent transition-all duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="font-sans font-medium text-xl text-background mb-3">
                                {feature.title}
                            </h3>
                            <p className="font-sans text-background/70 leading-relaxed font-light text-sm md:text-base">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default MembershipContext;

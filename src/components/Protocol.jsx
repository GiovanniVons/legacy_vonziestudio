import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Protocol = () => {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Stacking logic
            cardsRef.current.forEach((card, index) => {
                if (index === cardsRef.current.length - 1) return; // Don't scale the last one

                gsap.to(card, {
                    scale: 0.9,
                    opacity: 0.5,
                    filter: "blur(20px)",
                    scrollTrigger: {
                        trigger: cardsRef.current[index + 1],
                        start: "top center",
                        end: "top top",
                        scrub: true,
                    }
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const addToRefs = el => {
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el);
        }
    };

    const protocols = [
        {
            step: "01",
            title: "The Diagnostic Intake",
            desc: "Instant requirement capture via automated protocol. No human bottleneck.",
            timeline: "[~15 minutes]",
            graphic: (
                <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_10s_linear_infinite] opacity-80">
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="4 8" />
                    <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" fill="none" />
                    <path d="M50 20 L50 80 M20 50 L80 50" stroke="currentColor" strokeWidth="0.5" className="text-accent" />
                    <circle cx="50" cy="50" r="2" fill="currentColor" className="text-accent" />
                </svg>
            )
        },
        {
            step: "02",
            title: "The Architecture Build",
            desc: "One day assembly using a precisely crafted system to build your restaurant website architecture.",
            timeline: "[~24 hours]",
            graphic: (
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                    <div className="grid grid-cols-5 gap-2 opacity-50">
                        {Array.from({ length: 25 }).map((_, i) => (
                            <div key={i} className="w-2 h-2 rounded-full bg-current" />
                        ))}
                    </div>
                    <div className="absolute top-0 left-0 h-full w-[2px] bg-accent/80 shadow-[0_0_15px_rgba(204,88,51,0.8)] animate-[scan_2s_ease-in-out_infinite_alternate]" />
                    <style>{`
            @keyframes scan {
              0% { transform: translateX(0); }
              100% { transform: translateX(10rem); }
            }
          `}</style>
                </div>
            )
        },
        {
            step: "03",
            title: "The Final Optimization",
            desc: "Measure, optimize performance and enhance local findability.",
            timeline: "[Ongoing]",
            graphic: (
                <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <path
                        d="M0 50 L30 50 L40 20 L50 80 L60 35 L70 50 L100 50"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        className="text-accent"
                        strokeDasharray="200"
                        strokeDashoffset="200"
                    >
                        <animate attributeName="stroke-dashoffset" values="200;0;200" dur="3s" repeatCount="indefinite" />
                    </path>
                </svg>
            )
        }
    ];

    return (
        <section id="protocol" ref={containerRef} className="relative w-full bg-background pt-32 pb-64">
            <div className="max-w-7xl mx-auto px-6 mb-24 md:text-center md:flex md:flex-col md:items-center">
                <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-primary tracking-tight max-w-4xl">
                    Restaurant website architecture <span className="font-data text-accent text-lg md:text-2xl align-top">[_protocols]</span>
                </h2>
            </div>

            <div className="relative flex flex-col items-center">
                {protocols.map((proto, i) => (
                    <div
                        key={i}
                        ref={addToRefs}
                        className="sticky top-10 md:top-20 w-[92%] max-w-6xl min-h-[70vh] md:min-h-[80vh] h-auto py-12 md:py-16 px-8 md:px-16 bg-textdark text-background rounded-[2rem] mb-8 flex flex-col md:flex-row items-center border border-primary/20 shadow-2xl origin-top transition-colors"
                        style={{ zIndex: i }}
                    >
                        {/* Left Content */}
                        <div className="w-full md:w-1/2 flex flex-col justify-center">
                            <span className="font-data text-accent font-bold text-sm tracking-widest mb-6 block">
                                [PROTOCOL_{proto.step}]
                            </span>
                            <h3 className="font-heading font-bold text-4xl md:text-5xl mb-6">
                                {proto.title}
                            </h3>
                            <p className="font-sans text-background/60 text-lg md:text-xl max-w-sm">
                                {proto.desc}
                            </p>
                            <span className="font-data text-accent/60 text-sm tracking-widest mt-4 block">
                                {proto.timeline}
                            </span>
                        </div>

                        {/* Right Graphic area */}
                        <div className="w-full md:w-1/2 flex items-center justify-center py-8 md:py-0 mt-8 md:mt-0 relative">
                            <div className="w-full max-w-[280px] aspect-square rounded-full border border-background/10 bg-background/5 relative flex items-center justify-center p-12 overflow-hidden shadow-inner">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.1),transparent_70%)]" />
                                {proto.graphic}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Protocol;

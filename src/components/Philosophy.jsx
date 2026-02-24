import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleNetwork from './ParticleNetwork';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
    const containerRef = useRef(null);
    const bgRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Background Parallax
            gsap.to(bgRef.current, {
                y: '20%',
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                }
            });

            // Split text equivalent reveal
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 60%',
                }
            });

            tl.from(text1Ref.current, {
                y: 40, opacity: 0, duration: 1, ease: 'power3.out'
            })
                .from(text2Ref.current, {
                    y: 60, opacity: 0, duration: 1.2, ease: 'power3.out'
                }, "-=0.6");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="philosophy"
            ref={containerRef}
            className="relative w-full py-40 overflow-hidden bg-textdark flex items-center justify-center min-h-[80vh]"
        >
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.06),transparent_80%)] mix-blend-screen" />

            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-auto">
                <ParticleNetwork />
            </div>

            <div className="relative z-20 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center pointer-events-none">
                <p
                    ref={text1Ref}
                    className="font-sans text-background/60 text-xl md:text-3xl mb-12 max-w-3xl leading-relaxed"
                >
                    Most agencies focus on: <span className="text-background border-b border-primary border-dashed pb-1">bloated timelines and generic templates.</span>
                </p>

                <h2
                    ref={text2Ref}
                    className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-background tracking-tight leading-none flex flex-col md:flex-row items-center gap-4 md:gap-6"
                >
                    <span>We focus on:</span>
                    <span className="font-drama italic text-accent font-normal px-2 mt-4 md:mt-0">Precision.</span>
                </h2>
            </div>
        </section>
    );
};

export default Philosophy;

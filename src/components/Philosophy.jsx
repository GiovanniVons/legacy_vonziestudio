import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
            <div
                ref={bgRef}
                className="absolute inset-0 z-0 h-[120%] w-full bg-cover bg-center bg-no-repeat opacity-10"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1517480546955-4e0d9b4be439?auto=format&fit=crop&q=80&w=2940&ixlib=rb-4.0.3")'
                }}
            />

            <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
                <p
                    ref={text1Ref}
                    className="font-sans text-background/60 text-xl md:text-2xl mb-8 max-w-2xl"
                >
                    Most agencies focus on: <span className="text-background border-b border-primary border-dashed pb-1">bloated timelines and generic templates.</span>
                </p>

                <h2
                    ref={text2Ref}
                    className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-background tracking-tight leading-tight flex flex-col md:flex-row items-center gap-4"
                >
                    <span>We focus on:</span>
                    <span className="font-drama italic text-accent font-normal px-2">Precision.</span>
                </h2>
            </div>
        </section>
    );
};

export default Philosophy;

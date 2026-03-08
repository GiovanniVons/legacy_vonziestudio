import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleNetwork from './ParticleNetwork';

gsap.registerPlugin(ScrollTrigger);

const phrases = [
    { title: "Results", text: "Measure and iterate" },
    { title: "Guests", text: "User experience and storytelling" },
    { title: "Architecture", text: "Strong foundations and scalability" },
    { title: "Pricing", text: "Extreme value and transparency" }
];

const TypewriterEffect = () => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[index];
        const fullLength = currentPhrase.title.length + currentPhrase.text.length;

        if (subIndex === fullLength && !isDeleting) {
            const timeout = setTimeout(() => setIsDeleting(true), 2500);
            return () => clearTimeout(timeout);
        }

        if (subIndex === 0 && isDeleting) {
            setIsDeleting(false);
            setIndex((prev) => (prev + 1) % phrases.length);
            return;
        }

        const typingSpeed = isDeleting ? 20 : 50;

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
        }, typingSpeed + (Math.random() * 20));

        return () => clearTimeout(timeout);
    }, [subIndex, index, isDeleting]);

    const currentPhrase = phrases[index];
    const fullString = currentPhrase.title + currentPhrase.text;
    const currentString = fullString.substring(0, subIndex);

    let titlePart = "";
    let textPart = "";

    if (currentString.length <= currentPhrase.title.length) {
        titlePart = currentString;
    } else {
        titlePart = currentPhrase.title;
        textPart = currentString.substring(currentPhrase.title.length);
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[180px] md:min-h-[200px] w-full mt-2 md:mt-4">
            {/* Line 1: The Word */}
            <div className="min-h-[60px] md:min-h-[80px] flex items-center justify-center w-full">
                <span className="font-data text-2xl md:text-4xl lg:text-5xl text-accent tracking-widest uppercase px-2 transition-all duration-300">
                    {titlePart.length > 0 ? `[ ${titlePart} ]` : '[ ]'}
                    {textPart.length === 0 && <span className="inline-block w-1.5 h-[0.8em] bg-accent animate-pulse ml-2 align-middle translate-y-[-2px] opacity-80"></span>}
                </span>
            </div>

            {/* Line 2: The Context */}
            <div className="min-h-[60px] md:min-h-[80px] flex items-center justify-center w-full mt-2 md:mt-4">
                <span className="font-data text-xs md:text-sm tracking-widest uppercase text-background/80 max-w-2xl text-center transition-all duration-300">
                    {textPart}
                    {textPart.length > 0 && <span className="inline-block w-1.5 h-[0.8em] bg-accent animate-pulse ml-2 align-middle translate-y-[-2px] opacity-80"></span>}
                </span>
            </div>
        </div>
    );
};

const Philosophy = () => {
    const containerRef = useRef(null);
    const bgRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!containerRef.current || !bgRef.current || !text1Ref.current || !text2Ref.current) return;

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
            <div ref={bgRef} className="absolute inset-x-0 -top-[25%] h-[150%] z-0 bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.08),rgba(204,88,51,0.02)_60%,transparent_100%)]" />

            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-auto">
                <ParticleNetwork />
            </div>

            <div className="relative z-20 w-full max-w-6xl mx-auto px-6 text-center flex flex-col items-center pointer-events-none">
                <p
                    ref={text1Ref}
                    className="font-sans text-background/60 text-xl md:text-2xl lg:text-3xl mb-16 max-w-4xl leading-relaxed"
                >
                    Most agencies focus on:<br aria-hidden="true" className="hidden md:block" />
                    <span className="text-background border-b border-primary/30 border-dashed pb-1 md:ml-2">
                        bloated timelines, generic templates and pricing structures from the middle ages.
                    </span>
                </p>

                <div
                    ref={text2Ref}
                    className="flex flex-col items-center justify-center w-full mt-4"
                >
                    <h2 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-background tracking-tight leading-none text-center">
                        Our focus:
                    </h2>
                    <TypewriterEffect />
                </div>
            </div>
        </section>
    );
};

export default Philosophy;

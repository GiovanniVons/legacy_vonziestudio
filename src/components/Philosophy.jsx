import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleNetwork from './ParticleNetwork';
import { useLang } from '../context/LanguageContext';
import { vision } from '../data/copy/home';

const Philosophy = () => {
    const { t } = useLang();
    const containerRef = useRef(null);
    const bgRef = useRef(null);
    const labelRef = useRef(null);
    const headingRef = useRef(null);
    const parasRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!containerRef.current || !bgRef.current) return;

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

            // Staggered reveal
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 60%',
                }
            });

            if (labelRef.current) {
                tl.from(labelRef.current, {
                    y: 20, opacity: 0, duration: 0.6, ease: 'power3.out'
                });
            }
            if (headingRef.current) {
                tl.from(headingRef.current, {
                    y: 40, opacity: 0, duration: 1, ease: 'power3.out'
                }, '-=0.3');
            }
            parasRef.current.filter(Boolean).forEach((el) => {
                tl.from(el, {
                    y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
                }, '-=0.4');
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="vision"
            ref={containerRef}
            className="relative w-full py-40 overflow-hidden bg-textdark flex items-center justify-center min-h-[80vh]"
        >
            <div ref={bgRef} className="absolute inset-x-0 -top-[25%] h-[150%] z-0 bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.08),rgba(204,88,51,0.02)_60%,transparent_100%)]" />

            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-auto">
                <ParticleNetwork />
            </div>

            <div className="relative z-20 w-full max-w-3xl mx-auto px-6 text-center flex flex-col items-center">
                <p
                    ref={labelRef}
                    className="font-data text-xs md:text-sm font-bold tracking-widest text-background/60 uppercase mb-8"
                >
                    {t(vision.label)}
                </p>

                <h2
                    ref={headingRef}
                    className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-background tracking-tight leading-[1.1] mb-16"
                >
                    {t(vision.heading)}
                </h2>

                <div className="flex flex-col gap-8 max-w-2xl">
                    {vision.paragraphs.map((para, i) => (
                        <p
                            key={i}
                            ref={el => parasRef.current[i] = el}
                            className="font-sans text-background/70 text-lg md:text-xl leading-relaxed font-light"
                        >
                            {t(para)}
                        </p>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Philosophy;

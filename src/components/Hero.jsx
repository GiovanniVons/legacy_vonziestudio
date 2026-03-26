import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import LangLink from './LangLink';
import { useLang } from '../context/LanguageContext';
import { hero } from '../data/copy/home';

const Hero = () => {
    const { t } = useLang();
    const containerRef = useRef(null);
    const bgRef = useRef(null);
    const textRef1 = useRef(null);
    const textRef2 = useRef(null);
    const btnRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!textRef1.current || !textRef2.current || !btnRef.current) return;

            // Set initial state so elements are hidden before timeline starts (prevents flash)
            gsap.set(textRef1.current, { y: 30, opacity: 0 });
            gsap.set(textRef2.current, { y: 40, opacity: 0 });
            gsap.set(btnRef.current, { y: 24, opacity: 0 });

            const tl = gsap.timeline({ delay: 0.2 });
            tl.to(textRef1.current, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' })
              .to(textRef2.current, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.4')
              .to(btnRef.current, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.3');

            // Scroll zoom-out effect on hero background
            if (bgRef.current) {
                gsap.to(bgRef.current, {
                    scale: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    }
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-[100dvh] overflow-hidden flex items-end">
            {/* Background Image - Dark Forest / Laboratory vibe */}
            <picture>
                <source srcSet="/assets/vonzie-home-hero.webp" type="image/webp" />
                <img
                    ref={bgRef}
                    src="/assets/vonzie-home-hero.jpg"
                    alt={t(hero.heroAlt)}
                    fetchpriority="high"
                    decoding="async"
                    width="1920"
                    height="1072"
                    className="absolute inset-0 z-0 h-full w-full object-cover object-center scale-105"
                />
            </picture>

            {/* Heavy primary-to-black gradient overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-textdark via-primary/80 to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-textdark via-transparent to-transparent opacity-90" />

            {/* Content pulled to bottom-left third */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-24 md:pb-32 flex flex-col items-start justify-end h-full">
                <div className="max-w-3xl">
                    <h1 className="text-background flex flex-col gap-2">
                        <span
                            ref={textRef1}
                            className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl tracking-tight opacity-0"
                        >
                            {t(hero.headlinePart1)}
                        </span>
                        <span
                            ref={textRef2}
                            className="font-drama italic text-fluid-display leading-[0.85] md:leading-[0.75] pr-4 opacity-0"
                        >
                            {t(hero.headlinePart2)}
                        </span>
                    </h1>

                    <div ref={btnRef} className="mt-12 inline-block lg:ml-8 opacity-0">
                        <LangLink to="/builder" className="magnetic-button bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium text-lg inline-flex items-center gap-2 group">
                            <span className="relative z-10">{t(hero.cta)}</span>
                            <span className="hover-bg bg-white/20"></span>
                        </LangLink>
                        <p className="mt-6 font-data text-background/60 text-sm max-w-md leading-relaxed">
                            {t(hero.tagline)}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

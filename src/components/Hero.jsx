import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
    const containerRef = useRef(null);
    const textRef1 = useRef(null);
    const textRef2 = useRef(null);
    const btnRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from([textRef1.current, textRef2.current, btnRef.current], {
                y: 40,
                opacity: 0,
                duration: 1.2,
                stagger: 0.15,
                ease: 'power3.out',
                delay: 0.2
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-[100dvh] overflow-hidden flex items-end">
            {/* Background Image - Dark Forest / Laboratory vibe */}
            <div
                className="absolute inset-0 z-0 h-full w-full bg-cover bg-center bg-no-repeat scale-105"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=2674&ixlib=rb-4.0.3")' // Dark forest path
                }}
            />

            {/* Heavy primary-to-black gradient overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-textdark via-primary/80 to-transparent mix-blend-multiply" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-textdark via-transparent to-transparent opacity-90" />

            {/* Content pulled to bottom-left third */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-24 md:pb-32 flex flex-col items-start justify-end h-full">
                <div className="max-w-3xl">
                    <h1 className="text-background flex flex-col gap-2">
                        <span
                            ref={textRef1}
                            className="font-heading font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight"
                        >
                            Your restaurant website is the
                        </span>
                        <span
                            ref={textRef2}
                            className="font-drama italic text-6xl md:text-8xl lg:text-[9rem] leading-none pr-4"
                        >
                            Instrument to more guests.
                        </span>
                    </h1>

                    <div ref={btnRef} className="mt-12">
                        <button className="magnetic-button bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center gap-2 group">
                            <span className="relative z-10">Request a project</span>
                            <span className="hover-bg bg-white/20"></span>
                        </button>
                        <p className="mt-6 font-data text-background/60 text-sm max-w-md leading-relaxed">
                            Vonzie Studio — building websites exclusively for restaurants.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

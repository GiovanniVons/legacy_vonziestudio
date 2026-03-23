import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Diagnostic Shuffler Component
const DiagnosticShuffler = () => {
    const [cards, setCards] = useState([
        { id: 1, label: 'Intake form', desc: 'Capture requirements' },
        { id: 2, label: 'Scope definition', desc: 'Outline deliverables' },
        { id: 3, label: 'Auto-proposal', desc: 'Secure agreement' },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards((prev) => {
                const newCards = [...prev];
                const last = newCards.pop();
                newCards.unshift(last);
                return newCards;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-48 relative flex items-center justify-center mb-6 mt-4 perspective-[1000px]">
            {cards.map((card, index) => {
                const isFront = index === 0;
                const isMiddle = index === 1;

                return (
                    <div
                        key={card.id}
                        className="absolute w-full max-w-[240px] bg-background border border-primary/20 rounded-xl p-4 shadow-xl flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                        style={{
                            transform: `translateY(${index * 12}px) scale(${1 - index * 0.05})`,
                            zIndex: 10 - index,
                            opacity: 1 - index * 0.3,
                        }}
                    >
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                            <div className="w-3 h-3 rounded-full bg-accent" />
                        </div>
                        <p className="font-data text-xs text-primary font-bold mb-1">{card.label}</p>
                        <p className="font-sans text-[10px] text-textdark/50">{card.desc}</p>
                    </div>
                );
            })}
        </div>
    );
};

// Telemetry Typewriter Component
const TelemetryTypewriter = () => {
    const [text, setText] = useState('');
    const [cursorVisible, setCursorVisible] = useState(true);
    const messages = [
        "Initializing Restaurant Build...",
        "Compiling Menu components...",
        "Optimizing Reservation Module...",
        "Deploying to production...",
        "Build complete. Elapsed: 1 week."
    ];

    useEffect(() => {
        let currentMsgIdx = 0;
        let currentCharIdx = 0;
        let isDeleting = false;
        let typingTimeout;

        const type = () => {
            const currentMsg = messages[currentMsgIdx];

            if (!isDeleting && currentCharIdx <= currentMsg.length) {
                setText(currentMsg.substring(0, currentCharIdx));
                currentCharIdx++;
                typingTimeout = setTimeout(type, 50 + Math.random() * 50);
            } else if (isDeleting && currentCharIdx >= 0) {
                setText(currentMsg.substring(0, currentCharIdx));
                currentCharIdx--;
                typingTimeout = setTimeout(type, 30);
            } else if (!isDeleting && currentCharIdx > currentMsg.length) {
                isDeleting = true;
                typingTimeout = setTimeout(type, 2000);
            } else if (isDeleting && currentCharIdx < 0) {
                isDeleting = false;
                currentMsgIdx = (currentMsgIdx + 1) % messages.length;
                typingTimeout = setTimeout(type, 500);
            }
        };

        type();

        const cursorInterval = setInterval(() => setCursorVisible(v => !v), 500);

        return () => {
            clearTimeout(typingTimeout);
            clearInterval(cursorInterval);
        };
    }, []);

    return (
        <div className="h-48 bg-textdark rounded-xl p-4 mb-6 relative overflow-hidden flex flex-col justify-end">
            <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="font-data text-[10px] text-accent font-bold tracking-widest uppercase">Live Feed</span>
            </div>
            <p className="font-data text-sm text-background mt-8 leading-tight">
                <span className="text-primary/60 mr-2">$</span>
                {text}
                <span className={`inline-block w-2.5 h-[1em] bg-accent ml-1 translate-y-1 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`} />
            </p>
        </div>
    );
};

// Reactor Core Visualizer Component
const ReactorCoreVisualizer = () => {
    const coreRef = useRef(null);
    const ring1Ref = useRef(null);
    const ring2Ref = useRef(null);
    const ring3Ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!ring1Ref.current || !ring2Ref.current || !ring3Ref.current || !coreRef.current) return;

            // Spin rings
            gsap.to(ring1Ref.current, { rotation: 360, duration: 4, repeat: -1, ease: 'linear', transformOrigin: "50% 50%" });
            gsap.to(ring2Ref.current, { rotation: -360, duration: 8, repeat: -1, ease: 'linear', transformOrigin: "50% 50%" });
            gsap.to(ring3Ref.current, { rotation: 360, duration: 15, repeat: -1, ease: 'linear', transformOrigin: "50% 50%" });

            // Pulse core
            gsap.to(coreRef.current, {
                scale: 1.2,
                opacity: 0.8,
                duration: 0.5,
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut'
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="h-48 relative mb-6 flex items-center justify-center overflow-hidden">
            <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-background border border-primary/10 px-2 py-1 xl:px-3 xl:py-1.5 rounded-full shadow-sm z-20">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent animate-pulse" />
                <span className="font-data text-[8px] md:text-[10px] tracking-widest text-primary uppercase font-bold">110% Overclocked</span>
            </div>

            {/* Reactor Core */}
            <div className="relative w-32 h-32 flex items-center justify-center">

                {/* Outer Ring */}
                <svg ref={ring3Ref} className="absolute inset-0 w-full h-full text-primary/20" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
                </svg>

                {/* Middle Ring */}
                <svg ref={ring2Ref} className="absolute inset-2 w-28 h-28 text-primary/40" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="15 10 5 10" />
                </svg>

                {/* Inner Ring */}
                <svg ref={ring1Ref} className="absolute inset-6 w-20 h-20 text-accent/80" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="20 15" />
                </svg>

                {/* Core Center Pulse */}
                <div
                    ref={coreRef}
                    className="absolute w-5 h-5 bg-accent rounded-full shadow-[0_0_20px_rgba(204,88,51,0.9)]"
                />

                {/* Crosshairs */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <div className="w-[140%] h-[1px] bg-primary" />
                    <div className="absolute h-[140%] w-[1px] bg-primary" />
                </div>
            </div>
        </div>
    );
};

const Features = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.features-heading', {
                y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
                scrollTrigger: { trigger: '.features-heading', start: 'top 80%', once: true }
            });
            gsap.from('.features-card', {
                y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
                scrollTrigger: { trigger: '.features-grid', start: 'top 80%', once: true }
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="features" className="py-32 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="features-heading mb-20 md:text-center md:mx-auto md:flex md:flex-col md:items-center">
                    <h2 className="font-heading font-bold text-fluid-section text-primary tracking-tight leading-[1.1] mb-4 md:max-w-3xl">
                        The era of faster and better without compromise has arrived.
                    </h2>
                    <p className="font-data text-textdark/60 max-w-xl leading-relaxed md:max-w-2xl">
                        7 Years of web design experience refined into a process that delivers in days, not months.
                    </p>
                </div>

                <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="features-card bg-white/50 backdrop-blur-sm border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col justify-end group hover:border-accent/40 transition-colors duration-500">
                        <DiagnosticShuffler />
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Minutes, not months</h3>
                        <p className="font-sans text-sm text-textdark/70">
                            Project request in minutes. We bypass the bloated agency red tape to capture requirements instantly and efficiently.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="features-card bg-white/50 backdrop-blur-sm border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col justify-end group hover:border-accent/40 transition-colors duration-500">
                        <TelemetryTypewriter />
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Built in 1 week</h3>
                        <p className="font-sans text-sm text-textdark/70">
                            Website built within a week. Our monitoring system tracks the build process, accelerating your go-to-market.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="features-card bg-white/50 backdrop-blur-sm border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col justify-end group hover:border-accent/40 transition-colors duration-500">
                        <ReactorCoreVisualizer />
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Harder. Better.</h3>
                        <p className="font-sans text-sm text-textdark/70">
                            Faster, stronger is what we do. Our automated protocol schedulers optimize every interaction to maximize conversions.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;

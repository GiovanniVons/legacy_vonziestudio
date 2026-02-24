import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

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
                        className="absolute w-full max-w-[240px] bg-background border border-primary/20 rounded-2xl p-4 shadow-xl flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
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
        "Build complete. Elapsed: 24h."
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
        <div className="h-48 bg-textdark rounded-2xl p-4 mb-6 relative overflow-hidden flex flex-col justify-end">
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

// Cursor Protocol Scheduler Component
const CursorProtocolScheduler = () => {
    const cursorRef = useRef(null);
    const cellRef = useRef(null);
    const btnRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            // Cursor enters
            tl.to(cursorRef.current, { x: 40, y: 40, opacity: 1, duration: 0.8, ease: 'power2.inOut' })
                // Moves to Wednesday
                .to(cursorRef.current, { x: 140, y: 80, duration: 1, ease: 'power2.inOut' })
                // Click press on cell
                .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
                .to(cellRef.current, { backgroundColor: '#CC5833', color: '#F2F0E9', duration: 0.2 }, "-=0.2")
                // Move to save button
                .to(cursorRef.current, { x: 90, y: 150, duration: 0.8, ease: 'power2.inOut' })
                // Click press on button
                .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
                .to(btnRef.current, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }, "-=0.2")
                // Fade out
                .to(cursorRef.current, { opacity: 0, y: "+=20", duration: 0.4 })
                // Reset cell for next sequence
                .to(cellRef.current, { backgroundColor: 'transparent', color: '#2E4036', duration: 0.4 }, "-=0.4");
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="h-48 relative mb-6 pt-4 flex flex-col items-center">
            <div className="grid grid-cols-7 gap-1 w-full max-w-[200px] mb-6 relative">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                    <div
                        key={i}
                        ref={i === 3 ? cellRef : null}
                        className={`
              w-6 h-6 rounded-md flex items-center justify-center font-data text-xs
              ${i === 3 ? 'text-primary' : 'text-textdark/40'}
            `}
                    >
                        {day}
                    </div>
                ))}
            </div>

            <div
                ref={btnRef}
                className="px-4 py-1.5 rounded-full border border-primary/20 font-data text-xs text-primary"
            >
                Optimize Schedule
            </div>

            {/* Animated SVG Cursor */}
            <svg
                ref={cursorRef}
                className="absolute top-0 left-0 w-6 h-6 opacity-0 z-10 drop-shadow-md text-textdark"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ transformOrigin: 'top left' }}
            >
                <path d="M4 2v20l5.83-5.83L14 22l3-3-4.17-5.83H20L4 2z" stroke="white" strokeWidth="1" />
            </svg>
        </div>
    );
};

const Features = () => {
    return (
        <section id="features" className="py-32 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <h2 className="font-heading font-bold text-4xl md:text-5xl text-primary tracking-tight mb-4">
                        Integrated Application Ecosystem
                    </h2>
                    <p className="font-data text-textdark/60 max-w-xl leading-relaxed">
                        Our deliverables natively embed proprietary modules to replace costly third-party subscriptions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white/50 backdrop-blur-sm border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col justify-end group hover:border-accent/40 transition-colors duration-500">
                        <DiagnosticShuffler />
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Minutes, not months</h3>
                        <p className="font-sans text-sm text-textdark/70">
                            Project request in minutes. We bypass the bloated agency red tape to capture requirements instantly and efficiently.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white/50 backdrop-blur-sm border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col justify-end group hover:border-accent/40 transition-colors duration-500">
                        <TelemetryTypewriter />
                        <h3 className="font-heading font-bold text-2xl text-primary mb-2">Build in 1 day</h3>
                        <p className="font-sans text-sm text-textdark/70">
                            Website built in a single day. Our telemetry system monitors the build pipeline, accelerating your go-to-market.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white/50 backdrop-blur-sm border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col justify-end group hover:border-accent/40 transition-colors duration-500">
                        <CursorProtocolScheduler />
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

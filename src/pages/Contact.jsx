import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Instagram, Linkedin, ArrowRight, Check } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';

const Contact = () => {
    const containerRef = useRef(null);
    const [searchParams] = useSearchParams();
    const [selectedTier, setSelectedTier] = useState('');

    useEffect(() => {
        // Read the tier param from the URL when the component mounts
        const tier = searchParams.get('tier');
        if (tier) {
            setSelectedTier(tier.toLowerCase());
        }
    }, [searchParams]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".contact-elem", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.2
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const tiers = [
        { value: 'essential', label: 'Tier 1: Essential (€2.5k)' },
        { value: 'performance', label: 'Tier 2: Performance (€5.5k)' },
        { value: 'enterprise', label: 'Tier 3: Enterprise (Custom)' }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24 min-h-[85vh] items-center">
            <SEO
                title="Initialize Link | Contact Vonzie Studio"
                description="Ready to overhaul your restaurant\'s digital architecture? Establish a connection with Vonzie Studio to discuss custom web engineering."
            />

            {/* Information Side */}
            <div className="w-full md:w-5/12">
                <h1 className="contact-elem font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    Initialize<br />Link.
                </h1>
                <p className="contact-elem font-sans text-lg text-textdark/70 mb-12 max-w-md">
                    Ready to overhaul your restaurant's digital architecture? Establish a connection with the studio below.
                </p>

                <div className="space-y-8">
                    <div className="contact-elem flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-accent flex-shrink-0">
                            <Mail size={20} />
                        </div>
                        <div>
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-1">GENERAL INQUIRY</p>
                            <a href="mailto:hello@vonzie.studio" className="font-sans text-xl font-medium hover:text-accent transition-colors">hello@vonzie.studio</a>
                            <p className="font-sans text-sm text-textdark/50 mt-1">Typical response: 24h on workdays</p>
                        </div>
                    </div>

                    <div className="contact-elem flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-accent flex-shrink-0">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-1">LOCATION</p>
                            <p className="font-sans text-xl font-medium">Netherlands</p>
                            <p className="font-sans text-sm text-textdark/50 mt-1">Europe</p>
                        </div>
                    </div>
                </div>

                <div className="contact-elem mt-16 pt-8 border-t border-primary/10 flex gap-6">
                    <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-textdark/60 hover:text-accent hover:border-accent transition-colors">
                        <Instagram size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-textdark/60 hover:text-accent hover:border-accent transition-colors">
                        <Linkedin size={18} />
                    </a>
                </div>
            </div>

            {/* Form Side */}
            <div className="contact-elem w-full md:w-7/12 bg-white/60 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm backdrop-blur-sm relative overflow-hidden">
                {/* Decorative corner */}
                <div className="absolute -top-12 -right-12 w-40 h-40 bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.1),transparent_70%)] rounded-full blur-xl pointer-events-none" />

                <form className="relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>

                    {/* Target Architecture Selection (Dynamic from URL) */}
                    <div className="flex flex-col gap-3 mb-2 pb-6 border-b border-primary/10">
                        <label className="font-data text-xs font-bold text-primary tracking-wider flex items-center gap-2">
                            TARGET ARCHITECTURE <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {tiers.map((tier) => (
                                <button
                                    key={tier.value}
                                    type="button"
                                    onClick={() => setSelectedTier(tier.value)}
                                    className={`
                    px-4 py-3 rounded-xl font-sans text-sm border flex items-center justify-between transition-all duration-300
                    ${selectedTier === tier.value
                                            ? 'bg-primary text-background border-primary shadow-md'
                                            : 'bg-background/50 border-primary/20 text-primary/70 hover:border-accent hover:text-primary'}
                  `}
                                >
                                    <span className={selectedTier === tier.value ? 'font-medium' : ''}>{tier.label.split(':')[0]}</span>
                                    {selectedTier === tier.value && <Check size={16} className="text-accent" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="font-data text-xs font-bold text-primary tracking-wider">RESTAURANT NAME</label>
                            <input type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder="e.g. The French Laundry" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="font-data text-xs font-bold text-primary tracking-wider">YOUR NAME</label>
                            <input type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder="John Doe" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="font-data text-xs font-bold text-primary tracking-wider">EMAIL ADDRESS</label>
                        <input type="email" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder="john@restaurant.com" />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="font-data text-xs font-bold text-primary tracking-wider">PROJECT SUMMARY</label>
                        <textarea rows="4" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full resize-none" placeholder="We need to upgrade our booking flow and redesign the menu..."></textarea>
                    </div>

                    <button type="submit" className="magnetic-button w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center justify-center gap-3 mt-4 hover:bg-primary/90">
                        <span className="relative z-10 flex items-center gap-2">Transmit Request <ArrowRight size={18} /></span>
                    </button>
                </form>
            </div>

        </div>
    );
};

export default Contact;

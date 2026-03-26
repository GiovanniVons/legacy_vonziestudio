import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Check } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { offerFeatures } from '../data/copy/offers';

const OfferFeatures = () => {
    const { t } = useLang();
    const listRef = useRef(null);

    const tiers = offerFeatures.tiers;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".feature-tier", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: listRef.current,
                    start: "top 75%",
                }
            });
        }, listRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={listRef} className="max-w-7xl mx-auto px-6 mb-32 pt-16 border-t border-primary/10">
            <div className="mb-16 text-center md:text-left">
                <h2 className="font-heading font-bold text-3xl md:text-5xl text-primary tracking-tight mb-4">
                    {t(offerFeatures.heading)}
                </h2>
                <p className="font-sans text-textdark/70 text-lg max-w-2xl">
                    {t(offerFeatures.subheading)}
                </p>
            </div>

            <div className="flex flex-col gap-12">
                {tiers.map((tier) => (
                    <div
                        key={tier.id}
                        className={`feature-tier rounded-[2rem] overflow-hidden border ${tier.isHighlighted ? 'bg-primary border-primary text-background shadow-2xl relative z-10 scale-[1.02]' : 'bg-background border-primary/20 text-textdark'}`}
                    >
                        {/* Tier Header */}
                        <div className={`p-8 md:p-12 border-b ${tier.isHighlighted ? 'border-background/10' : 'border-primary/10'}`}>
                            <h3 className={`font-heading font-bold text-3xl mb-2 ${tier.isHighlighted ? 'text-background' : 'text-primary'}`}>
                                {t(tier.title)}
                            </h3>
                            <p className={`font-data text-sm tracking-widest uppercase ${tier.isHighlighted ? 'text-background/60' : 'text-textdark/50'}`}>
                                {t(tier.description)}
                            </p>
                        </div>

                        {/* Tier Features Grid */}
                        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {tier.features.map((feature, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="mt-1 shrink-0">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${tier.isHighlighted ? 'bg-background/20 text-background' : 'bg-primary/10 text-primary'}`}>
                                            <Check size={12} strokeWidth={3} />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className={`font-sans font-bold text-base mb-1 ${tier.isHighlighted ? 'text-background' : 'text-primary'}`}>
                                            {t(feature.title)}
                                        </h4>
                                        <p className={`font-sans text-sm leading-relaxed ${tier.isHighlighted ? 'text-background/70' : 'text-textdark/70'}`}>
                                            {t(feature.desc)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OfferFeatures;

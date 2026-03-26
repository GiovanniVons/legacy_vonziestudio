import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import LangLink from '../components/LangLink';
import { useLang } from '../context/LanguageContext';
import { offerPerformanceSeo, offerPerformance } from '../data/copy/offers';

const OfferPerformance = () => {
    const { t } = useLang();
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".fade-up", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.1
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen bg-primary text-background">
            <SEO
                title={t(offerPerformanceSeo.title)}
                description={t(offerPerformanceSeo.description)}
            />
            <div className="max-w-4xl mx-auto">
                <LangLink to="/offers" className="fade-up inline-block text-sm text-background/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    {t(offerPerformance.backLabel)}
                </LangLink>

                <h1 className="fade-up font-heading font-bold text-fluid-hero text-background tracking-tight mb-6">
                    {t(offerPerformance.heading)}
                </h1>
                <p className="fade-up text-xl text-background/70 mb-8 max-w-2xl">
                    {t(offerPerformance.intro)}
                </p>

                <LangLink to="/webflow" className="fade-up flex items-center gap-3 mb-12 group">
                    <img src="/assets/certified_partner_badge_blue.svg" alt={t(offerPerformance.webflowBadgeAlt)} className="h-8 w-auto opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span className="font-data text-xs text-background/50 group-hover:text-accent tracking-widest uppercase transition-colors">{t(offerPerformance.webflowLabel)}</span>
                </LangLink>

                <div className="fade-up bg-background/5 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden mb-16">
                    <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
                        <div className="w-full md:w-2/3">
                            <h3 className="font-heading text-3xl font-bold text-background mb-6">{t(offerPerformance.matrixHeading)}</h3>
                            <ul className="space-y-4 mb-8">
                                {offerPerformance.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-4 text-background/80">
                                        <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                                            <Check size={14} />
                                        </div>
                                        <span>{t(feature)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full md:w-1/3 bg-background rounded-[2rem] p-8 border border-white/10 shrink-0 text-primary">
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-2 uppercase">{t(offerPerformance.investmentLabel)}</p>
                            <p className="font-heading text-4xl font-bold text-primary mb-1">€2,500</p>
                            <p className="font-sans text-sm text-textdark/60 mb-6 pb-6 border-b border-primary/10">{t(offerPerformance.setupFeeLabel)}</p>

                            <p className="font-heading text-2xl font-bold text-primary mb-1">+ €175</p>
                            <p className="font-sans text-sm text-textdark/60 mb-8">{t(offerPerformance.monthlyLabel)}</p>

                            <LangLink to="/contact?tier=performance" className="magnetic-button flex justify-center items-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-bold shadow-lg hover:bg-[#B84E2D] transition-colors">
                                <span className="relative z-10 flex items-center gap-2">{t(offerPerformance.initiateBuild)} <ArrowRight size={16} /></span>
                            </LangLink>
                        </div>
                    </div>
                </div>

                <div className="fade-up max-w-3xl">
                    <h3 className="font-heading text-2xl font-bold text-background mb-8">{t(offerPerformance.processHeading)}</h3>

                    <div className="relative border-l border-background/20 ml-4 space-y-10 py-2">
                        {offerPerformance.processSteps.map((step, i) => (
                            <div key={i} className="relative pl-10">
                                <div className={`absolute top-1 left-[-17px] w-8 h-8 rounded-full flex items-center justify-center font-data text-xs font-bold ${
                                    i === offerPerformance.processSteps.length - 1
                                        ? 'bg-accent text-background shadow-[0_0_12px_rgba(204,88,51,0.4)]'
                                        : 'bg-primary border-2 border-background/30 text-background'
                                }`}>{i + 1}</div>
                                <h4 className="font-heading font-bold text-lg text-background mb-1">{t(step.title)}</h4>
                                <p className="text-background/70 text-sm">{t(step.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="fade-up mt-16 bg-accent/10 border border-accent/20 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex-shrink-0 text-center">
                            <p className="font-data text-xs text-background/70 font-bold tracking-widest uppercase mb-1">{t(offerPerformance.bundledValueLabel)}</p>
                            <p className="font-heading text-3xl font-bold text-background">{offerPerformance.bundledValueAmount}</p>
                            <p className="text-xs text-background/50">{t(offerPerformance.bundledValueSuffix)}</p>
                        </div>
                        <div className="md:border-l md:border-background/10 md:pl-6 flex-grow">
                            <p className="text-background/70 text-sm leading-relaxed">
                                {t(offerPerformance.bundledValueDesc)}
                                <strong className="text-background">{t(offerPerformance.bundledRemesa)}</strong>
                                {t(offerPerformance.bundledRemesaNote)}
                                <strong className="text-background">{t(offerPerformance.bundledNexus)}</strong>
                                {t(offerPerformance.bundledNexusNote)}
                                {t(offerPerformance.bundledHostingNote)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-8 bg-background/5 border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-sm">
                    <h3 className="font-heading text-2xl font-bold text-background mb-6">{t(offerPerformance.retainerHeading)}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {offerPerformance.retainerItems.map((item, i) => (
                            <div key={i}>
                                <p className="font-sans font-bold text-background mb-1">{t(item.title)}</p>
                                <p className="text-sm text-background/70">{t(item.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfferPerformance;

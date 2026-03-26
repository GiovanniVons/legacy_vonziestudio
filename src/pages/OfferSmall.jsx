import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import LangLink from '../components/LangLink';
import { useLang } from '../context/LanguageContext';
import { offerSmallSeo, offerSmall } from '../data/copy/offers';

const OfferSmall = () => {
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
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen">
            <SEO
                title={t(offerSmallSeo.title)}
                description={t(offerSmallSeo.description)}
            />
            <div className="max-w-4xl mx-auto">
                <LangLink to="/offers" className="fade-up inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    {t(offerSmall.backLabel)}
                </LangLink>

                <h1 className="fade-up font-heading font-bold text-fluid-hero text-primary tracking-tight mb-6">
                    {t(offerSmall.heading)}
                </h1>
                <p className="fade-up text-xl text-textdark/70 mb-12 max-w-2xl">
                    {t(offerSmall.intro)}
                </p>

                <div className="fade-up bg-white/50 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm relative overflow-hidden mb-16">
                    <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
                        <div className="w-full md:w-2/3">
                            <h3 className="font-heading text-3xl font-bold text-primary mb-6">{t(offerSmall.packageHeading)}</h3>
                            <ul className="space-y-4 mb-8">
                                {offerSmall.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-4 text-textdark/80">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                                            <Check size={14} />
                                        </div>
                                        <span>{t(feature)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full md:w-1/3 bg-background rounded-[2rem] p-8 border border-primary/10 shrink-0">
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-2 uppercase">{t(offerSmall.investmentLabel)}</p>
                            <p className="font-heading text-4xl font-bold text-primary mb-1">€1,000</p>
                            <p className="font-sans text-sm text-textdark/60 mb-6 pb-6 border-b border-primary/10">{t(offerSmall.setupFeeLabel)}</p>

                            <p className="font-heading text-2xl font-bold text-primary mb-1">+ €65</p>
                            <p className="font-sans text-sm text-textdark/60 mb-8">{t(offerSmall.monthlyRetainerLabel)}</p>

                            <LangLink to="/contact?tier=essential" className="magnetic-button flex justify-center items-center w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/90 transition-colors">
                                <span className="relative z-10 flex items-center gap-2">{t(offerSmall.initiateBuild)} <ArrowRight size={16} /></span>
                            </LangLink>
                        </div>
                    </div>
                </div>

                <div className="fade-up max-w-3xl">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-8">{t(offerSmall.processHeading)}</h3>

                    <div className="relative border-l border-primary/20 ml-4 space-y-10 py-2">
                        {offerSmall.processSteps.map((step, i) => (
                            <div key={i} className="relative pl-10">
                                <div className={`absolute top-1 left-[-17px] w-8 h-8 rounded-full flex items-center justify-center font-data text-xs font-bold ${
                                    i === offerSmall.processSteps.length - 1
                                        ? 'bg-primary text-background shadow-[0_0_12px_rgba(46,64,54,0.3)]'
                                        : i === 0
                                            ? 'bg-background border-2 border-accent text-accent'
                                            : 'bg-background border-2 border-primary/30 text-primary'
                                }`}>{i + 1}</div>
                                <h4 className="font-heading font-bold text-lg text-primary mb-1">{t(step.title)}</h4>
                                <p className="text-textdark/70 text-sm">{t(step.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="fade-up mt-8 bg-primary/5 border border-primary/15 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="flex-shrink-0">
                            <p className="font-heading text-lg font-bold text-primary">{t(offerSmall.expressTitle)}</p>
                        </div>
                        <div className="md:border-l md:border-primary/10 md:pl-6 flex-grow">
                            <p className="text-textdark/70 text-sm leading-relaxed">
                                {t(offerSmall.expressDesc)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-16 bg-accent/5 border border-accent/20 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex-shrink-0 text-center">
                            <p className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-1">{t(offerSmall.bundledValueLabel)}</p>
                            <p className="font-heading text-3xl font-bold text-primary">{offerSmall.bundledValueAmount}</p>
                            <p className="text-xs text-textdark/50">{t(offerSmall.bundledValueSuffix)}</p>
                        </div>
                        <div className="md:border-l md:border-primary/10 md:pl-6 flex-grow">
                            <p className="text-textdark/70 text-sm leading-relaxed">
                                {t(offerSmall.bundledValueDesc)}
                                <strong className="text-primary">{t(offerSmall.bundledRemesa)}</strong>
                                {t(offerSmall.bundledRemesaNote)}
                                <strong className="text-primary">{t(offerSmall.bundledNexus)}</strong>
                                {t(offerSmall.bundledNexusNote)}
                                {t(offerSmall.bundledHostingNote)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-8 bg-white/50 border border-primary/10 rounded-[2rem] p-8 md:p-12 shadow-sm">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-6">{t(offerSmall.retainerHeading)}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {offerSmall.retainerItems.map((item, i) => (
                            <div key={i}>
                                <p className="font-sans font-bold text-primary mb-1">{t(item.title)}</p>
                                <p className="text-sm text-textdark/70">{t(item.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OfferSmall;

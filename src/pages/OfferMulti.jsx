import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Check, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import LangLink from '../components/LangLink';
import { useLang } from '../context/LanguageContext';
import { offerMultiSeo, offerMulti } from '../data/copy/offers';

const OfferMulti = () => {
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
                title={t(offerMultiSeo.title)}
                description={t(offerMultiSeo.description)}
            />
            <div className="max-w-4xl mx-auto">
                <LangLink to="/offers" className="fade-up inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    {t(offerMulti.backLabel)}
                </LangLink>

                <h1 className="fade-up font-heading font-bold text-fluid-hero text-primary tracking-tight mb-6">
                    {t(offerMulti.heading)}
                </h1>
                <p className="fade-up text-xl text-textdark/70 mb-12 max-w-2xl">
                    {t(offerMulti.intro)}
                </p>

                <div className="fade-up bg-white/50 border border-primary/20 rounded-[3rem] p-8 md:p-12 shadow-sm relative overflow-hidden mb-16">
                    <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
                        <div className="w-full md:w-2/3">
                            <h3 className="font-heading text-3xl font-bold text-primary mb-6">{t(offerMulti.infraHeading)}</h3>
                            <ul className="space-y-4 mb-8">
                                {offerMulti.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-4 text-textdark/80">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                                            <Check size={14} />
                                        </div>
                                        <span>{t(feature)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full md:w-1/3 bg-textdark text-background rounded-[2rem] p-8 shrink-0">
                            <p className="font-data text-xs text-background/50 tracking-widest font-bold mb-2 uppercase">{t(offerMulti.investmentLabel)}</p>
                            <p className="font-heading text-4xl font-bold text-background mb-1">{t(offerMulti.customLabel)}</p>
                            <p className="font-sans text-sm text-background/60 mb-6 pb-6 border-b border-background/10">{t(offerMulti.tailoredLabel)}</p>

                            <p className="font-heading text-xl font-bold text-background mb-1">{t(offerMulti.bespokeLabel)}</p>
                            <p className="font-sans text-sm text-background/60 mb-8">{t(offerMulti.bespokeDesc)}</p>

                            <LangLink to="/contact?tier=enterprise" className="magnetic-button flex justify-center items-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-bold hover:bg-[#B84E2D] transition-colors">
                                <span className="relative z-10 flex items-center gap-2">{t(offerMulti.contactPartner)} <ArrowRight size={16} /></span>
                            </LangLink>
                        </div>
                    </div>
                </div>

                <div className="fade-up max-w-2xl">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-4">{t(offerMulti.scaleHeading)}</h3>
                    <p className="text-textdark/70 leading-relaxed">
                        {t(offerMulti.scaleBody)}
                    </p>
                </div>

                <div className="fade-up mt-16 bg-accent/5 border border-accent/20 rounded-[2rem] p-6 md:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="flex-shrink-0 text-center">
                            <p className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-1">{t(offerMulti.bundledValueLabel)}</p>
                            <p className="font-heading text-3xl font-bold text-primary">{offerMulti.bundledValueAmount}</p>
                            <p className="text-xs text-textdark/50">{t(offerMulti.bundledValueSuffix)}</p>
                        </div>
                        <div className="md:border-l md:border-primary/10 md:pl-6 flex-grow">
                            <p className="text-textdark/70 text-sm leading-relaxed">
                                {t(offerMulti.bundledValueDesc)}
                                <strong className="text-primary">{t(offerMulti.bundledRemesa)}</strong>
                                {t(offerMulti.bundledRemesaNote)}
                                <strong className="text-primary">{t(offerMulti.bundledNexus)}</strong>
                                {t(offerMulti.bundledNexusNote)}
                                {t(offerMulti.bundledHostingNote)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="fade-up mt-8 bg-white/50 border border-primary/10 rounded-[2rem] p-8 md:p-12 shadow-sm">
                    <h3 className="font-heading text-2xl font-bold text-primary mb-6">{t(offerMulti.retainerHeading)}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {offerMulti.retainerItems.map((item, i) => (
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

export default OfferMulti;

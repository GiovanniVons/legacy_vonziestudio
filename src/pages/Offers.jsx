import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Activity } from 'lucide-react';
import { RemesaIcon, NexusIcon } from '../assets/icons';
import SEO from '../components/SEO';
import FAQSchema from '../components/FAQSchema';
import OfferFeatures from '../components/OfferFeatures';
import MembershipContext from '../components/MembershipContext';
import LangLink from '../components/LangLink';
import { useLang } from '../context/LanguageContext';
import { offersSeo, offersPage, offersFaqs } from '../data/copy/offers';

const Offers = () => {
    const { t } = useLang();
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".fade-up", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                delay: 0.1
            });

            gsap.from(".process-step", {
                x: -40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".process-container",
                    start: "top 70%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const translatedFaqs = offersFaqs.map(faq => ({
        question: t(faq.question),
        answer: t(faq.answer),
    }));

    return (
        <div ref={containerRef} className="pt-32 pb-24 font-sans">
            <SEO
                title={t(offersSeo.title)}
                description={t(offersSeo.description)}
            />
            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
                <h1 className="fade-up font-heading font-bold text-fluid-hero text-primary tracking-tight mb-6">
                    {t(offersPage.heading)}
                </h1>
                <p className="fade-up font-data text-textdark/60 text-sm tracking-widest uppercase mb-12">
                    {t(offersPage.tagline)}
                </p>
                <div className="fade-up inline-block">
                    <LangLink to="/builder" className="magnetic-button block bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-[#B84E2D]">
                        <span className="relative z-10">{t(offersPage.startBuilder)}</span>
                        <span className="hover-bg bg-white/20"></span>
                    </LangLink>
                </div>
            </div>

            {/* Service Tiers */}
            <div className="max-w-7xl mx-auto px-6 mb-32">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Small Tier */}
                    <div className="fade-up bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-accent font-bold text-sm tracking-widest mb-4">TIER_01</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">{t(offersPage.tier1Title)}</h3>
                        <p className="text-textdark/60 text-sm mb-6">{t(offersPage.tier1Desc)}</p>
                        <div className="mb-8">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                €1,000 <span className="text-lg font-normal text-textdark/50 font-sans tracking-tight">{t(offersPage.tier1SetupLabel)}</span>
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">{t(offersPage.tier1Retainer)}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-textdark/80">
                            {offersPage.tier1Features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> {t(feature)}</li>
                            ))}
                        </ul>
                        <LangLink to="/offers/essential" className="magnetic-button flex items-center justify-center w-full border border-primary/20 bg-primary/5 px-6 py-4 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">{t(offersPage.viewOfferDetails)}</span>
                        </LangLink>
                    </div>

                    {/* Performance Tier */}
                    <div className="fade-up bg-primary text-background rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col h-full relative xl:-mt-6 xl:-mb-6 z-10">
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent px-4 py-1 rounded-full text-xs font-data font-bold tracking-wider text-background shadow-lg">
                            {t(offersPage.recommended)}
                        </div>
                        <span className="font-data text-background/70 font-bold text-sm tracking-widest mb-4">TIER_02</span>
                        <h3 className="font-heading font-bold text-4xl mb-2 text-background">{t(offersPage.tier2Title)}</h3>
                        <p className="text-background/60 text-sm mb-6">{t(offersPage.tier2Desc)}</p>
                        <div className="mb-8 border-b border-white/10 pb-8">
                            <p className="font-heading text-5xl font-bold flex items-baseline gap-1 text-background">
                                €2,500 <span className="text-xl font-normal text-background/50 font-sans tracking-tight">{t(offersPage.tier2SetupLabel)}</span>
                            </p>
                            <p className="font-data text-xs text-background/50 mt-1">{t(offersPage.tier2Retainer)}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-background/80">
                            {offersPage.tier2Features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" /> {t(feature)}</li>
                            ))}
                        </ul>
                        <LangLink to="/offers/performance" className="magnetic-button flex items-center justify-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-bold shadow-lg hover:bg-[#B84E2D] transition-colors">
                            <span className="relative z-10">{t(offersPage.viewOfferDetails)}</span>
                        </LangLink>
                    </div>

                    {/* Multi-Location */}
                    <div className="fade-up bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 shadow-sm flex flex-col h-full hover:border-accent/30 transition-colors">
                        <span className="font-data text-textdark/40 font-bold text-sm tracking-widest mb-4">TIER_03</span>
                        <h3 className="font-heading font-bold text-3xl text-primary mb-2">{t(offersPage.tier3Title)}</h3>
                        <p className="text-textdark/60 text-sm mb-6">{t(offersPage.tier3Desc)}</p>
                        <div className="mb-8">
                            <p className="font-heading text-4xl font-bold text-primary flex items-baseline gap-1">
                                {t(offersPage.tier3PriceLabel)}
                            </p>
                            <p className="font-data text-xs text-textdark/50 mt-1">{t(offersPage.tier3Retainer)}</p>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow text-sm text-textdark/80">
                            {offersPage.tier3Features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3"><div className="w-1.5 h-1.5 rounded-full bg-textdark/30 mt-1.5 flex-shrink-0" /> {t(feature)}</li>
                            ))}
                        </ul>
                        <LangLink to="/offers/multi-location" className="magnetic-button flex items-center justify-center w-full border border-primary/20 bg-primary/5 px-6 py-4 rounded-[2rem] font-sans font-medium text-primary hover:bg-primary/10 transition-colors">
                            <span className="relative z-10">{t(offersPage.viewOfferDetails)}</span>
                        </LangLink>

                    </div>
                </div>
            </div>

            {/* Why a Membership Section */}
            <MembershipContext />

            {/* Proprietary Tools ecosystem */}
            <div className="bg-textdark py-32 px-6 mb-32 rounded-[3rem] mx-4 md:mx-auto max-w-[96%] relative overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="mb-20 max-w-2xl mx-auto text-center">
                        <h2 className="font-heading font-bold text-4xl md:text-5xl text-background tracking-tight mb-4">
                            {t(offersPage.ecosystemHeading)}
                        </h2>
                        <p className="font-sans text-background/60 text-lg">
                            {t(offersPage.ecosystemDesc)}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <div className="bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors">
                            <RemesaIcon className="text-accent mb-6" size={40} />
                            <h3 className="font-heading font-bold text-xl text-background mb-3">{t(offersPage.remesaTitle)}</h3>
                            <p className="text-sm text-background/60">{t(offersPage.remesaDesc)}</p>
                            <div className="mt-4 pt-4 border-t border-white/10">
                                <p className="font-data text-xs text-accent font-bold tracking-widest uppercase">{t(offersPage.remesaScaleLabel)}</p>
                                <p className="text-xs text-background/40 mt-1">{t(offersPage.remesaScaleDesc)}</p>
                            </div>
                        </div>
                        <div className="bg-background/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors">
                            <NexusIcon className="text-accent mb-6" size={40} />
                            <h3 className="font-heading font-bold text-xl text-background mb-3">{t(offersPage.nexusTitle)}</h3>
                            <p className="text-sm text-background/60">{t(offersPage.nexusDesc)}</p>
                            <div className="mt-4 pt-4 border-t border-white/10">
                                <p className="font-data text-xs text-accent font-bold tracking-widest uppercase">{t(offersPage.nexusIncludedLabel)}</p>
                                <p className="text-xs text-background/40 mt-1">{t(offersPage.nexusCompetitorNote)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* The Onboarding Process */}
            <div className="process-container max-w-4xl mx-auto px-6 mb-32">
                <h2 className="font-heading font-bold text-4xl text-primary tracking-tight mb-16 text-center">{t(offersPage.processHeading)}</h2>

                <div className="relative border-l border-primary/20 ml-4 md:ml-8 space-y-16 py-8">

                    {offersPage.processSteps.map((step, i) => (
                        <div key={i} className="process-step relative pl-10 md:pl-16">
                            <div className={`absolute top-1 left-[-21px] w-10 h-10 rounded-full flex items-center justify-center font-data text-xs font-bold ${
                                i === offersPage.processSteps.length - 1
                                    ? 'bg-primary text-background shadow-[0_0_15px_rgba(46,64,54,0.4)]'
                                    : i === 0
                                        ? 'bg-background border-2 border-accent text-accent'
                                        : 'bg-background border-2 border-primary/30 text-primary'
                            }`}>{i + 1}</div>
                            <h3 className="font-heading font-bold text-2xl text-primary mb-2">{t(step.title)}</h3>
                            <p className="text-textdark/70 max-w-xl">{t(step.desc)}</p>
                        </div>
                    ))}

                </div>

                {/* Tier-specific timelines */}
                <div className="mt-16 bg-primary/5 rounded-[2rem] p-8 md:p-10 border border-primary/10 max-w-3xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-background flex-shrink-0">
                        <Activity size={32} />
                    </div>
                    <div>
                        <h4 className="font-heading font-bold text-2xl text-primary mb-1">{t(offersPage.precisionTitle)}</h4>
                        <p className="text-textdark/70 text-sm">{t(offersPage.precisionDesc)}</p>
                    </div>
                </div>
            </div>

            {/* Detailed Features List By Tier */}
            <OfferFeatures />

            {/* Add-ons */}
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="font-heading font-bold text-3xl text-primary tracking-tight mb-12">{t(offersPage.addonsHeading)}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {offersPage.addons.map((addon, i) => (
                        <div key={i} className={`px-8 py-6 rounded-xl hover:shadow-xl hover:-translate-y-1 group transition-all duration-300 ${
                            addon.isHighlighted
                                ? 'border border-accent/30 bg-accent/5 hover:bg-accent/10'
                                : 'border border-primary/20 bg-background hover:bg-white'
                        }`}>
                            <p className="font-sans font-bold text-primary mb-1 text-lg group-hover:text-accent transition-colors">{t(addon.title)}</p>
                            <p className={`font-data text-sm ${addon.isHighlighted ? 'text-accent font-bold' : 'text-textdark/60'}`}>
                                {typeof addon.price === 'object' ? t(addon.price) : addon.price}
                            </p>
                            {addon.note && (
                                <p className="text-xs text-textdark/50 mt-2">{t(addon.note)}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <FAQSchema faqs={translatedFaqs} />
        </div>
    );
};

export default Offers;

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, ArrowRight, Check, Plus } from 'lucide-react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { trackFormSubmission } from '../utils/gtm';
import SEO from '../components/SEO';
import { useLangOptional } from '../context/LanguageContext';
import {
    addonDefinitions as addonDefs,
    gapDefinitions as gapDefs,
    venueLabels as venueLabelsCopy,
    tierLabels as tierLabelsCopy,
    tierSelector,
    contactSeo,
    formLabels,
    formPlaceholders,
    formButtons,
    formErrors,
    contactHeadings,
    contactInfo,
    estimateBlock,
    standaloneHeader,
    pageCountLabels,
} from '../data/copy/contact';

const Contact = ({ standalone }) => {
    const containerRef = useRef(null);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { lang, t } = useLangOptional();
    const [selectedTier, setSelectedTier] = useState('');
    const [includedAddons, setIncludedAddons] = useState([]);
    const [venueType, setVenueType] = useState('');
    const [identifiedGaps, setIdentifiedGaps] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    // Whether the user came from the assessment quiz (has tier pre-selected)
    const cameFromAssessment = searchParams.has('tier');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        const formData = new FormData(e.target);

        const payload = {
            restaurant: formData.get("Restaurant Name"),
            name: formData.get("Contact Name"),
            email: formData.get("Email"),
            projectDetails: formData.get("Project Details") || "",
            tier: selectedTier || "None selected",
            venue: venueType ? (t(venueLabelsCopy[venueType]) || venueType) : undefined,
            gaps: identifiedGaps.map(id => gapDefs[id] ? t(gapDefs[id].label) : null).filter(Boolean),
            addons: includedAddons.map(a => a.title?.en || t(a.title)),
            lang: lang || 'en'
        };

        try {
            const response = await fetch("/.netlify/functions/send-email", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await response.json();
            if (response.ok && data.success) {
                trackFormSubmission('contact_form', {
                    tier: selectedTier || 'none',
                    venue_type: venueType || 'none',
                    addons_count: includedAddons.length,
                    gaps_count: identifiedGaps.length,
                    funnel_type: standalone ? 'ads' : 'organic',
                });

                const params = new URLSearchParams();
                if (selectedTier) params.append('tier', selectedTier);
                const addonTitles = includedAddons.map(a => t(a.title)).join(',');
                if (addonTitles) params.append('addons', addonTitles);

                const successPath = standalone
                    ? '/ads/success'
                    : `/${lang}/success`;
                navigate(`${successPath}?${params.toString()}`);
            } else {
                console.error("Form error:", data);
                setSubmitStatus("error");
            }
        } catch (error) {
            console.error("Fetch error:", error);
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        const tier = searchParams.get('tier');
        if (tier) setSelectedTier(tier.toLowerCase());

        const venue = searchParams.get('venue');
        if (venue) setVenueType(venue);

        const gapsParam = searchParams.get('gaps');
        if (gapsParam) setIdentifiedGaps(gapsParam.split(',').filter(id => gapDefs[id]));

        const addonsParam = searchParams.get('addons');
        if (addonsParam) {
            const fullAddonData = addonsParam.split(',')
                .map(id => addonDefs.find(a => a.id === id))
                .filter(Boolean);
            setIncludedAddons(fullAddonData);
        }
    }, [searchParams]);

    useEffect(() => {
        if (selectedTier === 'essential') {
            setIncludedAddons(prev => prev.filter(addon => addon.id !== 'creative'));
        }
    }, [selectedTier]);

    // Dynamic Pricing Engine
    const calculateEstimate = () => {
        let oneTimeFee = 0;
        let monthlyFee = 0;
        let pageCount = '';
        let pageMultiplier = 1;

        if (selectedTier === 'essential') {
            oneTimeFee += 1000; monthlyFee += 65; pageCount = t(pageCountLabels.essential); pageMultiplier = 5;
        } else if (selectedTier === 'performance') {
            oneTimeFee += 2500; monthlyFee += 175; pageCount = t(pageCountLabels.performance); pageMultiplier = 10;
        } else if (selectedTier === 'enterprise') {
            pageCount = t(pageCountLabels.enterprise); pageMultiplier = 50;
        }

        includedAddons.forEach(addon => {
            if (addon.id === 'express') oneTimeFee += 500;
            else if (addon.id === 'creative' && selectedTier !== 'essential') oneTimeFee += 5000;
            else if (addon.id === 'copywriting') oneTimeFee += (200 * pageMultiplier);
            else if (addon.id === 'branding') oneTimeFee += 1000;
            else if (addon.id === 'translation') { oneTimeFee += 500; monthlyFee += 45; }
        });

        return { oneTimeFee, monthlyFee, pageCount };
    };

    const estimate = calculateEstimate();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".contact-elem", {
                y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.2
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    // Helper to resolve addon price (some are strings, some are {en,nl} objects)
    const resolvePrice = (price) => {
        if (typeof price === 'string') return price;
        return t(price);
    };

    // --- STANDALONE LAYOUT (ads funnel) ---
    if (standalone) {
        return (
            <div ref={containerRef} className="min-h-screen bg-background">
                <SEO
                    title={t(contactSeo.standalone.title)}
                    description={t(contactSeo.standalone.description)}
                    noindex={true}
                />

                {/* Minimal header */}
                <div className="px-6 py-6 flex justify-center">
                    <Link to="/ads/restaurant-website" className="font-data text-primary/60 text-sm tracking-[0.2em] hover:text-primary transition-colors">
                        {standaloneHeader.brandName}
                    </Link>
                </div>

                <div className="pt-4 pb-24 px-6 flex flex-col items-center justify-center min-h-[85vh]">
                    <div className="contact-elem w-full max-w-xl bg-white/60 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm backdrop-blur-sm relative overflow-hidden">
                        <div className="absolute -top-12 -right-12 w-40 h-40 bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.1),transparent_70%)] rounded-full blur-xl pointer-events-none" />

                        <h1 className="contact-elem font-heading font-bold text-3xl md:text-4xl text-primary tracking-tight mb-4">
                            {t(contactHeadings.mainHeading)}
                        </h1>

                        {/* Pre-selected tier summary */}
                        {selectedTier && tierLabelsCopy[selectedTier] && (
                            <div className="contact-elem mb-6 p-4 bg-primary/5 border border-primary/10 rounded-xl">
                                <p className="font-data text-xs font-bold text-primary/50 tracking-wider mb-1">{t(formLabels.yourPlan)}</p>
                                <p className="font-sans font-bold text-primary">{t(tierLabelsCopy[selectedTier].label)}</p>
                                <p className="font-sans text-sm text-primary/60">{t(tierLabelsCopy[selectedTier].subtext)}</p>
                            </div>
                        )}

                        <form className="relative z-10 flex flex-col gap-6" onSubmit={handleSubmit}>
                            {/* Assessment Data: Venue + Gaps */}
                            {(venueType || identifiedGaps.length > 0) && (
                                <div className="flex flex-col gap-3 mb-2 pb-6 border-b border-primary/10">
                                    {venueType && (
                                        <div>
                                            <label className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.venueType)}</label>
                                            <p className="font-sans text-sm text-primary/80 mt-1">{venueLabelsCopy[venueType] ? t(venueLabelsCopy[venueType]) : venueType}</p>
                                        </div>
                                    )}
                                    {identifiedGaps.length > 0 && (
                                        <div className="mt-2">
                                            <label className="font-data text-xs font-bold text-primary tracking-wider flex items-center gap-2">
                                                {t(formLabels.featuresYouNeed)} <span className="font-sans text-[10px] font-normal text-accent">({identifiedGaps.length} {t(formLabels.included)})</span>
                                            </label>
                                            <div className="mt-2 space-y-2">
                                                {identifiedGaps.map(id => {
                                                    const gap = gapDefs[id];
                                                    if (!gap) return null;
                                                    return (
                                                        <div key={id} className="flex items-center justify-between bg-accent/5 border border-accent/10 rounded-lg px-4 py-2.5">
                                                            <span className="font-sans text-sm text-primary/70">{t(gap.label)}</span>
                                                            <span className="font-data text-[10px] text-accent font-bold tracking-wider">{t(gap.solution)}</span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {submitStatus === 'error' && (
                                <div className="p-4 bg-red-50 text-red-600 rounded-xl font-sans text-sm border border-red-100">
                                    {t(formErrors.submitError)}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="sa-restaurant" className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.restaurantName)}</label>
                                    <input id="sa-restaurant" name="Restaurant Name" required type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder={t(formPlaceholders.restaurantName)} />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="sa-name" className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.yourName)}</label>
                                    <input id="sa-name" name="Contact Name" required type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder={t(formPlaceholders.contactName)} />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="sa-email" className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.emailAddress)}</label>
                                <input id="sa-email" name="Email" required type="email" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder={t(formPlaceholders.email)} />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="sa-details" className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.anythingElse)}</label>
                                <textarea id="sa-details" name="Project Details" rows="3" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full resize-none" placeholder={t(formPlaceholders.anythingElse)}></textarea>
                            </div>

                            {/* Bot Protection */}
                            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} aria-hidden="true" />

                            <button disabled={isSubmitting} type="submit" className="magnetic-button w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center justify-center gap-3 mt-2 hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed">
                                <span className="relative z-10 flex items-center gap-2">
                                    {isSubmitting ? t(formButtons.sending) : t(formButtons.send)}
                                    {!isSubmitting && <ArrowRight size={18} />}
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    // --- DEFAULT LAYOUT (organic traffic, inside Layout wrapper) ---
    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-0 min-h-[85vh] items-center">
            <SEO
                title={t(contactSeo.default.title)}
                description={t(contactSeo.default.description)}
            />

            {/* Information Side */}
            <div className="md:col-span-5">
                <h1 className="contact-elem font-heading font-bold text-fluid-hero text-primary tracking-tight leading-[1.1] mb-8">
                    {t(contactHeadings.mainHeading)}
                </h1>
                <p className="contact-elem font-sans text-lg text-textdark/70 mb-12 max-w-md">
                    {t(contactHeadings.subheading)}
                </p>

                <div className="space-y-8">
                    <div className="contact-elem flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-accent flex-shrink-0">
                            <Mail size={20} />
                        </div>
                        <div>
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-1">{t(contactInfo.generalInquiry)}</p>
                            <a href="mailto:hello@vonzie.studio" className="font-sans text-xl font-medium hover:text-accent transition-colors">hello@vonzie.studio</a>
                            <p className="font-sans text-sm text-textdark/50 mt-1">{t(contactInfo.typicalResponse)}</p>
                        </div>
                    </div>

                    <div className="contact-elem flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-accent flex-shrink-0">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.878-.788-1.47-1.761-1.643-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>
                        </div>
                        <div>
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-1">{t(contactInfo.directMessage)}</p>
                            <a href="https://wa.me/message/BLL3OKVECQCOD1" target="_blank" rel="noreferrer" className="font-sans text-xl font-medium hover:text-accent transition-colors">{t(contactInfo.whatsApp)}</a>
                            <p className="font-sans text-sm text-textdark/50 mt-1">{t(contactInfo.chatWithFounder)}</p>
                        </div>
                    </div>

                    <div className="contact-elem flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-accent flex-shrink-0">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-1">{t(contactInfo.location)}</p>
                            <p className="font-sans text-xl font-medium">{t(contactInfo.netherlands)}</p>
                            <p className="font-sans text-sm text-textdark/50 mt-1">{t(contactInfo.europe)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Side */}
            <div className="contact-elem md:col-span-6 md:col-start-7 bg-white/60 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm backdrop-blur-sm relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-40 h-40 bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.1),transparent_70%)] rounded-full blur-xl pointer-events-none" />

                <form className="relative z-10 flex flex-col gap-6" onSubmit={handleSubmit}>

                    {/* Tier Selection -- show selector when no tier from URL, show summary when pre-selected */}
                    {cameFromAssessment && selectedTier && tierLabelsCopy[selectedTier] ? (
                        <div className="flex flex-col gap-3 mb-2 pb-6 border-b border-primary/10">
                            <label className="font-data text-xs font-bold text-primary tracking-wider flex items-center gap-2">
                                {t(formLabels.yourPlan)} <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            </label>
                            <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl">
                                <p className="font-sans font-bold text-primary">{t(tierLabelsCopy[selectedTier].label)}</p>
                                <p className="font-sans text-sm text-primary/60">{t(tierLabelsCopy[selectedTier].subtext)}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3 mb-2 pb-6 border-b border-primary/10">
                            <label className="font-data text-xs font-bold text-primary tracking-wider flex items-center gap-2">
                                {t(formLabels.yourPlan)} <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {tierSelector.map((tier) => (
                                    <button
                                        key={tier.value}
                                        type="button"
                                        onClick={() => setSelectedTier(tier.value)}
                                        className={`
                                            p-4 rounded-xl font-sans text-sm border flex flex-col gap-1 transition-all duration-300 relative text-left
                                            ${selectedTier === tier.value
                                                ? 'bg-primary text-background border-primary shadow-md'
                                                : 'bg-background/50 border-primary/20 text-primary/70 hover:border-accent hover:text-primary'}
                                        `}
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <span className={selectedTier === tier.value ? 'font-bold' : 'font-medium'}>{t(tier.label)}</span>
                                            {selectedTier === tier.value && <Check size={16} className="text-accent" />}
                                        </div>
                                        <span className={`text-xs ${selectedTier === tier.value ? 'text-background/80' : 'text-primary/50'}`}>
                                            {t(tier.subtext)}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Assessment Data: Venue + Gaps */}
                    {(venueType || identifiedGaps.length > 0) && (
                        <div className="flex flex-col gap-3 mb-2 pb-6 border-b border-primary/10">
                            {venueType && (
                                <div>
                                    <label className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.venueType)}</label>
                                    <p className="font-sans text-sm text-primary/80 mt-1">{venueLabelsCopy[venueType] ? t(venueLabelsCopy[venueType]) : venueType}</p>
                                </div>
                            )}
                            {identifiedGaps.length > 0 && (
                                <div className="mt-2">
                                    <label className="font-data text-xs font-bold text-primary tracking-wider flex items-center gap-2">
                                        {t(formLabels.featuresYouNeed)} <span className="font-sans text-[10px] font-normal text-accent">({identifiedGaps.length} {t(formLabels.included)})</span>
                                    </label>
                                    <div className="mt-2 space-y-2">
                                        {identifiedGaps.map(id => {
                                            const gap = gapDefs[id];
                                            if (!gap) return null;
                                            return (
                                                <div key={id} className="flex items-center justify-between bg-accent/5 border border-accent/10 rounded-lg px-4 py-2.5">
                                                    <span className="font-sans text-sm text-primary/70">{t(gap.label)}</span>
                                                    <span className="font-data text-[10px] text-accent font-bold tracking-wider">{t(gap.solution)}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Pre-Selected Add-ons Render */}
                    {includedAddons.length > 0 && (
                        <div className="flex flex-col gap-3 mb-2 pb-6 border-b border-primary/10">
                            <label className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.requestedAddons)}</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {includedAddons.map((addon) => (
                                    <div key={addon.id} className="bg-primary/5 border border-accent/20 rounded-xl p-4 flex items-start gap-3 relative overflow-hidden">
                                        <div className="w-5 h-5 rounded bg-accent text-background flex items-center justify-center shrink-0 mt-0.5">
                                            <Plus size={14} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="font-sans font-bold text-primary text-sm">{t(addon.title)}</p>
                                                <span className="font-data text-[10px] text-accent font-bold tracking-widest uppercase">{resolvePrice(addon.price)}</span>
                                            </div>
                                            <p className="text-xs text-primary/60">{t(addon.desc)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {submitStatus === 'error' && (
                        <div className="p-4 bg-red-50 text-red-600 rounded-xl font-sans text-sm border border-red-100">
                            {t(formErrors.submitError)}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="contact-restaurant" className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.restaurantName)}</label>
                            <input id="contact-restaurant" name="Restaurant Name" required type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder={t(formPlaceholders.restaurantName)} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="contact-name" className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.yourName)}</label>
                            <input id="contact-name" name="Contact Name" required type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder={t(formPlaceholders.contactName)} />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="contact-email" className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.emailAddress)}</label>
                        <input id="contact-email" name="Email" required type="email" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder={t(formPlaceholders.email)} />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="contact-details" className="font-data text-xs font-bold text-primary tracking-wider">
                            {cameFromAssessment ? t(formLabels.anythingElse) : t(formLabels.projectSummary)}
                        </label>
                        <textarea
                            id="contact-details"
                            name="Project Details"
                            required={!cameFromAssessment}
                            rows={cameFromAssessment ? 3 : 4}
                            className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full resize-none"
                            placeholder={cameFromAssessment ? t(formPlaceholders.anythingElse) : t(formPlaceholders.projectSummary)}
                        ></textarea>
                    </div>

                    {/* Project Scope Estimate Block */}
                    {(selectedTier) && (
                        <div className="mt-4 p-6 bg-primary/5 border border-primary/10 rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-xl -mr-10 -mt-10 pointer-events-none" />

                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                <h4 className="font-data text-xs font-bold text-primary tracking-wider">{t(formLabels.yourEstimate)}</h4>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-primary/10">
                                <div>
                                    <p className="font-data text-[10px] text-textdark/50 tracking-widest uppercase mb-1">{t(formLabels.package)}</p>
                                    <p className="font-sans font-bold text-sm text-primary">{estimate.pageCount}</p>
                                </div>
                                {selectedTier === 'enterprise' ? (
                                    <div className="col-span-1">
                                        <p className="font-data text-[10px] text-textdark/50 tracking-widest uppercase mb-1">{t(formLabels.estimatedSetup)}</p>
                                        <p className="font-heading font-bold text-xl text-primary">&euro;{estimate.oneTimeFee.toLocaleString()}+</p>
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <p className="font-data text-[10px] text-textdark/50 tracking-widest uppercase mb-1">{t(formLabels.estimatedSetup)}</p>
                                            <p className="font-heading font-bold text-xl text-primary">&euro;{estimate.oneTimeFee.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="font-data text-[10px] text-textdark/50 tracking-widest uppercase mt-4 mb-1">{t(formLabels.monthlyRetainer)}</p>
                                            <p className="font-heading font-bold text-lg text-primary">&euro;{estimate.monthlyFee.toLocaleString()}<span className="text-sm font-normal text-primary/60">/mo</span></p>
                                        </div>
                                    </>
                                )}
                            </div>

                            <p className="font-sans text-[10px] text-primary/60 leading-relaxed italic">
                                {t(estimateBlock.estimateDisclaimer)} ({selectedTier} + {includedAddons.length} {t(estimateBlock.addOns)}). {t(estimateBlock.noPaymentRequired)}
                            </p>
                        </div>
                    )}

                    {/* Bot Protection */}
                    <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} aria-hidden="true" />

                    <button disabled={isSubmitting} type="submit" className="magnetic-button w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center justify-center gap-3 mt-4 hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed">
                        <span className="relative z-10 flex items-center gap-2">
                            {isSubmitting ? t(formButtons.sending) : t(formButtons.send)}
                            {!isSubmitting && <ArrowRight size={18} />}
                        </span>
                    </button>
                </form>
            </div>

        </div>
    );
};

export default Contact;

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Instagram, Linkedin, ArrowRight, Check, Plus } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';

const addonDefinitions = [
    { id: 'creative', title: 'Web Experience Upgrade', desc: 'ALL-OUT interactive website experience.', price: '€5,000' },
    { id: 'copywriting', title: 'Professional Copywriting', desc: 'Done by a professional copywriter.', price: '€200 / page' },
    { id: 'branding', title: 'Full Branding Package', desc: 'Visual identity system for consistency including logo.', price: '€1,000' },
    { id: 'translation', title: 'Geolocation Translation', desc: 'Up to 3 languages translated, served based on visitor location.', price: '€500 + €45/mo' }
];

const Contact = () => {
    const containerRef = useRef(null);
    const [searchParams] = useSearchParams();
    const [selectedTier, setSelectedTier] = useState('');
    const [includedAddons, setIncludedAddons] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        // --- WEB3FORMS CONFIGURATION ---
        // 1. Get your free access key from https://web3forms.com
        // 2. Paste it below
        const ACCESS_KEY = "11e4cfd8-644d-4ef8-8dcc-64bb0622376f";

        const formData = new FormData(e.target);
        formData.append("access_key", ACCESS_KEY);
        formData.append("subject", "New Project Inquiry - Vonzie Studio");
        formData.append("Selected Tier", selectedTier || "None selected");
        formData.append("Selected Add-ons", includedAddons.map(a => a.title).join(", ") || "None selected");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            if (data.success) {
                setSubmitStatus("success");
                e.target.reset();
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
        // Read the tier param from the URL when the component mounts
        const tier = searchParams.get('tier');
        if (tier) {
            setSelectedTier(tier.toLowerCase());
        }

        // Read addons param from the URL
        const addonsParam = searchParams.get('addons');
        if (addonsParam) {
            const addonsList = addonsParam.split(',');
            // Map the IDs to full definition objects to render
            const fullAddonData = addonsList
                .map(id => addonDefinitions.find(a => a.id === id))
                .filter(Boolean); // removes undefined entries if arbitrary params were passed
            setIncludedAddons(fullAddonData);
        }
    }, [searchParams]);

    // Cleanup incompatible addons if Tier changes to Tier 1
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

        // Base Tier Processing
        if (selectedTier === 'essential') {
            oneTimeFee += 500;
            monthlyFee += 125;
            pageCount = '4-5 avg pages';
            pageMultiplier = 5;
        } else if (selectedTier === 'performance') {
            oneTimeFee += 2500;
            monthlyFee += 250;
            pageCount = '~10 avg pages';
            pageMultiplier = 10;
        } else if (selectedTier === 'enterprise') {
            oneTimeFee += 30000;
            pageCount = '50+ custom pages';
            pageMultiplier = 50;
        }

        // Addon Processing
        includedAddons.forEach(addon => {
            if (addon.id === 'creative' && selectedTier !== 'essential') { // Double check constraint
                oneTimeFee += 5000;
            } else if (addon.id === 'copywriting') {
                oneTimeFee += (200 * pageMultiplier);
            } else if (addon.id === 'branding') {
                oneTimeFee += 1000;
            } else if (addon.id === 'translation') {
                oneTimeFee += 500;
                monthlyFee += 45;
            }
        });

        return { oneTimeFee, monthlyFee, pageCount };
    };

    const estimate = calculateEstimate();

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
        { value: 'essential', label: 'Tier 1: Essential', subtext: '€500 setup + €125/mo' },
        { value: 'performance', label: 'Tier 2: Performance', subtext: '€2,500 setup + €250/mo' },
        { value: 'enterprise', label: 'Tier 3: Enterprise', subtext: 'Custom from €30k+' }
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
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.878-.788-1.47-1.761-1.643-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>
                        </div>
                        <div>
                            <p className="font-data text-xs text-textdark/50 tracking-widest font-bold mb-1">DIRECT MESSAGE</p>
                            <a href="https://wa.me/message/BLL3OKVECQCOD1" target="_blank" rel="noreferrer" className="font-sans text-xl font-medium hover:text-accent transition-colors">WhatsApp</a>
                            <p className="font-sans text-sm text-textdark/50 mt-1">Chat directly with the founder</p>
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

                {submitStatus === 'success' ? (
                    <div className="relative z-10 flex flex-col items-center justify-center py-20 text-center pb-24 h-full animate-in fade-in duration-500">
                        <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                            <Check size={40} />
                        </div>
                        <h3 className="font-heading text-3xl text-primary font-bold mb-4">Transmission Received</h3>
                        <p className="font-sans text-textdark/70 max-w-sm mb-8 mx-auto">We've received your inquiry. The studio will review your project parameters and revert within 24 hours.</p>
                        <button onClick={() => setSubmitStatus(null)} className="font-data text-xs text-accent uppercase tracking-widest font-bold hover:text-primary transition-colors">Send Another Message</button>
                    </div>
                ) : (
                    <form className="relative z-10 flex flex-col gap-6" onSubmit={handleSubmit}>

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
                    p-4 rounded-xl font-sans text-sm border flex flex-col gap-1 transition-all duration-300 relative text-left
                    ${selectedTier === tier.value
                                                ? 'bg-primary text-background border-primary shadow-md'
                                                : 'bg-background/50 border-primary/20 text-primary/70 hover:border-accent hover:text-primary'}
                  `}
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <span className={selectedTier === tier.value ? 'font-bold' : 'font-medium'}>{tier.label}</span>
                                            {selectedTier === tier.value && <Check size={16} className="text-accent" />}
                                        </div>
                                        <span className={`text-xs ${selectedTier === tier.value ? 'text-background/80' : 'text-primary/50'}`}>
                                            {tier.subtext}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Pre-Selected Add-ons Render */}
                        {includedAddons.length > 0 && (
                            <div className="flex flex-col gap-3 mb-2 pb-6 border-b border-primary/10">
                                <label className="font-data text-xs font-bold text-primary tracking-wider">REQUESTED ADD-ONS</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {includedAddons.map((addon) => (
                                        <div key={addon.id} className="bg-primary/5 border border-accent/20 rounded-xl p-4 flex items-start gap-3 relative overflow-hidden">
                                            <div className="w-5 h-5 rounded bg-accent text-background flex items-center justify-center shrink-0 mt-0.5">
                                                <Plus size={14} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <p className="font-sans font-bold text-primary text-sm">{addon.title}</p>
                                                    <span className="font-data text-[10px] text-accent font-bold tracking-widest uppercase">{addon.price}</span>
                                                </div>
                                                <p className="text-xs text-primary/60">{addon.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className="p-4 bg-red-50 text-red-600 rounded-xl font-sans text-sm border border-red-100">
                                Failed to send transmission. Please check your connection or contact us directly via email.
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="font-data text-xs font-bold text-primary tracking-wider">RESTAURANT NAME</label>
                                <input name="Restaurant Name" required type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder="e.g. The French Laundry" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="font-data text-xs font-bold text-primary tracking-wider">YOUR NAME</label>
                                <input name="Contact Name" required type="text" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder="John Doe" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="font-data text-xs font-bold text-primary tracking-wider">EMAIL ADDRESS</label>
                            <input name="Email" required type="email" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full" placeholder="john@restaurant.com" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="font-data text-xs font-bold text-primary tracking-wider">PROJECT SUMMARY</label>
                            <textarea name="Project Details" required rows="4" className="bg-background/50 border border-primary/20 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-accent transition-colors w-full resize-none" placeholder="We need to upgrade our booking flow and redesign the menu..."></textarea>
                        </div>

                        {/* Project Scope Estimate Block */}
                        {(selectedTier) && (
                            <div className="mt-4 p-6 bg-primary/5 border border-primary/10 rounded-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-xl -mr-10 -mt-10 pointer-events-none" />

                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                    <h4 className="font-data text-xs font-bold text-primary tracking-wider">PROJECT SCOPE ESTIMATE</h4>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-primary/10">
                                    <div>
                                        <p className="font-sans text-[10px] text-textdark/50 tracking-widest uppercase mb-1">Architecture Scale</p>
                                        <p className="font-sans font-bold text-sm text-primary">{estimate.pageCount}</p>
                                    </div>
                                    {selectedTier === 'enterprise' ? (
                                        <div className="col-span-1">
                                            <p className="font-sans text-[10px] text-textdark/50 tracking-widest uppercase mb-1">Estimated Setup</p>
                                            <p className="font-heading font-bold text-xl text-primary">€{estimate.oneTimeFee.toLocaleString()}+</p>
                                        </div>
                                    ) : (
                                        <>
                                            <div>
                                                <p className="font-sans text-[10px] text-textdark/50 tracking-widest uppercase mb-1">Estimated Setup</p>
                                                <p className="font-heading font-bold text-xl text-primary">€{estimate.oneTimeFee.toLocaleString()}</p>
                                            </div>
                                            <div>
                                                <p className="font-sans text-[10px] text-textdark/50 tracking-widest uppercase mt-4 mb-1">Monthly Retainer</p>
                                                <p className="font-heading font-bold text-lg text-primary">€{estimate.monthlyFee.toLocaleString()}<span className="text-sm font-normal text-primary/60">/mo</span></p>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <p className="font-sans text-[10px] text-primary/60 leading-relaxed italic">
                                    * Note: This is an automated estimate of your scope based on inputs ({selectedTier} + {includedAddons.length} addons). No payments are required until a formal project proposal is verified and kickoff commences. Tier 03 and specific custom features may require a tailored quote.
                                </p>
                            </div>
                        )}

                        {/* Bot Protection */}
                        <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                        <button disabled={isSubmitting} type="submit" className="magnetic-button w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center justify-center gap-3 mt-4 hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed">
                            <span className="relative z-10 flex items-center gap-2">
                                {isSubmitting ? 'Transmitting...' : 'Transmit Request'}
                                {!isSubmitting && <ArrowRight size={18} />}
                            </span>
                        </button>
                    </form>
                )}
            </div>

        </div>
    );
};

export default Contact;

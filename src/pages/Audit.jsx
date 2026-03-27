import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackFormSubmission } from '../utils/gtm';
import SEO from '../components/SEO';
import { useLang } from '../context/LanguageContext';
import { auditSeo, auditPage } from '../data/copy/audit';

const Audit = () => {
    const { t } = useLang();
    const containerRef = useRef(null);
    const [formStatus, setFormStatus] = useState('idle');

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('submitting');

        const ACCESS_KEY = "11e4cfd8-644d-4ef8-8dcc-64bb0622376f";

        const formData = new FormData(e.target);
        formData.append("access_key", ACCESS_KEY);
        formData.append("subject", t(auditPage.formSubject));

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            if (data.success) {
                trackFormSubmission('audit_request', {
                    platform: formData.get('Current Platform'),
                    booking_system: formData.get('Booking System'),
                });
                setFormStatus('success');
                e.target.reset();
            } else {
                console.error("Form error:", data);
                setFormStatus('idle');
                alert(t(auditPage.errorSubmit));
            }
        } catch (error) {
            console.error("Fetch error:", error);
            setFormStatus('idle');
            alert(t(auditPage.errorNetwork));
        }
    };

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen bg-background">
            <SEO
                title={t(auditSeo.title)}
                description={t(auditSeo.description)}
            />

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

                {/* Left Column: Context */}
                <div className="w-full lg:w-5/12 pt-10">
                    <span className="fade-up inline-block text-sm text-accent font-data tracking-widest uppercase mb-6">{t(auditPage.label)}</span>
                    <h1 className="fade-up font-heading font-bold text-fluid-hero text-primary tracking-tight leading-[1.1] mb-8">
                        {t(auditPage.heading)}
                    </h1>
                    <p className="fade-up text-xl text-textdark/70 leading-relaxed mb-12">
                        {t(auditPage.intro)}
                    </p>

                    <div className="fade-up bg-primary/5 rounded-[2rem] p-8 border border-primary/10">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-6">{t(auditPage.evaluateHeading)}</h3>
                        <ul className="space-y-4">
                            {auditPage.evaluateItems.map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={20} />
                                    <span className="text-textdark/80">{t(item)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right Column: Form */}
                <div className="w-full lg:w-7/12">
                    <div className="fade-up bg-white rounded-[3rem] p-8 md:p-14 shadow-2xl">
                        {formStatus === 'success' ? (
                            <div className="text-center py-20">
                                <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <CheckCircle2 size={48} className="text-accent" />
                                </div>
                                <h2 className="font-heading font-bold text-4xl text-primary mb-4 tracking-tight">{t(auditPage.successHeading)}</h2>
                                <p className="text-xl text-textdark/70">
                                    {t(auditPage.successBody)}
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="name" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">{t(auditPage.labelName)}</label>
                                        <input name="Name" required type="text" id="name" className="w-full bg-background border border-primary/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg" placeholder={t(auditPage.placeholderName)} />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="email" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">{t(auditPage.labelEmail)}</label>
                                        <input name="Email" required type="email" id="email" className="w-full bg-background border border-primary/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg" placeholder={t(auditPage.placeholderEmail)} />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="url" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">{t(auditPage.labelUrl)}</label>
                                    <input name="Website URL" required type="url" id="url" className="w-full bg-background border border-primary/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg" placeholder="https://example.com" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="platform" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">{t(auditPage.labelPlatform)}</label>
                                        <select name="Current Platform" required id="platform" className="w-full bg-background border border-primary/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg appearance-none">
                                            <option value="">{t(auditPage.selectPlatform)}</option>
                                            <option value="wordpress">WordPress</option>
                                            <option value="squarespace">Squarespace / Wix</option>
                                            <option value="shopify">Shopify</option>
                                            <option value="custom">Custom Built</option>
                                            <option value="other">{t(auditPage.optionNotSure)}</option>
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="booking" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">{t(auditPage.labelBooking)}</label>
                                        <select name="Booking System" required id="booking" className="w-full bg-background border border-primary/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg appearance-none">
                                            <option value="">{t(auditPage.selectBooking)}</option>
                                            <option value="sevenrooms">SevenRooms</option>
                                            <option value="opentable">OpenTable</option>
                                            <option value="resy">Resy</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="painpoints" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">{t(auditPage.labelPainpoints)}</label>
                                    <textarea name="Pain Points" id="painpoints" rows="4" className="w-full bg-background border border-primary/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg resize-none" placeholder={t(auditPage.placeholderPainpoints)}></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={formStatus === 'submitting'}
                                    className="w-full inline-flex justify-center items-center gap-3 bg-accent text-background px-10 py-6 rounded-xl font-bold text-xl hover:bg-primary transition-colors disabled:opacity-50"
                                >
                                    {formStatus === 'submitting' ? t(auditPage.submittingButton) : t(auditPage.submitButton)}
                                    {formStatus !== 'submitting' && <ArrowRight size={20} />}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Audit;

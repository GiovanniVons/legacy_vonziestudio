import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackFormSubmission } from '../utils/gtm';
import SEO from '../components/SEO';

const Audit = () => {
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

        const ACCESS_KEY = "11e4cfd8-644d-4ef8-8dcc-64bb0622376f"; // Existing key from Contact.jsx

        const formData = new FormData(e.target);
        formData.append("access_key", ACCESS_KEY);
        formData.append("subject", "New Technical Audit Request - Vonzie Studio");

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
                alert("There was an issue submitting your request. Please try again.");
            }
        } catch (error) {
            console.error("Fetch error:", error);
            setFormStatus('idle');
            alert("Network error. Please try again.");
        }
    };

    return (
        <div ref={containerRef} className="pt-32 pb-40 px-6 font-sans min-h-screen bg-background">
            <SEO
                title="Request a Technical Architecture Audit | Vonzie Studio"
                description="Stop losing restaurant reservations to slow load times. Request a comprehensive technical audit of your existing website architecture."
            />

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

                {/* Left Column: Context */}
                <div className="w-full lg:w-5/12 pt-10">
                    <span className="fade-up inline-block text-sm text-accent font-data tracking-widest uppercase mb-6">Technical Evaluation</span>
                    <h1 className="fade-up font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight leading-[1.1] mb-8">
                        Is your architecture costing you covers?
                    </h1>
                    <p className="fade-up text-xl text-textdark/70 leading-relaxed mb-12">
                        We perform deep-dive technical tear downs for high-volume hospitality groups. Submit your URL, and we'll analyze your Layout Shifts, Core Web Vitals, and reservation funnel friction points.
                    </p>

                    <div className="fade-up bg-primary/5 rounded-[2rem] p-8 border border-primary/10">
                        <h3 className="font-heading font-bold text-2xl text-primary mb-6">What we evaluate:</h3>
                        <ul className="space-y-4">
                            {[
                                "Cumulative Layout Shift (CLS) on mobile",
                                "Booking widget third-party blocking time",
                                "Semantic Search & JSON-LD implementation",
                                "Asset delivery and DOM size"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-accent flex-shrink-0 mt-0.5" size={20} />
                                    <span className="text-textdark/80">{item}</span>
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
                                <h2 className="font-heading font-bold text-4xl text-primary mb-4 tracking-tight">Audit Request Deployed</h2>
                                <p className="text-xl text-textdark/70">
                                    Our engineering team will run the diagnostics on your domain and be in touch with the technical brief shortly.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="name" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">Name</label>
                                        <input name="Name" required type="text" id="name" className="w-full bg-background border border-primary/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="email" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">Email</label>
                                        <input name="Email" required type="email" id="email" className="w-full bg-background border border-primary/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg" placeholder="john@restaurant.com" />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="url" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">Current Website URL</label>
                                    <input name="Website URL" required type="url" id="url" className="w-full bg-background border border-primary/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg" placeholder="https://example.com" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="platform" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">Current CMS/Platform</label>
                                        <select name="Current Platform" required id="platform" className="w-full bg-background border border-primary/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg appearance-none">
                                            <option value="">Select Platform...</option>
                                            <option value="wordpress">WordPress</option>
                                            <option value="squarespace">Squarespace / Wix</option>
                                            <option value="shopify">Shopify</option>
                                            <option value="custom">Custom Built</option>
                                            <option value="other">Not Sure / Other</option>
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="booking" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">Booking System</label>
                                        <select name="Booking System" required id="booking" className="w-full bg-background border border-primary/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg appearance-none">
                                            <option value="">Select Widget...</option>
                                            <option value="sevenrooms">SevenRooms</option>
                                            <option value="opentable">OpenTable</option>
                                            <option value="resy">Resy</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="painpoints" className="block text-sm font-bold tracking-widest uppercase font-data text-primary">Primary Pain Points (Optional)</label>
                                    <textarea name="Pain Points" id="painpoints" rows="4" className="w-full bg-background border border-primary/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-lg resize-none" placeholder="Is the site slow? Are mobile reservations dropping off?"></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={formStatus === 'submitting'}
                                    className="w-full inline-flex justify-center items-center gap-3 bg-accent text-background px-10 py-6 rounded-2xl font-bold text-xl hover:bg-primary transition-colors disabled:opacity-50"
                                >
                                    {formStatus === 'submitting' ? 'Deploying Request...' : 'Request Technical Audit'}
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

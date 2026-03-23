import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

const Builder = () => {
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));

    return (
        <section className="min-h-screen pt-40 pb-24 px-6 md:px-12 flex flex-col items-center">
            <SEO
                title="Configure Your Build | Vonzie Studio"
                description="Use our interactive builder to configure your restaurant website architecture and find the right tier for your business."
            />
            <div className="max-w-2xl w-full">
                <h1 className="text-4xl md:text-5xl font-sans font-bold tracking-tighter mb-4 text-center">
                    Configure Your <span className="font-serif italic font-normal text-primary">Build</span>
                </h1>
                <p className="text-center text-textdark/60 mb-12">
                    Step {step} of {totalSteps}
                </p>

                <div className="bg-ivory border border-primary/20 p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">

                    {/* Progress Bar */}
                    <div className="absolute top-0 left-0 h-1 bg-primary/20 w-full">
                        <div
                            className="h-full bg-primary transition-all duration-500 ease-out"
                            style={{ width: `${(step / totalSteps) * 100}%` }}
                        />
                    </div>

                    {step === 1 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-500">
                            <h3 className="text-2xl font-bold font-sans">What type of venue are you operating?</h3>
                            <div className="grid grid-cols-1 gap-4">
                                {['Cafe / Coffee Shop', 'Fine Dining', 'Casual Dining / Bistro', 'Multi-Location Franchise'].map(t => (
                                    <button key={t} onClick={nextStep} className="flex justify-between items-center p-4 rounded-xl border border-primary/20 bg-background hover:bg-white/5 hover:border-primary transition-colors text-left w-full group">
                                        <span className="font-medium">{t}</span>
                                        <ArrowRight className="w-4 h-4 text-textdark/30 group-hover:text-primary transition-colors" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-500">
                            <h3 className="text-2xl font-bold font-sans">What is your primary goal online?</h3>
                            <div className="grid grid-cols-1 gap-4">
                                {['Increase reservations seamlessly', 'Showcase our aesthetic and brand', 'Manage multiple locations', 'Sell merchandise or gift cards'].map(t => (
                                    <button key={t} onClick={nextStep} className="flex justify-between items-center p-4 rounded-xl border border-primary/20 bg-background hover:bg-white/5 hover:border-primary transition-colors text-left w-full group">
                                        <span className="font-medium">{t}</span>
                                        <ArrowRight className="w-4 h-4 text-textdark/30 group-hover:text-primary transition-colors" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-500">
                            <h3 className="text-2xl font-bold font-sans">Select a baseline tier.</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div onClick={nextStep} className="p-6 rounded-xl border border-primary/20 bg-background hover:bg-white/5 hover:border-primary transition-colors cursor-pointer group">
                                    <div className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Essential</div>
                                    <p className="text-sm text-textdark/60 mb-4">Perfect for single locations needing a massive upgrade.</p>
                                    <p className="font-data text-xs">€1,000 + €65/mo</p>
                                </div>
                                <div onClick={nextStep} className="p-6 rounded-xl border border-primary/50 bg-background hover:bg-white/5 hover:border-primary transition-colors cursor-pointer group relative overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-primary/10 text-primary text-[10px] font-data px-2 py-1 uppercase tracking-widest border-b border-l border-primary/20">Recommended</div>
                                    <div className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">Performance</div>
                                    <p className="text-sm text-textdark/60 mb-4">Native reservations, SEO heavy lifting, full analytics.</p>
                                    <p className="font-data text-xs">€2,500 + €175/mo</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="text-center space-y-6 animate-in zoom-in fade-in duration-700 pt-8 pb-4">
                            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
                            <h3 className="text-3xl font-bold font-sans">Configuration Ready</h3>
                            <p className="text-textdark/60 max-w-sm mx-auto">
                                We've matched you with the Performance tier based on your requirements. Let's schedule a 10-minute brief.
                            </p>
                            <button className="bg-primary text-white px-8 py-3 rounded-full font-bold mt-8 inline-block hover:scale-105 transition-transform">
                                Schedule Brief
                            </button>
                        </div>
                    )}

                </div>
            </div>
        </section>
    );
};

export default Builder;

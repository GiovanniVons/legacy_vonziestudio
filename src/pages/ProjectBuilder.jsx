import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, ArrowLeft, Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const questions = [
    {
        id: 1,
        title: "How many locations do you currently operate?",
        options: [
            { label: "1 location", weight: { small: 3, performance: 1, enterprise: 0 } },
            { label: "2 - 4 locations", weight: { small: 0, performance: 3, enterprise: 1 } },
            { label: "5+ locations", weight: { small: 0, performance: 0, enterprise: 3 } }
        ]
    },
    {
        id: 2,
        title: "What is the primary goal of your new website?",
        options: [
            { label: "A beautiful, fast menu and basic booking setup.", weight: { small: 3, performance: 0, enterprise: 0 } },
            { label: "Advanced booking flows, data tracking, and high conversions.", weight: { small: 0, performance: 3, enterprise: 1 } },
            { label: "A scalable system across multiple locations.", weight: { small: 0, performance: 1, enterprise: 3 } }
        ]
    },
    {
        id: 3,
        title: "How quickly do you need to go live?",
        options: [
            { label: "As soon as possible", weight: { small: 3, performance: 0, enterprise: 0 } },
            { label: "I have time for a custom build (~4 weeks)", weight: { small: 0, performance: 3, enterprise: 1 } },
            { label: "This is a long-term enterprise project.", weight: { small: 0, performance: 0, enterprise: 3 } }
        ]
    }
];

const addonOptions = [
    { id: 'express', title: 'Express 24-Hour Delivery', desc: 'Your Tier 1 website delivered within 24 hours. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.', price: '€500', tierRestriction: 'essential' },
    { id: 'creative', title: 'Web Experience Upgrade', desc: 'ALL-OUT interactive website experience.', price: '€5,000' },
    { id: 'copywriting', title: 'Professional Copywriting', desc: 'Done by a professional copywriter.', price: '€200 / page' },
    { id: 'branding', title: 'Full Branding Package', desc: 'Visual identity system for consistency including logo.', price: '€1,000' },
    { id: 'translation', title: 'Geolocation Translation', desc: 'Up to 3 languages translated, served based on visitor location.', price: '€500 + €45/mo' }
];

const ProjectBuilder = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [scores, setScores] = useState({ small: 0, performance: 0, enterprise: 0 });
    const [selectedAddons, setSelectedAddons] = useState([]);
    const [isFinished, setIsFinished] = useState(false);

    const contentRef = useRef(null);
    const totalSteps = questions.length + 1; // +1 for the addons step

    useEffect(() => {
        // Animate content on step change
        if (contentRef.current) {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
            );
        }
    }, [currentStep, isFinished]);

    const handleSelect = (weight) => {
        const newScores = {
            small: scores.small + weight.small,
            performance: scores.performance + weight.performance,
            enterprise: scores.enterprise + weight.enterprise,
        };
        setScores(newScores);
        setCurrentStep(currentStep + 1);
    };

    const toggleAddon = (id) => {
        setSelectedAddons(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const handleFinishAddons = () => {
        setIsFinished(true);
    };

    const getResult = () => {
        if (scores.enterprise >= 5) return "Tier 3: Enterprise & Chains";
        if (scores.performance >= 4) return "Tier 2: Performance";
        return "Tier 1: Small Restaurants & Cafes";
    };

    const getSubResult = () => {
        if (scores.enterprise >= 5) return "Custom platform architecture";
        if (scores.performance >= 4) return "€2,500 setup + €175/mo. Delivered in 4 weeks.";
        return "€1,000 setup + €65/mo. Delivered in 1 week.";
    };

    const resetBuilder = () => {
        setScores({ small: 0, performance: 0, enterprise: 0 });
        setSelectedAddons([]);
        setCurrentStep(0);
        setIsFinished(false);
    };

    const buildContactUrl = () => {
        const tier = scores.enterprise >= 5 ? 'enterprise' : scores.performance >= 4 ? 'performance' : 'essential';
        let url = `/contact?tier=${tier}`;
        if (selectedAddons.length > 0) {
            url += `&addons=${selectedAddons.join(',')}`;
        }
        return url;
    };

    return (
        <div className="pt-32 pb-24 px-6 min-h-[85vh] flex flex-col items-center justify-center">
            <SEO
                title="Project Builder | Vonzie Studio"
                description="Answer a few questions to find the right website package for your restaurant. Get matched with the perfect tier in under 2 minutes."
            />

            <div className="w-full max-w-2xl bg-white/60 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm backdrop-blur-sm relative overflow-hidden min-h-[400px] flex flex-col">
                {/* Progress Bar */}
                {!isFinished && (
                    <div className="w-full h-1 bg-primary/10 rounded-full mb-12 overflow-hidden">
                        <div
                            className="h-full bg-accent transition-all duration-500 ease-out"
                            style={{ width: `${((currentStep) / totalSteps) * 100}%` }}
                        />
                    </div>
                )}

                <div ref={contentRef} className="flex-grow flex flex-col justify-center">
                    {!isFinished ? (
                        currentStep < questions.length ? (
                            // Core Diagnostic Questions
                            <>
                                <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                                    Step {currentStep + 1} of {totalSteps}
                                </p>
                                <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                                    {questions[currentStep].title}
                                </h2>

                                <div className="space-y-3">
                                    {questions[currentStep].options.map((option, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSelect(option.weight)}
                                            className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                                        >
                                            <span className="font-sans text-lg text-primary relative z-10">{option.label}</span>
                                            <ChevronRight className="text-primary/30 group-hover:text-accent relative z-10 transition-colors shrink-0 ml-4" />
                                        </button>
                                    ))}
                                </div>
                            </>
                        ) : (
                            // Add-ons Selection Step
                            <>
                                <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                                    Step {currentStep + 1} of {totalSteps} (Optional)
                                </p>
                                <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4 leading-tight">
                                    Select Add-on Services (One-time fees)
                                </h2>
                                <p className="text-primary/70 mb-8">
                                    Enhance your architecture with specialized components.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                    {addonOptions
                                        .filter((addon) => {
                                            const currentTier = scores.enterprise >= 5 ? 'enterprise' : scores.performance >= 4 ? 'performance' : 'essential';
                                            if (addon.tierRestriction === 'essential' && currentTier !== 'essential') return false;
                                            return true;
                                        })
                                        .map((addon) => {
                                        const isSelected = selectedAddons.includes(addon.id);
                                        const currentTier = scores.enterprise >= 5 ? 'enterprise' : scores.performance >= 4 ? 'performance' : 'essential';
                                        const isDisabled = addon.id === 'creative' && currentTier === 'essential';

                                        return (
                                            <button
                                                key={addon.id}
                                                onClick={() => !isDisabled && toggleAddon(addon.id)}
                                                disabled={isDisabled}
                                                className={`text-left p-5 rounded-xl border transition-all duration-300 relative overflow-hidden 
                                                    ${isDisabled ? 'bg-primary/5 border-primary/10 opacity-60 cursor-not-allowed' :
                                                        isSelected ? 'bg-primary/5 border-accent shadow-sm' :
                                                            'bg-background/50 border-primary/10 hover:border-primary/30'}
                                                `}
                                            >
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <span className={`font-sans font-bold block ${isSelected ? 'text-primary' : 'text-primary/80'}`}>{addon.title}</span>
                                                        <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mt-1 block">{addon.price}</span>
                                                    </div>
                                                    {!isDisabled && (
                                                        <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border mt-0.5 ${isSelected ? 'bg-accent border-accent text-background' : 'border-primary/20 text-transparent'}`}>
                                                            <Check size={14} />
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="text-sm text-primary/60 leading-snug">{addon.desc}</p>
                                                {isDisabled && (
                                                    <p className="text-[10px] font-data font-bold text-accent uppercase tracking-widest mt-2 border-t border-primary/10 pt-2">
                                                        * Only relevant for Tier 02 and above
                                                    </p>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                <button
                                    onClick={handleFinishAddons}
                                    className="magnetic-button w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center justify-center gap-3 hover:bg-primary/90"
                                >
                                    <span className="relative z-10">Compile Results</span>
                                </button>
                            </>
                        )
                    ) : (
                        // Final Results View
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-primary/5 mx-auto flex items-center justify-center mb-6">
                                <div className="w-4 h-4 rounded-full bg-accent animate-pulse" />
                            </div>
                            <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-6 block">DIAGNOSTIC COMPLETE</p>
                            <h2 className="font-heading font-bold text-4xl mb-4 text-primary">Based on your parameters, we recommend:</h2>
                            <div className="bg-primary text-background rounded-[2rem] p-8 my-8 shadow-xl">
                                <h3 className="font-heading font-bold text-3xl mb-2">{getResult()}</h3>
                                <p className="font-sans text-background/70 mb-4">{getSubResult()}</p>

                                {selectedAddons.length > 0 && (
                                    <div className="border-t border-background/20 pt-4 mt-4 text-left">
                                        <p className="font-data text-[10px] tracking-widest uppercase text-background/50 mb-2">Included Add-ons:</p>
                                        <ul className="space-y-1">
                                            {selectedAddons.map(id => {
                                                const addon = addonOptions.find(a => a.id === id);
                                                return (
                                                    <li key={id} className="text-sm flex items-start justify-between gap-4 text-background/90 py-1">
                                                        <span className="flex items-center gap-2"><Plus size={14} className="text-accent shrink-0" /> {addon?.title}</span>
                                                        <span className="font-data text-xs opacity-70">{addon?.price}</span>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                                <Link
                                    to={buildContactUrl()}
                                    className="magnetic-button bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-[#B84E2D]"
                                >
                                    <span className="relative z-10">Proceed to Application</span>
                                </Link>
                                <button onClick={resetBuilder} className="magnetic-button border border-primary/20 bg-primary/5 text-primary px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/10 flex items-center justify-center gap-2">
                                    <span className="relative z-10 flex items-center gap-2"><ArrowLeft size={16} /> Re-Calculate</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectBuilder;

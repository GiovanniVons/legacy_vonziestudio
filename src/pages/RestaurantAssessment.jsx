import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, ArrowLeft, Check, Plus, ArrowRight, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackAssessmentStep, trackAssessmentComplete } from '../utils/gtm';
import SEO from '../components/SEO';

// --- DATA ---

const venueOptions = [
    { label: "Cafe / Lunchroom / Bakery", value: "cafe", weight: { small: 1, performance: 0, enterprise: 0 } },
    { label: "Casual Dining / Bistro", value: "casual-dining", weight: { small: 1, performance: 1, enterprise: 0 } },
    { label: "Fine Dining", value: "fine-dining", weight: { small: 0, performance: 2, enterprise: 0 } },
    { label: "Fast Casual / Takeaway-focused", value: "fast-casual", weight: { small: 1, performance: 0, enterprise: 0 } },
    { label: "Bar / Lounge", value: "bar-lounge", weight: { small: 1, performance: 1, enterprise: 0 } }
];

const locationOptions = [
    { label: "1 location", weight: { small: 3, performance: 1, enterprise: 0 } },
    { label: "2 - 4 locations", weight: { small: 0, performance: 3, enterprise: 1 } },
    { label: "5+ locations", weight: { small: 0, performance: 0, enterprise: 3 } }
];

const essentials = [
    { id: 'online-menu', label: 'A dynamic online menu (not a PDF)', solution: 'Digital Menus', solutionDesc: 'Structured, searchable, instant updates.' },
    { id: 'cookie-consent', label: 'Cookie consent & privacy compliance', solution: 'Vonzie Nexus', solutionDesc: 'Automated GDPR compliance from day one.' },
    { id: 'reservations', label: 'Online reservation system', solution: 'Vonzie ReMesa', solutionDesc: 'Zero per-cover fees. Built for restaurants.' },
    { id: 'mobile-optimized', label: 'Mobile-optimized design', solution: 'Mobile-first design', solutionDesc: 'Looks great on every screen.' },
    { id: 'fast-loading', label: 'Fast loading speed (under 3 seconds)', solution: 'Fast hosting', solutionDesc: 'Your site loads in under a second.' }
];

const goalOptions = [
    { label: "I want a great-looking website with my menu and a way for guests to book.", weight: { small: 3, performance: 0, enterprise: 0 } },
    { label: "I want to grow reservations, track what's working, and convert more visitors into guests.", weight: { small: 0, performance: 3, enterprise: 1 } },
    { label: "I operate multiple locations and need a system that scales with my brand.", weight: { small: 0, performance: 1, enterprise: 3 } }
];

const timelineOptions = [
    { label: "As soon as possible", weight: { small: 3, performance: 0, enterprise: 0 } },
    { label: "I have time for a custom build (~4 weeks)", weight: { small: 0, performance: 3, enterprise: 1 } },
    { label: "This is a long-term enterprise project.", weight: { small: 0, performance: 0, enterprise: 3 } }
];

const addonOptions = [
    { id: 'express', title: 'Express 24-Hour Delivery', desc: 'Your Tier 1 website delivered within 24 hours. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.', price: '€500', tierRestriction: 'essential' },
    { id: 'creative', title: 'Web Experience Upgrade', desc: 'ALL-OUT interactive website experience.', price: '€5,000' },
    { id: 'copywriting', title: 'Professional Copywriting', desc: 'Done by a professional copywriter.', price: '€200 / page' },
    { id: 'branding', title: 'Full Branding Package', desc: 'Visual identity system for consistency including logo.', price: '€1,000' },
    { id: 'translation', title: 'Geolocation Translation', desc: 'Up to 3 languages translated, served based on visitor location.', price: '€500 + €45/mo' }
];

// --- COMPONENT ---

const RestaurantAssessment = ({ standalone }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [scores, setScores] = useState({ small: 0, performance: 0, enterprise: 0 });
    const [venueType, setVenueType] = useState('');
    const [checkedEssentials, setCheckedEssentials] = useState([]);
    const [selectedAddons, setSelectedAddons] = useState([]);
    const [isFinished, setIsFinished] = useState(false);
    const [selections, setSelections] = useState([]); // Track selections for back navigation

    const contentRef = useRef(null);
    const totalSteps = standalone ? 5 : 6; // Skip add-ons in standalone mode

    useEffect(() => {
        if (contentRef.current) {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
            );
        }
    }, [currentStep, isFinished]);

    // --- HANDLERS ---

    const handleVenueSelect = (option) => {
        setVenueType(option.value);
        setScores(prev => ({
            small: prev.small + option.weight.small,
            performance: prev.performance + option.weight.performance,
            enterprise: prev.enterprise + option.weight.enterprise,
        }));
        setSelections(prev => [...prev, { step: 0, weight: option.weight, venueValue: option.value }]);
        setCurrentStep(1);
        trackAssessmentStep(1, totalSteps, 'venue_type', !!standalone);
    };

    const handleLocationSelect = (weight) => {
        setScores(prev => ({
            small: prev.small + weight.small,
            performance: prev.performance + weight.performance,
            enterprise: prev.enterprise + weight.enterprise,
        }));
        setSelections(prev => [...prev, { step: 1, weight }]);
        setCurrentStep(2);
        trackAssessmentStep(2, totalSteps, 'location_count', !!standalone);
    };

    const toggleEssential = (id) => {
        setCheckedEssentials(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const handleEssentialsContinue = () => {
        setSelections(prev => [...prev, { step: 2 }]);
        setCurrentStep(3);
        trackAssessmentStep(3, totalSteps, 'essentials_checklist', !!standalone);
    };

    const handleGoalSelect = (weight) => {
        setScores(prev => ({
            small: prev.small + weight.small,
            performance: prev.performance + weight.performance,
            enterprise: prev.enterprise + weight.enterprise,
        }));
        setSelections(prev => [...prev, { step: 3, weight }]);
        setCurrentStep(4);
        trackAssessmentStep(4, totalSteps, 'primary_goal', !!standalone);
    };

    const handleTimelineSelect = (weight) => {
        setScores(prev => ({
            small: prev.small + weight.small,
            performance: prev.performance + weight.performance,
            enterprise: prev.enterprise + weight.enterprise,
        }));
        setSelections(prev => [...prev, { step: 4, weight }]);
        trackAssessmentStep(5, totalSteps, 'timeline', !!standalone);
        if (standalone) {
            const updatedScores = {
                small: scores.small + weight.small,
                performance: scores.performance + weight.performance,
                enterprise: scores.enterprise + weight.enterprise,
            };
            const tier = updatedScores.enterprise >= 5 ? 'enterprise' : updatedScores.performance >= 4 ? 'performance' : 'essential';
            trackAssessmentComplete(tier, checkedEssentials.length, 0, true);
            setIsFinished(true);
        } else {
            setCurrentStep(5);
        }
    };

    const toggleAddon = (id) => {
        setSelectedAddons(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const handleFinishAddons = () => {
        trackAssessmentStep(6, totalSteps, 'addons', false);
        const tier = scores.enterprise >= 5 ? 'enterprise' : scores.performance >= 4 ? 'performance' : 'essential';
        trackAssessmentComplete(tier, checkedEssentials.length, selectedAddons.length, false);
        setIsFinished(true);
    };

    const handleBack = () => {
        if (currentStep === 0) return;

        const lastSelection = selections[selections.length - 1];
        if (!lastSelection) return;

        // Reverse the score adjustment if a weight was recorded
        if (lastSelection.weight) {
            setScores(prev => ({
                small: prev.small - lastSelection.weight.small,
                performance: prev.performance - lastSelection.weight.performance,
                enterprise: prev.enterprise - lastSelection.weight.enterprise,
            }));
        }

        // Reverse venue selection if going back from step 1
        if (lastSelection.step === 0) {
            setVenueType('');
        }

        setSelections(prev => prev.slice(0, -1));
        setCurrentStep(currentStep - 1);
    };

    // --- DERIVED ---

    // Inverted gap logic: checked = what they need (gaps), unchecked = what they already have
    const gaps = essentials.filter(e => checkedEssentials.includes(e.id));

    const getResult = () => {
        if (scores.enterprise >= 5) return "Tier 3: Enterprise & Chains";
        if (scores.performance >= 4) return "Tier 2: Performance";
        return "Tier 1: Essential";
    };

    const getSubResult = () => {
        if (scores.enterprise >= 5) return "Custom platform architecture";
        if (scores.performance >= 4) return "€2,500 setup + €175/mo. Delivered in 4 weeks.";
        return "€1,000 setup + €65/mo. Delivered in 1 week.";
    };

    const resetBuilder = () => {
        setScores({ small: 0, performance: 0, enterprise: 0 });
        setVenueType('');
        setCheckedEssentials([]);
        setSelectedAddons([]);
        setSelections([]);
        setCurrentStep(0);
        setIsFinished(false);
    };

    const buildContactUrl = () => {
        const tier = scores.enterprise >= 5 ? 'enterprise' : scores.performance >= 4 ? 'performance' : 'essential';
        const basePath = standalone ? '/ads/contact' : '/contact';
        let url = `${basePath}?tier=${tier}`;
        if (venueType) url += `&venue=${venueType}`;
        if (gaps.length > 0) url += `&gaps=${gaps.map(g => g.id).join(',')}`;
        if (selectedAddons.length > 0) url += `&addons=${selectedAddons.join(',')}`;
        return url;
    };

    const currentTier = scores.enterprise >= 5 ? 'enterprise' : scores.performance >= 4 ? 'performance' : 'essential';

    // --- RENDER STEPS ---

    const renderBackButton = () => {
        if (currentStep === 0) return null;
        return (
            <button
                onClick={handleBack}
                className="flex items-center gap-1.5 text-primary/50 hover:text-primary text-sm font-sans mb-4 transition-colors"
            >
                <ArrowLeft size={14} /> Back
            </button>
        );
    };

    const renderStep = () => {
        // Step 0: Venue Type
        if (currentStep === 0) {
            return (
                <>
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        Step 1 of {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        What type of establishment do you run?
                    </h2>
                    <div className="space-y-3">
                        {venueOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleVenueSelect(option)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-2xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{option.label}</span>
                                <ChevronRight className="text-primary/30 group-hover:text-accent relative z-10 transition-colors shrink-0 ml-4" />
                            </button>
                        ))}
                    </div>
                </>
            );
        }

        // Step 1: Location Count
        if (currentStep === 1) {
            return (
                <>
                    {renderBackButton()}
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        Step 2 of {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        How many locations do you currently operate?
                    </h2>
                    <div className="space-y-3">
                        {locationOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleLocationSelect(option.weight)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-2xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{option.label}</span>
                                <ChevronRight className="text-primary/30 group-hover:text-accent relative z-10 transition-colors shrink-0 ml-4" />
                            </button>
                        ))}
                    </div>
                </>
            );
        }

        // Step 2: Gap Assessment (inverted framing)
        if (currentStep === 2) {
            return (
                <>
                    {renderBackButton()}
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        Step 3 of {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4 leading-tight">
                        Which of these does your restaurant need?
                    </h2>
                    <p className="text-primary/70 mb-8">
                        Select everything you'd like included in your new website.
                    </p>

                    <div className="space-y-3 mb-8">
                        {essentials.map((item) => {
                            const isChecked = checkedEssentials.includes(item.id);
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => toggleEssential(item.id)}
                                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4
                                        ${isChecked
                                            ? 'bg-primary/5 border-primary/30'
                                            : 'bg-background/50 border-primary/10 hover:border-primary/20'}
                                    `}
                                >
                                    <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors
                                        ${isChecked
                                            ? 'bg-primary border-primary text-background'
                                            : 'border-primary/20 text-transparent'}
                                    `}>
                                        <Check size={14} />
                                    </div>
                                    <span className={`font-sans text-lg ${isChecked ? 'text-primary' : 'text-primary/70'}`}>
                                        {item.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <button
                        onClick={handleEssentialsContinue}
                        className="magnetic-button w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center justify-center gap-3 hover:bg-primary/90"
                    >
                        <span className="relative z-10">Continue</span>
                    </button>
                </>
            );
        }

        // Step 3: Primary Goal
        if (currentStep === 3) {
            return (
                <>
                    {renderBackButton()}
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        Step 4 of {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        What is the primary goal of your new website?
                    </h2>
                    <div className="space-y-3">
                        {goalOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleGoalSelect(option.weight)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-2xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{option.label}</span>
                                <ChevronRight className="text-primary/30 group-hover:text-accent relative z-10 transition-colors shrink-0 ml-4" />
                            </button>
                        ))}
                    </div>
                </>
            );
        }

        // Step 4: Timeline
        if (currentStep === 4) {
            return (
                <>
                    {renderBackButton()}
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        Step 5 of {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        How quickly do you need to go live?
                    </h2>
                    <div className="space-y-3">
                        {timelineOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleTimelineSelect(option.weight)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-2xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{option.label}</span>
                                <ChevronRight className="text-primary/30 group-hover:text-accent relative z-10 transition-colors shrink-0 ml-4" />
                            </button>
                        ))}
                    </div>
                </>
            );
        }

        // Step 5: Add-ons (only shown when not standalone)
        if (currentStep === 5 && !standalone) {
            return (
                <>
                    {renderBackButton()}
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        Step {totalSteps} of {totalSteps} (Optional)
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4 leading-tight">
                        Select Add-on Services
                    </h2>
                    <p className="text-primary/70 mb-8">
                        Enhance your architecture with specialized components.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {addonOptions
                            .filter((addon) => {
                                // Express only shows when Tier 1 (essential) is recommended
                                if (addon.tierRestriction === 'essential' && currentTier !== 'essential') return false;
                                return true;
                            })
                            .map((addon) => {
                            const isSelected = selectedAddons.includes(addon.id);
                            const isDisabled = addon.id === 'creative' && currentTier === 'essential';

                            return (
                                <button
                                    key={addon.id}
                                    onClick={() => !isDisabled && toggleAddon(addon.id)}
                                    disabled={isDisabled}
                                    className={`text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden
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
                                            <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border mt-0.5 ${isSelected ? 'bg-accent border-accent text-background' : 'border-primary/20 text-transparent'}`}>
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
            );
        }
    };

    // --- RESULTS ---

    const renderResults = () => (
        <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/5 mx-auto flex items-center justify-center mb-6">
                <div className="w-4 h-4 rounded-full bg-accent animate-pulse" />
            </div>
            <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-6 block">ASSESSMENT COMPLETE</p>
            <h2 className="font-heading font-bold text-4xl mb-4 text-primary">Based on your answers, we recommend:</h2>

            {/* Tier Result Card */}
            <div className="bg-primary text-background rounded-[2rem] p-8 my-8 shadow-xl">
                <h3 className="font-heading font-bold text-3xl mb-2">{getResult()}</h3>
                <p className="font-sans text-background/70 mb-4">{getSubResult()}</p>

                {/* ROI microcopy for Tier 1 */}
                {currentTier === 'essential' && (
                    <p className="font-sans text-sm text-background/50 mb-4 italic">
                        If your website brings in just 3 extra guests per week at €30 average, that's €4,680/year — a 468% return on your €1,000 investment.
                    </p>
                )}

                {/* Gap Analysis Section */}
                {gaps.length > 0 ? (
                    <div className="border-t border-background/20 pt-6 mt-4 text-left">
                        <div className="flex items-center gap-2 mb-4">
                            <AlertCircle size={16} className="text-accent" />
                            <p className="font-data text-[10px] tracking-widest uppercase text-accent font-bold">
                                {gaps.length} feature{gaps.length !== 1 ? 's' : ''} you need — all included
                            </p>
                        </div>
                        <div className="space-y-4">
                            {gaps.map((gap) => (
                                <div key={gap.id} className="bg-background/5 rounded-xl p-4">
                                    <p className="text-sm text-background/60 mb-1">{gap.label}</p>
                                    <div className="flex items-center gap-2">
                                        <ArrowRight size={14} className="text-accent shrink-0" />
                                        <p className="text-sm text-background font-medium">
                                            Included: <span className="text-accent">{gap.solution}</span>
                                        </p>
                                    </div>
                                    <p className="text-xs text-background/40 mt-1">{gap.solutionDesc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="border-t border-background/20 pt-4 mt-4 text-left">
                        <div className="flex items-center gap-2 mb-2">
                            <Check size={16} className="text-accent" />
                            <p className="font-data text-[10px] tracking-widest uppercase text-accent font-bold">
                                All essentials covered
                            </p>
                        </div>
                        <p className="text-sm text-background/60">
                            Your current setup covers all essentials. Here's how we'll elevate it further.
                        </p>
                    </div>
                )}

                {/* Add-ons */}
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

            {/* What happens next */}
            <p className="text-primary/60 text-sm mb-8">
                Fill in your restaurant details on the next page. We handle everything from there.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                    to={buildContactUrl()}
                    className="magnetic-button bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-accent/90"
                >
                    <span className="relative z-10">Get Started</span>
                </Link>
                <button onClick={resetBuilder} className="magnetic-button border border-primary/20 bg-primary/5 text-primary px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/10 flex items-center justify-center gap-2">
                    <span className="relative z-10 flex items-center gap-2"><ArrowLeft size={16} /> Re-Calculate</span>
                </button>
            </div>
        </div>
    );

    // --- MAIN RENDER ---

    return (
        <div className={standalone ? 'min-h-screen bg-background' : ''}>
            <SEO
                title="Restaurant Website Assessment | Vonzie Studio"
                description="Find out which website package fits your restaurant. Takes 60 seconds."
                noindex={standalone}
            />

            {/* Minimal header for standalone mode */}
            {standalone && (
                <div className="px-6 py-6 flex justify-center">
                    <Link to="/ads/restaurant-website" className="font-data text-primary/60 text-sm tracking-[0.2em] hover:text-primary transition-colors">
                        VONZIE STUDIO.
                    </Link>
                </div>
            )}

            <div className={`${standalone ? 'pt-4 pb-24' : 'pt-32 pb-24'} px-6 min-h-[85vh] flex flex-col items-center justify-center`}>
                <div className="w-full max-w-2xl bg-white/60 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm backdrop-blur-sm relative overflow-hidden min-h-[400px] flex flex-col">
                    {/* Progress Bar */}
                    {!isFinished && (
                        <div className="w-full h-1 bg-primary/10 rounded-full mb-12 overflow-hidden">
                            <div
                                className="h-full bg-accent transition-all duration-500 ease-out"
                                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                            />
                        </div>
                    )}

                    <div ref={contentRef} className="flex-grow flex flex-col justify-center">
                        {isFinished ? renderResults() : renderStep()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurantAssessment;

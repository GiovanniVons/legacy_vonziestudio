import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, ArrowLeft, Check, Plus, ArrowRight, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import LangLink from '../components/LangLink';
import { trackAssessmentStep, trackAssessmentComplete } from '../utils/gtm';
import SEO from '../components/SEO';
import { useLangOptional } from '../context/LanguageContext';
import {
    assessmentSeo, assessmentVenueOptions, assessmentLocationOptions,
    assessmentEssentials, assessmentGoalOptions, assessmentTimelineOptions,
    assessmentAddons, assessmentUI, assessmentResults,
} from '../data/copy/assessment';

const RestaurantAssessment = ({ standalone }) => {
    const { lang, t } = useLangOptional();
    const NavLink = standalone ? Link : LangLink;

    const [currentStep, setCurrentStep] = useState(0);
    const [scores, setScores] = useState({ small: 0, performance: 0, enterprise: 0 });
    const [venueType, setVenueType] = useState('');
    const [checkedEssentials, setCheckedEssentials] = useState([]);
    const [selectedAddons, setSelectedAddons] = useState([]);
    const [isFinished, setIsFinished] = useState(false);
    const [selections, setSelections] = useState([]);

    const contentRef = useRef(null);
    const totalSteps = standalone ? 5 : 6;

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

        if (lastSelection.weight) {
            setScores(prev => ({
                small: prev.small - lastSelection.weight.small,
                performance: prev.performance - lastSelection.weight.performance,
                enterprise: prev.enterprise - lastSelection.weight.enterprise,
            }));
        }

        if (lastSelection.step === 0) {
            setVenueType('');
        }

        setSelections(prev => prev.slice(0, -1));
        setCurrentStep(currentStep - 1);
    };

    // --- DERIVED ---

    const gaps = assessmentEssentials.filter(e => checkedEssentials.includes(e.id));

    const getResult = () => {
        if (scores.enterprise >= 5) return t(assessmentResults.tier3.title);
        if (scores.performance >= 4) return t(assessmentResults.tier2.title);
        return t(assessmentResults.tier1.title);
    };

    const getSubResult = () => {
        if (scores.enterprise >= 5) return t(assessmentResults.tier3.sub);
        if (scores.performance >= 4) return t(assessmentResults.tier2.sub);
        return t(assessmentResults.tier1.sub);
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
                <ArrowLeft size={14} /> {t(assessmentUI.back)}
            </button>
        );
    };

    const renderStep = () => {
        // Step 0: Venue Type
        if (currentStep === 0) {
            return (
                <>
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        {t(assessmentUI.stepOf)} 1 {t(assessmentUI.of)} {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        {t(assessmentUI.venueHeading)}
                    </h2>
                    <div className="space-y-3">
                        {assessmentVenueOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleVenueSelect(option)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{t(option.label)}</span>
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
                        {t(assessmentUI.stepOf)} 2 {t(assessmentUI.of)} {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        {t(assessmentUI.locationHeading)}
                    </h2>
                    <div className="space-y-3">
                        {assessmentLocationOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleLocationSelect(option.weight)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{t(option.label)}</span>
                                <ChevronRight className="text-primary/30 group-hover:text-accent relative z-10 transition-colors shrink-0 ml-4" />
                            </button>
                        ))}
                    </div>
                </>
            );
        }

        // Step 2: Gap Assessment
        if (currentStep === 2) {
            return (
                <>
                    {renderBackButton()}
                    <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4 uppercase">
                        {t(assessmentUI.stepOf)} 3 {t(assessmentUI.of)} {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4 leading-tight">
                        {t(assessmentUI.essentialsHeading)}
                    </h2>
                    <p className="text-primary/70 mb-8">
                        {t(assessmentUI.essentialsSubheading)}
                    </p>

                    <div className="space-y-3 mb-8">
                        {assessmentEssentials.map((item) => {
                            const isChecked = checkedEssentials.includes(item.id);
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => toggleEssential(item.id)}
                                    className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center gap-4
                                        ${isChecked
                                            ? 'bg-primary/5 border-primary/30'
                                            : 'bg-background/50 border-primary/10 hover:border-primary/20'}
                                    `}
                                >
                                    <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors
                                        ${isChecked
                                            ? 'bg-primary border-primary text-background'
                                            : 'border-primary/20 text-transparent'}
                                    `}>
                                        <Check size={14} />
                                    </div>
                                    <span className={`font-sans text-lg ${isChecked ? 'text-primary' : 'text-primary/70'}`}>
                                        {t(item.label)}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <button
                        onClick={handleEssentialsContinue}
                        className="magnetic-button w-full bg-primary text-background px-6 py-4 rounded-[2rem] font-sans font-medium text-lg flex items-center justify-center gap-3 hover:bg-primary/90"
                    >
                        <span className="relative z-10">{t(assessmentUI.continue)}</span>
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
                        {t(assessmentUI.stepOf)} 4 {t(assessmentUI.of)} {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        {t(assessmentUI.goalHeading)}
                    </h2>
                    <div className="space-y-3">
                        {assessmentGoalOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleGoalSelect(option.weight)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{t(option.label)}</span>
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
                        {t(assessmentUI.stepOf)} 5 {t(assessmentUI.of)} {totalSteps}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                        {t(assessmentUI.timelineHeading)}
                    </h2>
                    <div className="space-y-3">
                        {assessmentTimelineOptions.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleTimelineSelect(option.weight)}
                                className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                            >
                                <span className="font-sans text-lg text-primary relative z-10">{t(option.label)}</span>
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
                        {t(assessmentUI.stepOf)} {totalSteps} {t(assessmentUI.of)} {totalSteps} {t(assessmentUI.optional)}
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4 leading-tight">
                        {t(assessmentUI.addonsHeading)}
                    </h2>
                    <p className="text-primary/70 mb-8">
                        {t(assessmentUI.addonsSubheading)}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {assessmentAddons
                            .filter((addon) => {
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
                                    className={`text-left p-5 rounded-xl border transition-all duration-300 relative overflow-hidden
                                        ${isDisabled ? 'bg-primary/5 border-primary/10 opacity-60 cursor-not-allowed' :
                                            isSelected ? 'bg-primary/5 border-accent shadow-sm' :
                                                'bg-background/50 border-primary/10 hover:border-primary/30'}
                                    `}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className={`font-sans font-bold block ${isSelected ? 'text-primary' : 'text-primary/80'}`}>{t(addon.title)}</span>
                                            <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mt-1 block">{addon.price}</span>
                                        </div>
                                        {!isDisabled && (
                                            <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border mt-0.5 ${isSelected ? 'bg-accent border-accent text-background' : 'border-primary/20 text-transparent'}`}>
                                                <Check size={14} />
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm text-primary/60 leading-snug">{t(addon.desc)}</p>
                                    {isDisabled && (
                                        <p className="text-[10px] font-data font-bold text-accent uppercase tracking-widest mt-2 border-t border-primary/10 pt-2">
                                            {t(assessmentUI.tierRestrictionNote)}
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
                        <span className="relative z-10">{t(assessmentUI.compileResults)}</span>
                    </button>
                </>
            );
        }
    };

    // --- RESULTS ---

    const featuresNeededFn = assessmentUI.featuresNeeded[lang] || assessmentUI.featuresNeeded.en;

    const renderResults = () => (
        <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/5 mx-auto flex items-center justify-center mb-6">
                <div className="w-4 h-4 rounded-full bg-accent animate-pulse" />
            </div>
            <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-6 block">{t(assessmentUI.assessmentComplete)}</p>
            <h2 className="font-heading font-bold text-4xl mb-4 text-primary">{t(assessmentUI.recommendHeading)}</h2>

            {/* Tier Result Card */}
            <div className="bg-primary text-background rounded-[2rem] p-8 my-8 shadow-xl">
                <h3 className="font-heading font-bold text-3xl mb-2">{getResult()}</h3>
                <p className="font-sans text-background/70 mb-4">{getSubResult()}</p>

                {/* ROI microcopy for Tier 1 */}
                {currentTier === 'essential' && (
                    <p className="font-sans text-sm text-background/50 mb-4 italic">
                        {t(assessmentUI.roiMicrocopy)}
                    </p>
                )}

                {/* Gap Analysis Section */}
                {gaps.length > 0 ? (
                    <div className="border-t border-background/20 pt-6 mt-4 text-left">
                        <div className="flex items-center gap-2 mb-4">
                            <AlertCircle size={16} className="text-accent" />
                            <p className="font-data text-[10px] tracking-widest uppercase text-accent font-bold">
                                {featuresNeededFn(gaps.length)}
                            </p>
                        </div>
                        <div className="space-y-4">
                            {gaps.map((gap) => (
                                <div key={gap.id} className="bg-background/5 rounded-xl p-4">
                                    <p className="text-sm text-background/60 mb-1">{t(gap.label)}</p>
                                    <div className="flex items-center gap-2">
                                        <ArrowRight size={14} className="text-accent shrink-0" />
                                        <p className="text-sm text-background font-medium">
                                            {t(assessmentUI.included)} <span className="text-accent">{t(gap.solution)}</span>
                                        </p>
                                    </div>
                                    <p className="text-xs text-background/40 mt-1">{t(gap.solutionDesc)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="border-t border-background/20 pt-4 mt-4 text-left">
                        <div className="flex items-center gap-2 mb-2">
                            <Check size={16} className="text-accent" />
                            <p className="font-data text-[10px] tracking-widest uppercase text-accent font-bold">
                                {t(assessmentUI.allEssentialsCovered)}
                            </p>
                        </div>
                        <p className="text-sm text-background/60">
                            {t(assessmentUI.allEssentialsDesc)}
                        </p>
                    </div>
                )}

                {/* Add-ons */}
                {selectedAddons.length > 0 && (
                    <div className="border-t border-background/20 pt-4 mt-4 text-left">
                        <p className="font-data text-[10px] tracking-widest uppercase text-background/50 mb-2">{t(assessmentUI.includedAddons)}</p>
                        <ul className="space-y-1">
                            {selectedAddons.map(id => {
                                const addon = assessmentAddons.find(a => a.id === id);
                                return (
                                    <li key={id} className="text-sm flex items-start justify-between gap-4 text-background/90 py-1">
                                        <span className="flex items-center gap-2"><Plus size={14} className="text-accent shrink-0" /> {t(addon?.title)}</span>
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
                {t(assessmentUI.whatHappensNext)}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <NavLink
                    to={buildContactUrl()}
                    className="magnetic-button bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-[#B84E2D]"
                >
                    <span className="relative z-10">{t(assessmentUI.getStarted)}</span>
                </NavLink>
                <button onClick={resetBuilder} className="magnetic-button border border-primary/20 bg-primary/5 text-primary px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-primary/10 flex items-center justify-center gap-2">
                    <span className="relative z-10 flex items-center gap-2"><ArrowLeft size={16} /> {t(assessmentUI.recalculate)}</span>
                </button>
            </div>
        </div>
    );

    // --- MAIN RENDER ---

    return (
        <div className={standalone ? 'min-h-screen bg-background' : ''}>
            <SEO
                title={t(assessmentSeo.title)}
                description={t(assessmentSeo.description)}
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

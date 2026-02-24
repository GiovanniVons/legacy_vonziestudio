import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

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
            { label: "Scalable architecture across regions and complex API integrations.", weight: { small: 0, performance: 1, enterprise: 3 } }
        ]
    },
    {
        id: 3,
        title: "How quickly do you need to go live?",
        options: [
            { label: "As soon as possible (Within days)", weight: { small: 3, performance: 0, enterprise: 0 } },
            { label: "I have time for a custom build (~4 weeks)", weight: { small: 0, performance: 3, enterprise: 1 } },
            { label: "This is a long-term enterprise project.", weight: { small: 0, performance: 0, enterprise: 3 } }
        ]
    }
];

const ProjectBuilder = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [scores, setScores] = useState({ small: 0, performance: 0, enterprise: 0 });
    const [isFinished, setIsFinished] = useState(false);

    const contentRef = useRef(null);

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

        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setIsFinished(true);
        }
    };

    const getResult = () => {
        if (scores.enterprise >= 5) return "Tier 3: Enterprise & Chains";
        if (scores.performance >= 4) return "Tier 2: Performance";
        return "Tier 1: Small Restaurants & Cafes";
    };

    const getSubResult = () => {
        if (scores.enterprise >= 5) return "Custom platform architecture starting from ~€30k+";
        if (scores.performance >= 4) return "€2,500 setup + €250/mo. Delivered in 4 weeks.";
        return "€500 setup + €125/mo. Delivered in 1 day.";
    };

    const resetBuilder = () => {
        setScores({ small: 0, performance: 0, enterprise: 0 });
        setCurrentStep(0);
        setIsFinished(false);
    };

    return (
        <div className="pt-32 pb-24 px-6 min-h-[85vh] flex flex-col items-center justify-center">

            <div className="w-full max-w-2xl bg-white/60 border border-primary/10 rounded-[3rem] p-8 md:p-12 shadow-sm backdrop-blur-sm relative overflow-hidden min-h-[400px] flex flex-col">
                {/* Progress Bar */}
                {!isFinished && (
                    <div className="w-full h-1 bg-primary/10 rounded-full mb-12 overflow-hidden">
                        <div
                            className="h-full bg-accent transition-all duration-500 ease-out"
                            style={{ width: `${((currentStep) / questions.length) * 100}%` }}
                        />
                    </div>
                )}

                <div ref={contentRef} className="flex-grow flex flex-col justify-center">
                    {!isFinished ? (
                        <>
                            <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-4">
                                QUESTION {currentStep + 1} OF {questions.length}
                            </p>
                            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-8 leading-tight">
                                {questions[currentStep].title}
                            </h2>

                            <div className="space-y-3">
                                {questions[currentStep].options.map((option, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSelect(option.weight)}
                                        className="w-full text-left bg-background/50 hover:bg-white border border-primary/10 hover:border-accent p-6 rounded-2xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
                                    >
                                        <span className="font-sans text-lg text-primary relative z-10">{option.label}</span>
                                        <ChevronRight className="text-primary/30 group-hover:text-accent relative z-10 transition-colors shrink-0 ml-4" />
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-primary/5 mx-auto flex items-center justify-center mb-6">
                                <div className="w-4 h-4 rounded-full bg-accent animate-pulse" />
                            </div>
                            <p className="font-data text-xs text-primary/50 tracking-widest font-bold mb-6 block">DIAGNOSTIC COMPLETE</p>
                            <h2 className="font-heading font-bold text-4xl mb-4 text-primary">Based on your parameters, we recommend:</h2>
                            <div className="bg-primary text-background rounded-[2rem] p-8 my-8 shadow-xl">
                                <h3 className="font-heading font-bold text-3xl mb-2">{getResult()}</h3>
                                <p className="font-sans text-background/70">{getSubResult()}</p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                                <Link
                                    to={`/contact?tier=${scores.enterprise >= 5 ? 'enterprise' : scores.performance >= 4 ? 'performance' : 'essential'}`}
                                    className="magnetic-button bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-accent/90"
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

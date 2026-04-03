import React from 'react';
import { useLang } from '../context/LanguageContext';
import TierDetailLayout from '../components/TierDetailLayout';
import { offerPerformanceSeo, offerPerformance } from '../data/copy/offers';

const OfferPerformance = () => {
    const { t } = useLang();

    return (
        <TierDetailLayout seo={offerPerformanceSeo} data={offerPerformance} theme="dark">
            {/* Differentiator: Why 3-4 weeks */}
            <h3 className="font-heading text-2xl font-bold text-background mb-8">
                {t(offerPerformance.differentiatorHeading)}
            </h3>
            <div className="relative border-l border-background/20 ml-4 space-y-8 py-2">
                {offerPerformance.differentiatorSteps.map((step, i) => (
                    <div key={i} className="relative pl-10">
                        <div className={`absolute top-1 left-[-17px] w-8 h-8 rounded-full flex items-center justify-center font-data text-xs font-bold ${
                            i === offerPerformance.differentiatorSteps.length - 1
                                ? 'bg-accent text-background shadow-[0_0_12px_rgba(204,88,51,0.4)]'
                                : 'bg-primary border-2 border-background/30 text-background'
                        }`}>{i + 1}</div>
                        <h4 className="font-heading font-bold text-lg text-background mb-1">
                            {t(step.title)}
                        </h4>
                        <p className="text-background/70 text-sm">
                            {t(step.desc)}
                        </p>
                    </div>
                ))}
            </div>
        </TierDetailLayout>
    );
};

export default OfferPerformance;

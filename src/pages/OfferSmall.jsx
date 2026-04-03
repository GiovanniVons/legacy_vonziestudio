import React from 'react';
import { useLang } from '../context/LanguageContext';
import TierDetailLayout from '../components/TierDetailLayout';
import { offerSmallSeo, offerSmall } from '../data/copy/offers';

const OfferSmall = () => {
    const { t } = useLang();

    return (
        <TierDetailLayout seo={offerSmallSeo} data={offerSmall}>
            {/* Differentiator: Express 24-Hour Delivery */}
            <div className="bg-primary/5 border border-primary/15 rounded-[2rem] p-6 md:p-8">
                <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="flex-shrink-0">
                        <p className="font-heading text-lg font-bold text-primary">
                            {t(offerSmall.differentiatorHeading)}
                        </p>
                        <p className="font-data text-xs text-accent font-bold tracking-widest uppercase mt-2">
                            {t(offerSmall.differentiatorTimeline)}
                        </p>
                    </div>
                    <div className="md:border-l md:border-primary/10 md:pl-6 flex-grow">
                        <p className="text-textdark/70 text-sm leading-relaxed">
                            {t(offerSmall.differentiatorBody)}
                        </p>
                    </div>
                </div>
            </div>
        </TierDetailLayout>
    );
};

export default OfferSmall;

import React from 'react';
import { Check } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import LangLink from '../components/LangLink';
import TierDetailLayout from '../components/TierDetailLayout';
import { offerMultiSeo, offerMulti } from '../data/copy/offers';

const OfferMulti = () => {
    const { t } = useLang();

    return (
        <TierDetailLayout seo={offerMultiSeo} data={offerMulti}>
            {/* Webflow credential */}
            <LangLink to="/webflow" className="flex items-center gap-3 mb-10 group">
                <img
                    src="/assets/certified_partner_badge_blue.svg"
                    alt={t(offerMulti.webflowBadgeAlt)}
                    className="h-8 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <span className="font-data text-xs text-textdark/50 group-hover:text-accent tracking-widest uppercase transition-colors">
                    {t(offerMulti.webflowLabel)}
                </span>
            </LangLink>

            {/* Differentiator: Scalability narrative */}
            <div className="max-w-2xl">
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                    {t(offerMulti.differentiatorHeading)}
                </h3>
                <p className="text-textdark/70 leading-relaxed mb-8">
                    {t(offerMulti.differentiatorBody)}
                </p>
                <ul className="space-y-3">
                    {offerMulti.differentiatorPoints.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-textdark/80">
                            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                                <Check size={12} strokeWidth={3} />
                            </div>
                            <span className="font-sans font-medium">{t(point)}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </TierDetailLayout>
    );
};

export default OfferMulti;

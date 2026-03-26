import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';
import { useLang } from '../context/LanguageContext';
import { projectRemesa } from '../data/copy/projects';

const ProjectRemesa = () => {
    const { t } = useLang();
    const d = projectRemesa;

    return (
        <CaseStudyLayout
            meta={{
                title: d.meta.title,
                seoTitle: t(d.meta.seoTitle),
                seoDescription: t(d.meta.seoDescription),
                seoUrl: d.meta.seoUrl,
                seoImage: d.meta.seoImage,
                seoKeywords: t(d.meta.seoKeywords),
                schemaName: d.meta.schemaName,
                schemaGenre: typeof d.meta.schemaGenre === 'object' ? t(d.meta.schemaGenre) : d.meta.schemaGenre,
                client: d.meta.client,
                tier: d.meta.tier,
                tierBadge: {
                    label: d.meta.tierBadge.label,
                    subtitle: typeof d.meta.tierBadge.subtitle === 'object' ? t(d.meta.tierBadge.subtitle) : d.meta.tierBadge.subtitle,
                },
                siteUrl: d.meta.siteUrl,
                location: typeof d.meta.location === 'object' ? t(d.meta.location) : d.meta.location,
                industry: t(d.meta.industry),
            }}
            heroImage={{
                src: d.heroImage.src,
                alt: t(d.heroImage.alt),
            }}
            overview={d.overview.map(p => t(p))}
            challengeIntro={t(d.challengeIntro)}
            challenges={d.challenges.map(c => ({
                label: t(c.label),
                text: t(c.text),
            }))}
            solutionIntro={t(d.solutionIntro)}
            features={d.features.map(f => ({
                title: t(f.title),
                desc: t(f.desc),
            }))}
            resultsTitle={t(d.resultsTitle)}
            resultsIntro={t(d.resultsIntro)}
            results={d.results.map(r => ({
                title: t(r.title),
                desc: t(r.desc),
            }))}
            quote={{
                text: t(d.quote.text),
                variant: d.quote.variant,
            }}
            cta={{
                tagline: t(d.cta.tagline),
                heading: t(d.cta.heading),
                secondaryLabel: t(d.cta.secondaryLabel),
                secondaryTo: d.cta.secondaryTo,
                secondaryState: d.cta.secondaryState,
            }}
        />
    );
};

export default ProjectRemesa;

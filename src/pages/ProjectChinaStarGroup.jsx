import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';
import { useLang } from '../context/LanguageContext';
import { projectChinaStar } from '../data/copy/projects';

const ProjectChinaStarGroup = () => {
    const { t } = useLang();
    const d = projectChinaStar;

    return (
        <CaseStudyLayout
            meta={{
                title: d.meta.title,
                seoTitle: t(d.meta.seoTitle),
                seoDescription: t(d.meta.seoDescription),
                seoUrl: d.meta.seoUrl,
                seoImage: d.meta.seoImage,
                seoKeywords: t(d.meta.seoKeywords),
                client: d.meta.client,
                tier: d.meta.tier,
                tierBadge: {
                    label: d.meta.tierBadge.label,
                    subtitle: t(d.meta.tierBadge.subtitle),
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
            midImage={{
                src: d.midImage.src,
                alt: t(d.midImage.alt),
            }}
            solutionIntro={t(d.solutionIntro)}
            features={d.features.map(f => ({
                title: t(f.title),
                desc: t(f.desc),
            }))}
            kpis={{
                intro: t(d.kpis.intro),
                cards: d.kpis.cards.map(kpi => ({
                    icon: kpi.icon,
                    title: t(kpi.title),
                    value: typeof kpi.value === 'object' ? t(kpi.value) : kpi.value,
                    description: t(kpi.description),
                })),
            }}
            quote={{
                text: t(d.quote.text),
                variant: d.quote.variant,
            }}
            cta={{
                tagline: t(d.cta.tagline),
                heading: t(d.cta.heading),
            }}
        />
    );
};

export default ProjectChinaStarGroup;

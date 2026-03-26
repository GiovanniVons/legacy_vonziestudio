import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';
import { useLang } from '../context/LanguageContext';
import { projectOlympiana } from '../data/copy/projects';

const ProjectOlympiana = () => {
    const { t } = useLang();
    const d = projectOlympiana;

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
                siteUrl: d.meta.siteUrl,
                location: d.meta.location,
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
            }}
        />
    );
};

export default ProjectOlympiana;

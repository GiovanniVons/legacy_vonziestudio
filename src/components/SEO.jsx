import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { seoDefaults } from '../data/copy/common';

const SEO = ({ title, description, keywords, image, url, schema, noindex }) => {
    const { lang, t } = useLang();
    const location = useLocation();
    const defaultTitle = t(seoDefaults.title);
    const defaultDescription = t(seoDefaults.description);
    const defaultImage = "https://vonzie.studio/og-image.jpg";
    const defaultUrl = `https://vonzie.studio${location.pathname}`;

    const resolvedTitle = title || defaultTitle;
    const resolvedDescription = description || defaultDescription;
    const resolvedUrl = url || defaultUrl;

    const altLang = lang === "nl" ? "en" : "nl";
    const altUrl = resolvedUrl.replace(`/${lang}/`, `/${altLang}/`).replace(`/${lang}`, `/${altLang}`);

    return (
        <Helmet>
            <html lang={lang} />
            <title>{resolvedTitle}</title>
            {noindex && <meta name="robots" content="noindex, nofollow" />}
            <meta name="description" content={resolvedDescription} />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={resolvedUrl} />

            {/* Hreflang */}
            <link rel="alternate" hrefLang={lang} href={resolvedUrl} />
            <link rel="alternate" hrefLang={altLang} href={altUrl} />
            <link rel="alternate" hrefLang="x-default" href={resolvedUrl.replace(`/${lang}/`, "/en/").replace(`/${lang}`, "/en")} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={resolvedUrl} />
            <meta property="og:title" content={resolvedTitle} />
            <meta property="og:description" content={resolvedDescription} />
            <meta property="og:image" content={image || defaultImage} />
            <meta property="og:locale" content={lang === "nl" ? "nl_NL" : "en_US"} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={resolvedUrl} />
            <meta property="twitter:title" content={resolvedTitle} />
            <meta property="twitter:description" content={resolvedDescription} />
            <meta property="twitter:image" content={image || defaultImage} />

            {/* Custom Semantic Schema Injection */}
            {schema && (
                <script type="application/ld+json">
                    {schema}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;

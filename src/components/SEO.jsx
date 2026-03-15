import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url, schema, noindex }) => {
    const defaultTitle = "Vonzie Studio | Web Design for Restaurants";
    const defaultDescription = "Vonzie Studio crafts bespoke digital experiences for high-end restaurants, craft breweries, and hospitality groups. We build modern, high-performance websites for ambitious brands.";
    const defaultKeywords = "web design, restaurant marketing, hospitality digital agency, react websites, bali web design, hospitality group marketing";
    const defaultImage = "https://vonzie.studio/assets/vonzie-og-image.jpg"; // Replace with actual absolute URL when deployed
    const defaultUrl = "https://vonzie.studio";

    return (
        <Helmet>
            <title>{title || defaultTitle}</title>
            {noindex && <meta name="robots" content="noindex, nofollow" />}
            <meta name="description" content={description || defaultDescription} />
            {keywords && <meta name="keywords" content={keywords || defaultKeywords} />}
            <link rel="canonical" href={url || defaultUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url || defaultUrl} />
            <meta property="og:title" content={title || defaultTitle} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:image" content={image || defaultImage} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={url || defaultUrl} />
            <meta property="twitter:title" content={title || defaultTitle} />
            <meta property="twitter:description" content={description || defaultDescription} />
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

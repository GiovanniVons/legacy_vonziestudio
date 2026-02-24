import React from 'react';
import GenericOffer from './GenericOffer';

const MultiLocationRestaurants = () => (
    <GenericOffer
        title="Multi-Location & Franchise"
        price="Custom"
        desc="Scalable digital infrastructure for expanding restaurant groups. Centralized brand control with localized SEO routing and independent menu management per venue."
        features={[
            "Geo-Routed Location Finder",
            "Centralized Headless CMS",
            "Franchisee Role Access",
            "Enterprise Level Analytics",
            "Custom Brand Design System",
            "Dedicated Technical Account Manager"
        ]}
    />
);

export default MultiLocationRestaurants;

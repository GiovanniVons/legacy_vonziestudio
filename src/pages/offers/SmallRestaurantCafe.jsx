import React from 'react';
import GenericOffer from './GenericOffer';

const SmallRestaurantCafe = () => (
    <GenericOffer
        title="Cafe & Small Restaurants"
        price="€500"
        desc="A hyper-optimized single or dual-page presence for neighborhood staples. Get online fast, look incredible, and let customers find your opening hours instantly."
        features={[
            "Custom Cinematic Design",
            "Mobile-First Layout",
            "Menu PDF / Text Integration",
            "Basic Local SEO Tuning",
            "Google Business Profile Sync",
            "Secure Edge Hosting"
        ]}
    />
);

export default SmallRestaurantCafe;

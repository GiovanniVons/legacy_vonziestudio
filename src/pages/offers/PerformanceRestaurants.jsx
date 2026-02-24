import React from 'react';
import GenericOffer from './GenericOffer';

const PerformanceRestaurants = () => (
    <GenericOffer
        title="Performance Venues"
        price="€2,500"
        desc="The flagship digital engine. Designed for high-volume reservations, private dining inquiries, and premium brand positioning. We integrate directly with your booking software."
        features={[
            "Multi-Page Architecture",
            "Bespoke GSAP Animations",
            "OpenTable / SevenRooms Integration",
            "Advanced Local SEO Engine",
            "Private Dining Lead Generation",
            "Real-Time Menu Management CMS"
        ]}
    />
);

export default PerformanceRestaurants;

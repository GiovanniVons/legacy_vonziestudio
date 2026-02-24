import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Philosophy from '../components/Philosophy';
import Protocol from '../components/Protocol';
import Pricing from '../components/Pricing';

const Home = () => {
    return (
        <>
            <Hero />
            <Features />
            <Philosophy />

            {/* Extra spacing block if needed for flow */}
            <div className="h-32 bg-background w-full" />

            <div className="relative z-10 bg-background border-t-0 -mt-10 pt-10 rounded-t-[4rem]">
                <Protocol />
                <Pricing />
            </div>
        </>
    );
};

export default Home;

import React from 'react';
import { Outlet } from 'react-router-dom';

const OfferLayout = () => {
    return (
        <div className="bg-background pt-32 pb-24 min-h-screen">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center">
                {/* Render nested offer routes */}
                <Outlet />
            </div>
        </div>
    );
};

export default OfferLayout;

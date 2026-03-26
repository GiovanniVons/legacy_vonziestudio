import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLang } from '../context/LanguageContext';
import { layout } from '../data/copy/common';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        // Refresh ScrollTrigger instances when route changes
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);
    }, [pathname]);

    return null;
};

const Layout = () => {
    const { t } = useLang();

    return (
        <div className="bg-background min-h-screen flex flex-col">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-background focus:px-4 focus:py-2 focus:rounded-lg focus:font-sans focus:text-sm"
            >
                {t(layout.skipToContent)}
            </a>
            <ScrollToTop />
            <Navbar />
            <main id="main-content" className="flex-grow">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;

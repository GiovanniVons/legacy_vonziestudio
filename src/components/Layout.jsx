import React, { useEffect, useRef } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Navbar = () => {
    const navRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            ScrollTrigger.create({
                start: 'top -50',
                end: 99999,
                toggleClass: { className: 'nav-scrolled', targets: navRef.current },
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 w-full pointer-events-none">
            <nav
                ref={navRef}
                className={cn(
                    "pointer-events-auto flex items-center justify-between px-6 py-3 rounded-[2rem]",
                    "transition-all duration-500 ease-out",
                    "bg-transparent border border-transparent",
                    "[&.nav-scrolled]:bg-[#0a0a0a]/60 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:border-[#2a2a2a]"
                )}
                style={{ width: 'max-content', minWidth: '320px', maxWidth: '100%' }}
            >
                <Link to="/" className="mr-12 hover:opacity-80 transition-opacity">
                    <img src="/assets/vonzie-logo-white.svg" alt="Vonzie Studio Logo" className="h-5 w-auto" />
                </Link>
                <div className="flex items-center gap-6">
                    <Link to="/our-offers/offer" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors hidden sm:block">Offers</Link>
                    <Link to="/about" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors hidden sm:block">About</Link>
                    <Link to="/contact" className="group relative overflow-hidden bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold transition-magnetic hover:scale-105 active:scale-95 leading-none flex items-center gap-2">
                        <span className="relative z-10 flex items-center gap-1">
                            Contact Us
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                    </Link>
                </div>
            </nav>
        </div>
    );
};

const Footer = () => {
    return (
        <footer className="w-full bg-[#050505] rounded-t-[4rem] px-6 md:px-12 lg:px-24 pt-32 pb-12 mt-[-4rem] relative z-40 border-t border-border/30 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6">

                <div className="lg:col-span-2">
                    <Link to="/" className="mb-8 block hover:opacity-80 transition-opacity">
                        <img src="/assets/vonzie-logo-brand.svg" alt="Vonzie Studio Logo" className="h-10 w-auto" />
                    </Link>
                    <p className="text-foreground/60 max-w-sm mb-12">
                        Restaurant websites built for the now and beyond. We run your website, you run your restaurant.
                    </p>

                    <div className="inline-flex items-center gap-3 px-4 py-2 border border-border rounded-full bg-card/30">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="font-mono text-xs uppercase tracking-widest text-foreground/80">System Operational</span>
                    </div>
                </div>

                <div>
                    <h4 className="font-sans font-bold text-foreground mb-6 uppercase text-sm tracking-wider">Services</h4>
                    <ul className="space-y-4 text-foreground/60 text-sm">
                        <li><Link to="/our-offers/small-restaurant-and-cafe" className="hover:text-primary transition-colors">Cafe & Small Restaurants</Link></li>
                        <li><Link to="/our-offers/performance-restaurants" className="hover:text-primary transition-colors">Performance Venues</Link></li>
                        <li><Link to="/our-offers/multi-location-restaurants" className="hover:text-primary transition-colors">Multi-Location</Link></li>
                        <li><Link to="/builder" className="hover:text-primary transition-colors text-primary italic font-serif text-lg ml-[-2px]">Start Your Build &rarr;</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-sans font-bold text-foreground mb-6 uppercase text-sm tracking-wider">Company</h4>
                    <ul className="space-y-4 text-foreground/60 text-sm">
                        <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
                        <li><Link to="/features" className="hover:text-primary transition-colors">Features</Link></li>
                        <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                        <li><Link to="/search" className="hover:text-primary transition-colors">Search</Link></li>
                    </ul>
                </div>

            </div>

            <div className="max-w-[1400px] mx-auto mt-32 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-xs text-foreground/40 font-mono">
                <p>© {new Date().getFullYear()} Vonzie Studio. All rights reserved.</p>
                <p className="mt-4 md:mt-0">Designed & Engineered in Europe</p>
            </div>
        </footer>
    );
};

export default function Layout() {
    return (
        <div className="relative w-full bg-background selection:bg-primary selection:text-foreground">
            <Navbar />
            <main className="min-h-screen">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

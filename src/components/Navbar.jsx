import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navRef = useRef(null);
    const menuRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            // Toggle nav style after 100vh - 100px OR if we are not on the home page
            if (window.scrollY > window.innerHeight - 100 || location.pathname !== '/') {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        // Check initial state
        handleScroll();

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            gsap.to(menuRef.current, {
                opacity: 1,
                visibility: 'visible',
                duration: 0.4,
                ease: 'power3.out'
            });
            gsap.fromTo('.mobile-link',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power3.out', delay: 0.1 }
            );
        } else {
            document.body.style.overflow = 'auto';
            gsap.to(menuRef.current, {
                opacity: 0,
                duration: 0.4,
                ease: 'power3.in',
                onComplete: () => {
                    gsap.set(menuRef.current, { visibility: 'hidden' });
                }
            });
        }
    }, [isMenuOpen]);

    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl transition-all duration-500">
            <nav
                ref={navRef}
                className={`
          flex items-center justify-between px-6 py-4 rounded-[2rem] transition-all duration-500
          ${isScrolled
                        ? 'bg-background/80 backdrop-blur-xl border border-primary/10 text-primary shadow-lg'
                        : 'bg-transparent text-background border border-transparent'
                    }
        `}
            >
                <Link to="/" className="flex items-center">
                    <img
                        src={isScrolled ? "/assets/vonzie-logo-brand.svg" : "/assets/vonzie-logo-white.svg"}
                        alt="Vonzie Studio"
                        className="h-4 md:h-5 w-auto transition-opacity duration-300"
                    />
                </Link>

                <div className="hidden md:flex items-center space-x-8 font-data text-sm">
                    <Link to="/about" className="lift-hover hover:text-accent transition-colors">About</Link>
                    <Link to="/offers" className="lift-hover hover:text-accent transition-colors">Offers</Link>
                    <Link to="/projects" className="lift-hover hover:text-accent transition-colors">Projects</Link>
                    <Link to="/contact" className="lift-hover hover:text-accent transition-colors">Contact</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/builder" className={`
                        hidden md:block magnetic-button px-6 py-2.5 rounded-[2rem] font-sans font-medium text-sm transition-colors duration-300
                        ${isScrolled
                            ? 'bg-accent text-background hover:bg-accent/90'
                            : 'bg-background text-textdark hover:bg-background/90'
                        }
                    `}>
                        <span className="relative z-10">Project Builder</span>
                        <span className="hover-bg bg-black/10"></span>
                    </Link>

                    {/* Mobile Hamburger Toggle */}
                    <button
                        className="md:hidden flex flex-col justify-center items-center w-8 h-8 z-[60] relative"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        <span className={`w-6 h-0.5 transition-all duration-300 block ${isMenuOpen ? 'bg-background rotate-45 translate-y-1' : (isScrolled ? 'bg-primary' : 'bg-background')} rounded-sm mb-1.5`} />
                        <span className={`w-6 h-0.5 transition-all duration-300 block ${isMenuOpen ? 'bg-background -rotate-45 -translate-y-1' : (isScrolled ? 'bg-primary' : 'bg-background')} rounded-sm`} />
                    </button>
                </div>
            </nav>

            {/* Mobile Full Screen Overlay Menu */}
            <div
                ref={menuRef}
                className="fixed inset-0 bg-primary/95 backdrop-blur-2xl z-50 invisible opacity-0 flex flex-col justify-center items-center h-screen w-screen m-0"
                style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, width: '100vw', transform: 'none' }}
            >
                {/* Decorative background circle */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

                <div className="flex flex-col items-center space-y-8 font-heading text-4xl font-bold tracking-tighter text-background">
                    <Link to="/" onClick={handleLinkClick} className="mobile-link hover:text-accent transition-colors">Home</Link>
                    <Link to="/about" onClick={handleLinkClick} className="mobile-link hover:text-accent transition-colors">About</Link>
                    <Link to="/offers" onClick={handleLinkClick} className="mobile-link hover:text-accent transition-colors">Offers</Link>
                    <Link to="/projects" onClick={handleLinkClick} className="mobile-link hover:text-accent transition-colors">Projects</Link>
                    <Link to="/contact" onClick={handleLinkClick} className="mobile-link hover:text-accent transition-colors">Contact</Link>

                    <div className="mobile-link mt-8 pt-8 border-t border-background/10 w-full flex justify-center">
                        <Link to="/builder" onClick={handleLinkClick} className="bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium text-lg w-full text-center">
                            Launch Project Builder
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;

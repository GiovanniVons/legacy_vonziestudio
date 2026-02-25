import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const navRef = useRef(null);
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
                        className="h-6 md:h-7 w-auto transition-opacity duration-300"
                    />
                </Link>

                <div className="hidden md:flex items-center space-x-8 font-data text-sm">
                    <Link to="/about" className="lift-hover hover:text-accent transition-colors">About</Link>
                    <Link to="/offers" className="lift-hover hover:text-accent transition-colors">Offers</Link>
                    <Link to="/projects" className="lift-hover hover:text-accent transition-colors">Projects</Link>
                    <Link to="/contact" className="lift-hover hover:text-accent transition-colors">Contact</Link>
                </div>

                <Link to="/builder" className={`
          magnetic-button px-6 py-2.5 rounded-[2rem] font-sans font-medium text-sm transition-colors duration-300 block
          ${isScrolled
                        ? 'bg-accent text-background hover:bg-accent/90'
                        : 'bg-background text-textdark hover:bg-background/90'
                    }
        `}>
                    <span className="relative z-10">Project Builder</span>
                    <span className="hover-bg bg-black/10"></span>
                </Link>
            </nav>
        </div>
    );
};

export default Navbar;

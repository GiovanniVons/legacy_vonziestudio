import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X, Menu } from 'lucide-react';
import gsap from 'gsap';
import NavHighlight from './NavHighlight';
import LangLink from './LangLink';
import LanguageSwitcher from './LanguageSwitcher';
import { useLang } from '../context/LanguageContext';
import { nav } from '../data/copy/common';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navRef = useRef(null);
    const menuRef = useRef(null);
    const location = useLocation();
    const { t } = useLang();

    useEffect(() => {
        const handleScroll = () => {
            const isHome = /^\/(en|nl)\/?$/.test(location.pathname);
            if (window.scrollY > window.innerHeight - 100 || !isHome) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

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

    const mobileLinks = [
        { name: t(nav.home), path: '/' },
        { name: t(nav.about), path: '/about' },
        { name: t(nav.offers), path: '/offers' },
        { name: t(nav.projects), path: '/projects' },
        { name: t(nav.contact), path: '/contact' },
    ];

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
                <LangLink to="/" className="flex items-center relative z-[60]" onClick={() => setIsMenuOpen(false)}>
                    <img
                        src={isMenuOpen || isScrolled ? "/assets/vonzie-logo-brand.svg" : "/assets/vonzie-logo-white.svg"}
                        alt="Vonzie Studio"
                        className="h-4 md:h-5 w-auto transition-opacity duration-300"
                    />
                </LangLink>

                <div className="hidden md:flex items-center space-x-8 font-data text-sm">
                    <LangLink to="/about" className="lift-hover hover:text-accent transition-colors">{t(nav.about)}</LangLink>
                    <LangLink to="/offers" className="lift-hover hover:text-accent transition-colors">{t(nav.offers)}</LangLink>
                    <LangLink to="/projects" className="lift-hover hover:text-accent transition-colors">
                        <NavHighlight>{t(nav.projects)}</NavHighlight>
                    </LangLink>
                    <LangLink to="/contact" className="lift-hover hover:text-accent transition-colors">{t(nav.contact)}</LangLink>
                </div>

                <div className="flex items-center gap-4">
                    <LanguageSwitcher
                        className={`hidden md:block font-data text-xs font-bold tracking-widest transition-colors duration-300 ${isScrolled ? 'text-primary hover:text-accent' : 'text-background hover:text-accent'}`}
                    />

                    <LangLink to="/builder" className={`
                        hidden md:block magnetic-button px-6 py-2.5 rounded-[2rem] font-sans font-medium text-sm transition-colors duration-300
                        ${isScrolled
                            ? 'bg-accent text-background hover:bg-[#B84E2D]'
                            : 'bg-background text-textdark hover:bg-background/90'
                        }
                    `}>
                        <span className="relative z-10">{t(nav.projectBuilder)}</span>
                        <span className="hover-bg bg-black/10"></span>
                    </LangLink>

                    {/* Mobile Hamburger Toggle */}
                    <button
                        className="md:hidden flex justify-center items-center w-8 h-8 z-[60] relative"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={t(nav.toggleMenu)}
                    >
                        {isMenuOpen ? (
                            <X size={28} className="text-primary transition-all duration-300" />
                        ) : (
                            <Menu size={28} className={`${isScrolled ? 'text-primary' : 'text-background'} transition-colors duration-300`} />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Full Screen Overlay Menu */}
            <div
                ref={menuRef}
                className="fixed inset-0 bg-background z-50 invisible opacity-0 flex flex-col justify-between h-[100dvh] w-full pt-24 pb-8 px-6 overflow-hidden"
            >
                {/* Decorative background blur */}
                <div className="absolute top-0 right-0 w-[80vw] h-[80vw] max-w-[400px] max-h-[400px] bg-accent/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-[80vw] h-[80vw] max-w-[400px] max-h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/3" />

                <div className="flex flex-col w-full z-10 flex-1 justify-center relative">
                    <p className="font-data text-[10px] font-bold text-accent tracking-widest uppercase mb-4 mobile-link">{t(nav.navigation)}</p>

                    {mobileLinks.map((item, index) => (
                        <div key={item.path} className="mobile-link w-full border-b border-primary/10 py-3">
                            <LangLink
                                to={item.path}
                                onClick={handleLinkClick}
                                className="flex items-baseline gap-3 group w-full"
                            >
                                <span className="font-data text-[10px] font-bold text-primary/40 tracking-widest transition-colors duration-300 group-hover:text-accent">0{index + 1}</span>
                                <span className="font-heading text-3xl font-bold tracking-tighter text-primary transition-colors duration-300 group-hover:text-accent">
                                    {item.name === t(nav.projects) ? <NavHighlight>{item.name}</NavHighlight> : item.name}
                                </span>
                            </LangLink>
                        </div>
                    ))}

                    <div className="mobile-link mt-6">
                        <LanguageSwitcher
                            className="font-data text-sm font-bold tracking-widest text-primary hover:text-accent transition-colors"
                        />
                    </div>
                </div>

                <div className="mobile-link w-full z-10 pt-6 mt-4 shrink-0 relative">
                    <LangLink to="/builder" onClick={handleLinkClick} className="w-full flex items-center justify-between bg-primary text-background px-6 py-4 rounded-xl group transition-all duration-300 hover:bg-accent border border-transparent shadow-lg hover:shadow-xl">
                        <span className="font-sans font-medium text-[15px]">{t(nav.projectBuilder)}</span>
                        <span className="font-sans font-medium text-lg group-hover:translate-x-1 transition-transform">→</span>
                    </LangLink>
                </div>
            </div>
        </div>
    );
};

export default Navbar;

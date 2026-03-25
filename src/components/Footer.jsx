import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-textdark text-background rounded-t-[4rem] pb-12 pt-24 px-8 mt-20 relative overflow-hidden">
            {/* Background Graphic subtle */}
            <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-[radial-gradient(circle_at_bottom_right,rgba(46,64,54,0.3),transparent_70%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between relative z-10">
                <div className="md:w-1/2 mb-16 md:mb-0">
                    <Link to="/" className="font-heading font-bold text-3xl mb-4 tracking-tight block hover:text-accent transition-colors w-max">
                        Vonzie Studio.
                    </Link>
                    <p className="font-drama italic text-2xl text-background/80 mb-12 max-w-sm">
                        Websites built exclusively for restaurants.
                    </p>

                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full w-max mb-8">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="font-data text-[10px] tracking-widest uppercase text-background/80">Open For Projects</span>
                    </div>

                    <Link to="/builder" className="group inline-flex items-center justify-center gap-3 bg-accent text-background px-6 py-3 rounded-full font-sans font-medium text-sm hover:bg-[#B84E2D] transition-all duration-300">
                        Start Your Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="md:w-1/2 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-4 md:flex justify-between font-sans text-sm">
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-xs text-accent font-bold tracking-widest mb-2">INDEX</span>
                        <Link to="/" className="text-background/60 hover:text-background transition-colors block">Home</Link>
                        <Link to="/about" className="text-background/60 hover:text-background transition-colors block">About</Link>
                        <Link to="/offers" className="text-background/60 hover:text-background transition-colors block">Offers</Link>
                        <Link to="/webflow" className="text-background/60 hover:text-background transition-colors block">Webflow</Link>
                        <Link to="/contact" className="text-background/60 hover:text-background transition-colors block">Contact</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-xs text-accent font-bold tracking-widest mb-2">MIND HUB</span>
                        <Link to="/insights" className="text-background/60 hover:text-background transition-colors block">Architecture Notes</Link>
                        <Link to="/insights" state={{ filter: 'build-journal' }} className="text-background/60 hover:text-background transition-colors block">Build Journal</Link>
                        <Link to="/projects" className="text-background/60 hover:text-background transition-colors block">Case Studies</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-xs text-accent font-bold tracking-widest mb-2">LEGAL</span>
                        <a href="https://nexus.vonzie.app/p/6543/vonzie-studio/privacy" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors block">Privacy Policy</a>
                        <Link to="/terms" className="text-background/60 hover:text-background transition-colors block">Terms of Service</Link>
                        <a href="https://nexus.vonzie.app/p/6543/vonzie-studio/cookie" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors block">Cookie Directive</a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-background/40 font-data">
                <p>© 2026 Vonzie Studio. All rights reserved.</p>
                <p className="mt-4 md:mt-0">EST. {new Date().getFullYear()}</p>
            </div>
        </footer>
    );
};

export default Footer;

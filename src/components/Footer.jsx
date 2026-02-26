import React from 'react';
import { Link } from 'react-router-dom';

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
                        Digital instruments exclusively for restaurants.
                    </p>

                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full w-max">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="font-data text-[10px] tracking-widest uppercase text-background/80">System Operational</span>
                    </div>
                </div>

                <div className="md:w-1/2 grid grid-cols-2 gap-8 md:gap-4 md:flex md:justify-end md:gap-24 font-sans text-sm">
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-xs text-accent font-bold tracking-widest mb-2">INDEX</span>
                        <Link to="/" className="text-background/60 hover:text-background transition-colors block">Home</Link>
                        <Link to="/about" className="text-background/60 hover:text-background transition-colors block">About</Link>
                        <Link to="/offers" className="text-background/60 hover:text-background transition-colors block">Offers</Link>
                        <Link to="/projects" className="text-background/60 hover:text-background transition-colors block">Projects</Link>
                        <Link to="/insights" className="text-background/60 hover:text-background transition-colors block">Architecture Notes</Link>
                        <Link to="/builder" className="text-background/60 hover:text-background transition-colors block">Project Builder</Link>
                        <Link to="/contact" className="text-background/60 hover:text-background transition-colors block">Contact</Link>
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

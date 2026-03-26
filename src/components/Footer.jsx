import React from 'react';
import { ArrowRight } from 'lucide-react';
import LangLink from './LangLink';
import LanguageSwitcher from './LanguageSwitcher';
import { useLang } from '../context/LanguageContext';
import { footer } from '../data/copy/common';

const Footer = () => {
    const { t } = useLang();

    return (
        <footer className="bg-textdark text-background rounded-t-[4rem] pb-12 pt-24 px-8 mt-20 relative overflow-hidden">
            {/* Background Graphic subtle */}
            <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] bg-[radial-gradient(circle_at_bottom_right,rgba(46,64,54,0.3),transparent_70%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between relative z-10">
                <div className="md:w-1/2 mb-16 md:mb-0">
                    <LangLink to="/" className="font-heading font-bold text-3xl mb-4 tracking-tight block hover:text-accent transition-colors w-max">
                        Vonzie Studio.
                    </LangLink>
                    <p className="font-drama italic text-2xl text-background/80 mb-12 max-w-sm">
                        {t(footer.tagline)}
                    </p>

                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full w-max mb-8">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="font-data text-[10px] tracking-widest uppercase text-background/80">{t(footer.openForProjects)}</span>
                    </div>

                    <LangLink to="/builder" className="group inline-flex items-center justify-center gap-3 bg-accent text-background px-6 py-3 rounded-full font-sans font-medium text-sm hover:bg-[#B84E2D] transition-all duration-300">
                        {t(footer.startProject)} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </LangLink>

                    <div className="mt-6">
                        <LanguageSwitcher className="font-data text-xs font-bold tracking-widest text-background/60 hover:text-background transition-colors" />
                    </div>
                </div>

                <div className="md:w-1/2 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-4 md:flex justify-between font-sans text-sm">
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-xs text-accent font-bold tracking-widest mb-2">{t(footer.indexHeading)}</span>
                        <LangLink to="/" className="text-background/60 hover:text-background transition-colors block">{t(footer.home)}</LangLink>
                        <LangLink to="/about" className="text-background/60 hover:text-background transition-colors block">{t(footer.about)}</LangLink>
                        <LangLink to="/offers" className="text-background/60 hover:text-background transition-colors block">{t(footer.offers)}</LangLink>
                        <LangLink to="/webflow" className="text-background/60 hover:text-background transition-colors block">{t(footer.webflow)}</LangLink>
                        <LangLink to="/contact" className="text-background/60 hover:text-background transition-colors block">{t(footer.contact)}</LangLink>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-xs text-accent font-bold tracking-widest mb-2">{t(footer.mindHubHeading)}</span>
                        <LangLink to="/insights" className="text-background/60 hover:text-background transition-colors block">{t(footer.architectureNotes)}</LangLink>
                        <LangLink to="/insights" state={{ filter: 'build-journal' }} className="text-background/60 hover:text-background transition-colors block">{t(footer.buildJournal)}</LangLink>
                        <LangLink to="/projects" className="text-background/60 hover:text-background transition-colors block">{t(footer.caseStudies)}</LangLink>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="font-data text-xs text-accent font-bold tracking-widest mb-2">{t(footer.legalHeading)}</span>
                        <a href="https://nexus.vonzie.app/p/6543/vonzie-studio/privacy" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors block">{t(footer.privacyPolicy)}</a>
                        <LangLink to="/terms" className="text-background/60 hover:text-background transition-colors block">{t(footer.termsOfService)}</LangLink>
                        <a href="https://nexus.vonzie.app/p/6543/vonzie-studio/cookie" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors block">{t(footer.cookieDirective)}</a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-background/40 font-data">
                <p>&copy; {t(footer.copyright)}</p>
                <p className="mt-4 md:mt-0">EST. {new Date().getFullYear()}</p>
            </div>
        </footer>
    );
};

export default Footer;

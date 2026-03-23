import React from 'react';

const NavHighlight = ({ children }) => {
    return (
        <span className="relative inline-flex items-center gap-2 group/highlight cursor-pointer">
            {/* Soft Ambient Glow triggered on parent hover */}
            <span className="absolute inset-0 bg-accent/10 blur-xl rounded-full scale-50 group-hover/highlight:scale-150 transition-all duration-300 opacity-0 group-hover/highlight:opacity-100 pointer-events-none"></span>

            {/* Text Content */}
            <span className="relative z-10 transition-colors duration-300">
                {children}
            </span>

            {/* Cinematic Pulse Indicator */}
            <span className="relative flex h-1.5 w-1.5 shrink-0 -translate-y-[1px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-50 duration-[2000ms]"></span>
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent/40 blur-[2px]"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
            </span>
        </span>
    );
};

export default NavHighlight;

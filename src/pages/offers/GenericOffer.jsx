import React from 'react';
import { Link } from 'react-router-dom';

const GenericOffer = ({ title, price, desc, features }) => (
    <div className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="border border-border rounded-[3rem] p-8 md:p-16 bg-card/50 backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
                <span className="font-mono text-primary text-2xl font-bold">{price}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold font-sans tracking-tight mb-6">{title}</h1>
            <p className="text-xl text-foreground/70 max-w-2xl text-balance mb-12">{desc}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                {features.map((f, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="font-medium text-foreground/80">{f}</span>
                    </div>
                ))}
            </div>

            <Link to="/contact" className="inline-block bg-foreground text-background px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                Start Project
            </Link>
        </div>
    </div>
);

export default GenericOffer;

import React, { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { gsap } from 'gsap';
import SEO from '../components/SEO';

const Search = () => {
    const [query, setQuery] = useState('');
    const container = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from('.search-anim', {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative min-h-[90vh] pt-40 px-6 md:px-12 lg:px-24 flex flex-col items-center">
            <SEO
                title="Search | Vonzie Studio"
                description="Search our insights, projects, and service offerings for restaurants and hospitality brands."
            />
            <div className="max-w-2xl w-full">
                <h1 className="search-anim text-4xl font-sans font-bold tracking-tighter mb-12 text-center text-textdark/80">
                    Query the Archive
                </h1>

                <div className="search-anim relative">
                    <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-textdark/40 w-6 h-6" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full bg-ivory border border-primary/20 rounded-full py-5 pl-16 pr-6 text-xl focus:outline-none focus:border-primary transition-all text-textdark shadow-2xl"
                        placeholder="Search offers, features, locations..."
                        autoFocus
                    />
                </div>

                {query && (
                    <div className="search-anim mt-12 text-center text-textdark/50">
                        <p className="font-mono text-sm">Searching global index for: <span className="text-primary">"{query}"</span></p>
                        <div className="mt-8">
                            {/* Mock Results */}
                            <div className="p-4 border border-primary/20 rounded-xl bg-ivory text-left mb-4 hover:border-primary cursor-pointer transition-colors">
                                <h4 className="font-bold text-textdark">Vonzie ReMesa</h4>
                                <p className="text-sm mt-1">Our proprietary reservation integration platform...</p>
                            </div>
                            <div className="p-4 border border-primary/20 rounded-xl bg-ivory text-left hover:border-primary cursor-pointer transition-colors">
                                <h4 className="font-bold text-textdark">Performance Restaurants Offer</h4>
                                <p className="text-sm mt-1">Details on our Tier 2 architectural builds...</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Search;

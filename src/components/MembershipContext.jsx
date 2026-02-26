import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';

const features = [
    {
        icon: <ArrowUpRight size={24} className="text-background" />,
        title: "Higher ROI",
        description: "Continuous optimization ensures your website actively converts visitors into loyal guests."
    },
    {
        icon: <ShieldCheck size={24} className="text-background" />,
        title: "Full Website Management",
        description: "We handle the technical ecosystem, security, and updates, so you can focus on the restaurant."
    },
    {
        icon: <Zap size={24} className="text-background" />,
        title: "Always Up-to-Date",
        description: "Stay ahead of rapid shifts in AI, local search algorithms, and user expectations."
    }
];

const MembershipContext = () => {
    return (
        <section className="w-full my-24 md:my-32 py-24 md:py-32 relative z-20 overflow-hidden bg-textdark">
            {/* Background image implemented via img tag for reliable mobile viewport rendering */}
            <img
                src="/assets/membership-background.jpg"
                alt="Membership Background"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center z-0"
            />
            {/* Dark Gradient Overlay for Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-textdark/95 via-textdark/70 to-transparent z-0 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                {/* Header Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl mb-16 md:mb-24 mt-32 md:mt-48"
                >
                    <p className="font-data text-xs md:text-sm font-bold tracking-widest text-[#F2F0E9]/80 uppercase mb-4">
                        The Model
                    </p>
                    <h2 className="font-heading font-bold text-4xl md:text-6xl text-background tracking-tighter leading-none mb-8">
                        Why a <span className="font-drama italic text-accent font-normal px-2">Membership?</span>
                    </h2>
                    <div className="font-sans text-background/80 text-lg md:text-xl leading-relaxed font-light flex flex-col gap-6">
                        <p>
                            Building the foundation of the website is just the start. The real value comes from gathering data over time and making calculated iterations based on that data.
                        </p>
                        <p>
                            Our membership model ensures your digital presence adapts alongside fast-moving changes in AI, search, and local findability. We get to know your users over time, and based on their behavior, we make informed decisions to maximize your ROI.
                        </p>
                    </div>
                </motion.div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                            className="bg-gradient-to-br from-background/20 to-background/5 border border-background/20 rounded-2xl p-8 hover:bg-background/20 hover:border-accent/40 transition-colors duration-500 group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent transition-all duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="font-sans font-medium text-xl text-background mb-3">
                                {feature.title}
                            </h3>
                            <p className="font-sans text-background/70 leading-relaxed font-light text-sm md:text-base">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default MembershipContext;

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const ProjectRemesa = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".fade-up", {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.1
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const features = [
        {
            title: "Real-Time Availability Engine",
            desc: "Five parallel database queries, interval overlap math across tables, sections, and service periods. Every time slot a guest sees is accurate. No caching on availability data. Response time under 50 milliseconds."
        },
        {
            title: "6-Step Booking Widget",
            desc: "An accordion-based booking flow that embeds on any website with a single script tag. Under 50KB, five languages with automatic detection, built-in honeypot spam protection, and a waitlist fallback when fully booked."
        },
        {
            title: "Canvas-Based Floor Plan Editor",
            desc: "A full Konva canvas editor for placing tables and drawing walls, a live operations view for real-time seating during service, and a compact viewer for table assignment inside the reservation panel."
        },
        {
            title: "Automated Guest CRM",
            desc: "Every booking automatically builds a guest profile with visit counts, preferences, allergies, and VIP status. Guests who visit three or more times are promoted to MVP. No manual data entry required."
        },
        {
            title: "Smart No-Show Prevention",
            desc: "A three-layer system: automated email reminders at 24 hours and 2 hours, Stripe-powered smart deposits with manual capture, and a waitlist that automatically fills cancellations."
        },
        {
            title: "AI Daily Briefings & Churn Prediction",
            desc: "Every morning, Claude reads today's reservations and writes a briefing for the manager. Deterministic churn scoring flags at-risk guests. Signed outbound webhooks push events to external systems."
        },
        {
            title: "Stripe Billing with Tier Gating",
            desc: "Three tiers (Essential at EUR 19, Grow at EUR 39, Pro at EUR 79) with 14-day free trials, Stripe-managed billing, and runtime feature gating that unlocks capabilities per plan."
        },
        {
            title: "White-Label Branding",
            desc: "Pro-tier restaurants get full white-label: every trace of Remesa removed from guest-facing touchpoints. Custom VIP tags, full CSV data export, and branded email templates."
        }
    ];

    const results = [
        {
            title: "Full-Stack Next.js + Supabase Platform",
            desc: "Server components, server actions, row-level security, real-time subscriptions, and edge-deployed APIs powering the entire stack."
        },
        {
            title: "Real-Time Availability in Under 50ms",
            desc: "Parallel database queries, interval overlap math, same-day cutoffs, and server-side re-verification eliminating double-bookings entirely."
        },
        {
            title: "Embeddable Widget at 50KB",
            desc: "Single script tag deployment. Works on WordPress, Squarespace, Wix, or raw HTML. Five European languages with locale-aware formatting."
        },
        {
            title: "Canvas Floor Plan with Live Seating",
            desc: "Drag-and-drop table placement, wall drawing, and a real-time operations view showing occupied, available, and reserved tables during service."
        },
        {
            title: "Three-Tier Subscription System",
            desc: "Stripe webhooks, trial management, and runtime feature gating. No per-cover fees on any plan. Flat monthly pricing that scales by features, not by success."
        },
        {
            title: "AI-Powered Intelligence Layer",
            desc: "Claude-generated daily briefings, deterministic guest churn scoring, and signed outbound webhooks for third-party integrations."
        },
        {
            title: "20 Build Journal Articles",
            desc: "Every engineering decision documented: from the onboarding wizard to the availability engine, from the status lifecycle to the email template system."
        }
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-40 font-sans min-h-screen">
            <SEO
                title="Case Study: Remesa | Vonzie Studio Projects"
                description="How Vonzie Studio designed and built Remesa, a full-stack reservation platform for independent restaurants. No per-cover fees, full data ownership, and a booking widget that deploys in 5 minutes."
                url="https://vonzie.studio/projects/remesa"
                image="https://vonzie.studio/assets/projects/remesa-hero.jpg"
                keywords="Remesa, restaurant reservation software, booking platform, Vonzie Studio, SaaS case study, hospitality technology"
                schema={JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    "name": "Remesa Case Study",
                    "description": "How Vonzie Studio designed and built Remesa, a full-stack reservation platform for independent restaurants.",
                    "url": "https://vonzie.studio/projects/remesa",
                    "image": "https://vonzie.studio/assets/projects/remesa-hero.jpg",
                    "creator": {
                        "@type": "Organization",
                        "name": "Vonzie Studio"
                    },
                    "genre": "SaaS Product Case Study",
                    "keywords": "Remesa, restaurant reservation software, booking platform, SaaS, hospitality technology"
                })}
            />

            {/* Header Section */}
            <div className="px-6 max-w-5xl mx-auto mb-20 fade-up">
                <Link to="/projects" className="inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-12 transition-colors">
                    ← Back to Projects
                </Link>

                <div className="flex items-center gap-4 mb-4">
                    <span className="font-data text-xs px-3 py-1 bg-accent border border-accent text-background rounded-full uppercase font-bold tracking-widest shadow-sm">
                        Vonzie Manager
                    </span>
                    <span className="font-data text-xs text-textdark/50 tracking-widest uppercase">Full-Stack SaaS Product</span>
                </div>

                <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary tracking-tight mb-8">
                    Remesa
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-primary/10">
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Client</p>
                        <p className="font-bold text-primary">Vonzie Studio</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Architecture</p>
                        <p className="font-bold text-accent">Vonzie Manager</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Live Site</p>
                        <a href="https://remesa.vonzie.app" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:text-accent transition-colors flex items-center gap-1 group">
                            Visit Site <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Location</p>
                        <p className="font-bold text-primary">Netherlands</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Industry</p>
                        <p className="font-bold text-primary text-sm leading-tight">Restaurant Technology</p>
                    </div>
                    <div>
                        <p className="font-data text-xs text-textdark/50 tracking-widest uppercase mb-1">Agency</p>
                        <p className="font-bold text-primary">Vonzie Studio</p>
                    </div>
                </div>
            </div>

            {/* Hero Image */}
            <div className="w-full max-w-6xl mx-auto mb-24 px-4 md:px-6 fade-up">
                <div className="w-full aspect-video rounded-[3rem] overflow-hidden">
                    <img
                        src="/assets/projects/remesa-hero.jpg"
                        alt="Remesa reservation platform landing page showing the dashboard with daily covers, lunch, dinner, and pending reservation metrics"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Content Sections */}
            <div className="max-w-4xl mx-auto px-6">

                {/* 1. Overview */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">1. Overview</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-6">
                            Remesa is a reservation management platform we designed and built from the ground up for independent restaurants in Europe. The name means "batch" or "shipment" in Spanish and Dutch, reflecting the platform's core purpose: managing the flow of guests through a restaurant's dining room.
                        </p>
                        <p className="mb-6">
                            Most reservation platforms either overcharge with per-cover fees, lock restaurants into opaque contracts, or funnel guest data into corporate ecosystems owned by hotel conglomerates, financial services companies, and food delivery corporations. We built Remesa to fill the gap: transparent flat pricing starting at EUR 19 per month, full data ownership, and a booking widget that deploys with a single script tag.
                        </p>
                        <p>
                            This is not a client project. Remesa is Vonzie Studio's own product, built with the same architectural precision we bring to client work, but with the freedom to make every design decision ourselves. From the availability engine to the AI briefings, every feature exists because we believe it solves a real problem for the restaurants we serve.
                        </p>
                    </div>
                </div>

                {/* 2. The Challenge */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">2. The Challenge</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">Before writing a single line of code, we spent two months researching the total cost of ownership across 12 reservation platforms. The findings shaped every product decision we made.</p>
                        <ul className="space-y-6">
                            <li>
                                <strong className="text-primary font-bold">Per-Cover Pricing:</strong> The dominant platforms charge EUR 1 to EUR 2 per seated guest. A busy 60-seat restaurant can pay EUR 20,000 to EUR 50,000 per year in per-cover fees alone. Success is taxed, not rewarded.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Data Exploitation:</strong> Every major reservation platform is now owned by a corporation with interests beyond restaurants. Guest data feeds hotel packages, card member marketing, and delivery order ecosystems. The restaurant's most valuable asset, their guest relationships, belongs to someone else.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Pricing Opacity:</strong> One platform quotes per-cover fees, another bundles email notifications as an add-on, a third requires a phone call just to learn the price. Transparent pricing is the exception, not the rule.
                            </li>
                            <li>
                                <strong className="text-primary font-bold">Complexity Gap:</strong> Budget tools lack POS integration and CRM. Enterprise platforms cost EUR 499 to EUR 899 per month. The EUR 49 to EUR 99 sweet spot for small-to-medium independents is remarkably underserved.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* 3. The Solution */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">3. The Solution</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">
                            We designed Remesa around three non-negotiable principles: flat monthly pricing with no per-cover fees, full data ownership for the restaurant, and a setup flow that gets any restaurant live in under 10 minutes. Then we built the platform to deliver on all three.
                        </p>
                        <h3 className="font-heading font-bold text-xl text-primary mb-6">Key Features & Execution:</h3>
                        <div className="space-y-6">
                            {features.map((feature, i) => (
                                <div key={i} className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                                    <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                                            <Check size={12} />
                                        </div>
                                        {feature.title}
                                    </h4>
                                    <p className="text-sm">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 4. What We Built */}
                <div className="mb-24 fade-up flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/3">
                        <h2 className="font-heading font-bold text-3xl text-primary sticky top-24">4. What We Built</h2>
                    </div>
                    <div className="md:w-2/3 text-textdark/70 text-lg leading-relaxed">
                        <p className="mb-8">The scope of Remesa goes beyond a typical client engagement. This is a full product with authentication, billing, real-time data, and AI, built to serve hundreds of restaurants simultaneously.</p>
                        <ul className="space-y-6">
                            {results.map((result, i) => (
                                <li key={i} className="flex gap-4">
                                    <span className="font-heading font-bold text-3xl text-accent/50 leading-none mt-1">0{i + 1}</span>
                                    <div>
                                        <strong className="text-primary font-bold block mb-1">{result.title}</strong>
                                        <span>{result.desc}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* 5. Summary Quote */}
                <div className="mb-32 fade-up">
                    <div className="bg-textdark text-background p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
                        <span className="absolute top-4 left-6 text-9xl text-background/10 font-heading leading-none">"</span>
                        <p className="font-drama italic text-2xl md:text-3xl lg:text-4xl text-center relative z-10 leading-tight">
                            We built Remesa around a single principle: restaurant technology should be infrastructure, not a toll booth. Your growth should never cost you more. No per-cover fees, no data hoarding, no locked-in contracts. Just elegant flow and intelligent CRM for the independent.
                        </p>
                    </div>
                </div>

                {/* Call to action */}
                <div className="fade-up text-center border-t border-primary/10 pt-20">
                    <span className="font-data text-xs text-accent font-bold tracking-widest uppercase mb-4 block">Explore the engineering behind Remesa</span>
                    <h2 className="font-heading font-bold text-4xl text-primary mb-8">Read the full build journal</h2>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/contact" className="magnetic-button bg-primary text-background px-8 py-4 rounded-full font-sans font-bold hover:bg-primary/90 transition-colors w-full sm:w-auto text-center flex items-center justify-center gap-2">
                            <span className="relative z-10 flex items-center gap-2">Start a Project <ArrowRight size={18} /></span>
                        </Link>
                        <Link to="/insights" state={{ filter: 'build-journal' }} className="magnetic-button border border-primary/20 bg-transparent text-primary px-8 py-4 rounded-full font-sans font-bold hover:bg-primary/5 transition-colors w-full sm:w-auto text-center">
                            <span className="relative z-10">Read Build Journal</span>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProjectRemesa;

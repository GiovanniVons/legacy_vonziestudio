import React from 'react';
import CaseStudyLayout from '../components/CaseStudyLayout';

const ProjectRemesa = () => (
    <CaseStudyLayout
        meta={{
            title: 'Remesa',
            seoTitle: 'Case Study: Remesa | Vonzie Studio Projects',
            seoDescription: 'How Vonzie Studio designed and built Remesa, a full-stack reservation platform for independent restaurants. No per-cover fees, full data ownership, and a booking widget that deploys in 5 minutes.',
            seoUrl: 'https://vonzie.studio/projects/remesa',
            seoImage: 'https://vonzie.studio/assets/projects/remesa-hero.jpg',
            seoKeywords: 'Remesa, restaurant reservation software, booking platform, Vonzie Studio, SaaS case study, hospitality technology',
            schemaName: 'Remesa Case Study',
            schemaGenre: 'SaaS Product Case Study',
            client: 'Vonzie Studio',
            tier: 'Vonzie Manager',
            tierBadge: { label: 'Vonzie Manager', subtitle: 'Full-Stack SaaS Product' },
            siteUrl: 'https://remesa.vonzie.app',
            location: 'Netherlands',
            industry: 'Restaurant Technology',
        }}
        heroImage={{
            src: '/assets/projects/remesa-hero.webp',
            alt: 'Remesa reservation platform landing page showing the dashboard with daily covers, lunch, dinner, and pending reservation metrics',
        }}
        overview={[
            'Remesa is a reservation management platform we designed and built from the ground up for independent restaurants in Europe. The name means "batch" or "shipment" in Spanish and Dutch, reflecting the platform\'s core purpose: managing the flow of guests through a restaurant\'s dining room.',
            'Most reservation platforms either overcharge with per-cover fees, lock restaurants into opaque contracts, or funnel guest data into corporate ecosystems owned by hotel conglomerates, financial services companies, and food delivery corporations. We built Remesa to fill the gap: transparent flat pricing starting at EUR 19 per month, full data ownership, and a booking widget that deploys with a single script tag.',
            'This is not a client project. Remesa is Vonzie Studio\'s own product, built with the same architectural precision we bring to client work, but with the freedom to make every design decision ourselves. From the availability engine to the AI briefings, every feature exists because we believe it solves a real problem for the restaurants we serve.',
        ]}
        challengeIntro="Before writing a single line of code, we spent two months researching the total cost of ownership across 12 reservation platforms. The findings shaped every product decision we made."
        challenges={[
            { label: 'Per-Cover Pricing', text: 'The dominant platforms charge EUR 1 to EUR 2 per seated guest. A busy 60-seat restaurant can pay EUR 20,000 to EUR 50,000 per year in per-cover fees alone. Success is taxed, not rewarded.' },
            { label: 'Data Exploitation', text: "Every major reservation platform is now owned by a corporation with interests beyond restaurants. Guest data feeds hotel packages, card member marketing, and delivery order ecosystems. The restaurant's most valuable asset, their guest relationships, belongs to someone else." },
            { label: 'Pricing Opacity', text: 'One platform quotes per-cover fees, another bundles email notifications as an add-on, a third requires a phone call just to learn the price. Transparent pricing is the exception, not the rule.' },
            { label: 'Complexity Gap', text: 'Budget tools lack POS integration and CRM. Enterprise platforms cost EUR 499 to EUR 899 per month. The EUR 49 to EUR 99 sweet spot for small-to-medium independents is remarkably underserved.' },
        ]}
        solutionIntro="We designed Remesa around three non-negotiable principles: flat monthly pricing with no per-cover fees, full data ownership for the restaurant, and a setup flow that gets any restaurant live in under 10 minutes. Then we built the platform to deliver on all three."
        features={[
            { title: 'Real-Time Availability Engine', desc: 'Five parallel database queries, interval overlap math across tables, sections, and service periods. Every time slot a guest sees is accurate. No caching on availability data. Response time under 50 milliseconds.' },
            { title: '6-Step Booking Widget', desc: 'An accordion-based booking flow that embeds on any website with a single script tag. Under 50KB, five languages with automatic detection, built-in honeypot spam protection, and a waitlist fallback when fully booked.' },
            { title: 'Canvas-Based Floor Plan Editor', desc: 'A full Konva canvas editor for placing tables and drawing walls, a live operations view for real-time seating during service, and a compact viewer for table assignment inside the reservation panel.' },
            { title: 'Automated Guest CRM', desc: 'Every booking automatically builds a guest profile with visit counts, preferences, allergies, and VIP status. Guests who visit three or more times are promoted to MVP. No manual data entry required.' },
            { title: 'Smart No-Show Prevention', desc: 'A three-layer system: automated email reminders at 24 hours and 2 hours, Stripe-powered smart deposits with manual capture, and a waitlist that automatically fills cancellations.' },
            { title: 'AI Daily Briefings & Churn Prediction', desc: 'Every morning, Claude reads today\'s reservations and writes a briefing for the manager. Deterministic churn scoring flags at-risk guests. Signed outbound webhooks push events to external systems.' },
            { title: 'Stripe Billing with Tier Gating', desc: 'Three tiers (Essential at EUR 19, Grow at EUR 39, Pro at EUR 79) with 14-day free trials, Stripe-managed billing, and runtime feature gating that unlocks capabilities per plan.' },
            { title: 'White-Label Branding', desc: 'Pro-tier restaurants get full white-label: every trace of Remesa removed from guest-facing touchpoints. Custom VIP tags, full CSV data export, and branded email templates.' },
        ]}
        resultsTitle="4. What We Built"
        resultsIntro="The scope of Remesa goes beyond a typical client engagement. This is a full product with authentication, billing, real-time data, and AI, built to serve hundreds of restaurants simultaneously."
        results={[
            { title: 'Full-Stack Next.js + Supabase Platform', desc: 'Server components, server actions, row-level security, real-time subscriptions, and edge-deployed APIs powering the entire stack.' },
            { title: 'Real-Time Availability in Under 50ms', desc: 'Parallel database queries, interval overlap math, same-day cutoffs, and server-side re-verification eliminating double-bookings entirely.' },
            { title: 'Embeddable Widget at 50KB', desc: 'Single script tag deployment. Works on WordPress, Squarespace, Wix, or raw HTML. Five European languages with locale-aware formatting.' },
            { title: 'Canvas Floor Plan with Live Seating', desc: 'Drag-and-drop table placement, wall drawing, and a real-time operations view showing occupied, available, and reserved tables during service.' },
            { title: 'Three-Tier Subscription System', desc: 'Stripe webhooks, trial management, and runtime feature gating. No per-cover fees on any plan. Flat monthly pricing that scales by features, not by success.' },
            { title: 'AI-Powered Intelligence Layer', desc: 'Claude-generated daily briefings, deterministic guest churn scoring, and signed outbound webhooks for third-party integrations.' },
            { title: '20 Build Journal Articles', desc: 'Every engineering decision documented: from the onboarding wizard to the availability engine, from the status lifecycle to the email template system.' },
        ]}
        quote={{
            text: "We built Remesa around a single principle: restaurant technology should be infrastructure, not a toll booth. Your growth should never cost you more. No per-cover fees, no data hoarding, no locked-in contracts. Just elegant flow and intelligent CRM for the independent.",
            variant: 'dark',
        }}
        cta={{
            tagline: 'Explore the engineering behind Remesa',
            heading: 'Read the full build journal',
            secondaryLabel: 'Read Build Journal',
            secondaryTo: '/insights',
            secondaryState: { filter: 'build-journal' },
        }}
    />
);

export default ProjectRemesa;

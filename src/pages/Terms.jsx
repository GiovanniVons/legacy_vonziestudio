import React, { useEffect } from 'react';
import gsap from 'gsap';
import SEO from '../components/SEO';
import LangLink from '../components/LangLink';
import { useLang } from '../context/LanguageContext';
import { termsSeo, termsPage } from '../data/copy/misc';

const Terms = () => {
    const { lang, t } = useLang();

    useEffect(() => {
        window.scrollTo(0, 0);

        const ctx = gsap.context(() => {
            gsap.fromTo('.fade-up',
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power3.out'
                }
            );
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen bg-background pt-32 pb-24 selection:bg-accent/30">
            <SEO
                title={t(termsSeo.title)}
                description={t(termsSeo.description)}
            />

            <div className="max-w-3xl mx-auto px-6">
                <LangLink to="/" className="fade-up inline-block text-sm text-textdark/50 hover:text-accent font-data tracking-widest uppercase mb-16 transition-colors">
                    {t(termsPage.backToHome)}
                </LangLink>

                {/* Dutch disclaimer banner */}
                {lang === 'nl' && (
                    <div className="fade-up mb-8 p-6 bg-accent/10 border border-accent/20 rounded-2xl">
                        <p className="font-sans text-primary font-medium mb-2">
                            {t(termsPage.dutchDisclaimer)}
                        </p>
                        <LangLink to="/terms" className="font-sans text-sm text-accent hover:text-primary transition-colors font-medium">
                            {t(termsPage.dutchDisclaimerLink)}
                        </LangLink>
                    </div>
                )}

                <div className="fade-up mb-24 border-b border-primary/10 pb-16">
                    <h1 className="font-heading font-bold text-fluid-hero text-primary tracking-tight mb-8">
                        {t(termsPage.heading)}
                    </h1>
                    <div className="text-textdark/60 space-y-3 font-data text-sm tracking-wide">
                        <p className="font-sans font-bold text-primary text-base mb-6 block">Effective Date: February 1, 2026</p>
                        <p>Vonzie Media (trading as Vonzie Studio)</p>
                        <p>Stationsstraat 5, 4571 LA Axel, The Netherlands</p>
                        <p>Phone: +31 643668000</p>
                        <p>Email: admin@vonzie.studio or hello@vonzie.studio</p>
                        <p>KVK: 77311051 | BTW ID: NL003179820B88</p>
                    </div>
                </div>

                <div className="fade-up text-textdark/80 font-light leading-relaxed space-y-12 pb-32">

                    {/* Intro */}
                    <div className="space-y-6">
                        <p>
                            These Terms and Conditions ("Terms") govern your access to and use of website design, development, hosting, maintenance, and related services ("Website Services"), as well as access to Vonzie ReMesa, Vonzie Nexus, and any future applications ("SaaS Applications") provided by Vonzie Studio. By submitting a project request, signing a proposal, paying any fee, or using our services, you ("Client") accept these Terms in full. If you do not agree, do not use our services.
                        </p>
                        <p>
                            These Terms form a binding contract between Vonzie Media ("we", "us", "our") and the Client. We may update them with notice (e.g., via email or website); continued use constitutes acceptance. These Terms provide a general framework; specific proposals, contracts, or agreements may vary or supplement these Terms based on the offer provided and the Client's needs.
                        </p>
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">1. Services Description</h2>
                        <p>
                            We specialize in custom restaurant websites (cafes, single-location, performance/growth-focused, and multi-location chains). All services are tailored for the hospitality industry, emphasizing fast loading, mobile optimization, reservation integration, SEO/local/AI search optimization, GDPR compliance, and conversion to reservations/bookings. Websites and projects are provided on a lease basis; all content, designs, and related intellectual property remain owned by us (see Section 5 for details).
                        </p>

                        <div className="space-y-4">
                            <h3 className="font-sans font-bold text-xl text-primary/90">Packages <span className="text-textdark/60 text-base font-normal">(prices excl. VAT, subject to change):</span></h3>
                            <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                                <li><strong>Small Restaurant &amp; Cafe:</strong> &euro;1,000 one-time setup + &euro;65/month. Includes: complete 5-page website (Home, About, Team, Menu, Contact), custom domain support, hosting, SSL, unlimited basic edits (text, images, menus) limited to 1 hour of work per month, reservation integration, GDPR/Nexus module, delivery in ~1 week, SEO optimization. Minimum initial term: 12 months.</li>
                                <li><strong>Performance Restaurants:</strong> &euro;2,500 one-time + &euro;175/month. Includes everything in Small + fully custom design (often Webflow-based), advanced analytics/heatmaps, quarterly optimization rounds, full ReMesa + Nexus integration, strategic support, project dashboard. Basic edits limited to 1 hour of work per month. Minimum initial term: 12 months (4 cycles).</li>
                                <li><strong>Multi-location:</strong> Custom pricing/quote. Includes everything in Performance + scalable multi-site architecture, centralized CMS, location-specific pages/SEO, brand controls, custom APIs/integrations, dedicated management, phased rollout. Edits and other terms based on custom discussion and contract. For custom/multi-location projects, the monthly retainer is evaluated every 3 months; if adjustments are needed, we will discuss with the Client.</li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-bold text-xl text-primary/90">Included SaaS Applications</h3>
                            <p>Bundled in monthly retainer for Performance+; may be licensed separately via nexus.vonzie.app, remesa.vonzie.app &ndash; separate terms may apply for standalone use.</p>
                            <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                                <li><strong>Vonzie ReMesa:</strong> (currently in beta; expected full launch by mid-2026): Reservation management via website widget, reservation page, and links to Google for table bookings. Features include real-time table availability, automated confirmations, guest preference tracking, and no-show reduction tools. No payment processing is handled; focus is on booking software. During beta, we provide no coverage or liability for issues &ndash; Clients must report problems directly. Terms will be revisited upon full launch.</li>
                                <li><strong>Vonzie Nexus:</strong> GDPR/privacy compliance &ndash; AI cookie scanning, consent banners, auto-generated privacy policies, data request handling, consent analytics, multi-language support.</li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-bold text-xl text-primary/90">Scope of Monthly Retainer</h3>
                            <p>Hosting, maintenance, basic content edits/updates (limited as specified per package; exclusions for major redesigns, new pages, custom development, or excessive requests beyond the hourly limit), security updates, monitoring, access to included SaaS apps, quarterly optimizations (Performance+). Major redesigns, new features, or excessive edits are additional (quoted separately).</p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-bold text-xl text-primary/90">Optional Add-ons</h3>
                            <p>Examples: Branding package (&euro;1,000), professional copywriting (&euro;200/page), extra translations, advanced web experiences (&euro;5,000+).</p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-bold text-xl text-primary/90">Express 24-Hour Delivery</h3>
                            <p>Express 24-Hour Delivery is available for Tier 1 at an additional &euro;500. The 24-hour clock starts upon receipt of assets and payment. Express delivery is final with no revision round.</p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-bold text-xl text-primary/90">Exclusions</h3>
                            <p>Custom development outside quoted scope, third-party payment gateways/fees, domain registration/renewal costs (if not included), marketing/advertising, legal/compliance advice beyond Nexus tools, client-side custom code.</p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-sans font-bold text-xl text-primary/90">Onboarding Process</h3>
                            <p>Project request &rarr; confirmation &rarr; onboarding questionnaire/dashboard &rarr; design/briefing &rarr; development &rarr; launch &amp; optimize. Timelines are estimates; delays due to Client feedback may extend them. Each project is initiated with a proposal accompanied by a contract agreeing to these Terms (or variations thereof).</p>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">2. Client Obligations</h2>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li>Provide timely, accurate content, logos, branding assets, access credentials, and approvals.</li>
                            <li>Ensure content does not infringe third-party IP, is lawful, and complies with applicable laws (e.g., advertising rules for menus/offers).</li>
                            <li>Maintain your own reservation policies, guest agreements, payment processing, and full GDPR compliance responsibility for your operations.</li>
                            <li>Not reverse-engineer, copy, or misuse SaaS Applications or our code/tools.</li>
                            <li><strong>For reservations via ReMesa:</strong> You handle all guest communications, cancellations, payments, disputes, overbooking prevention, no-shows, double-bookings, and legal obligations arising from bookings. We disclaim all liability for reservation-related issues, especially during beta.</li>
                        </ul>
                    </section>

                    {/* Section 3 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">3. Payments &amp; Billing</h2>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li><strong>One-time setup fee:</strong> Due upfront (activates project/dashboard). Payable via iDEAL, SEPA, or other preferred methods; we prefer SEPA for one-time fees and membership activation.</li>
                            <li><strong>Monthly retainer:</strong> Invoiced/paid in advance (auto-renewal via SEPA auto-debit using Stripe). Paid via bank transfer, invoice, or agreed processor.</li>
                            <li>All prices excl. VAT (21% or current Dutch rate). Late payments: 1.5% interest per month + collection costs.</li>
                            <li>Non-payment &rarr; service suspension (including website/SaaS access) after 7-day notice.</li>
                            <li>Upgrades/downgrades: Pro-rated or quoted; minimum terms apply to new package.</li>
                            <li>No refunds after project commencement or for partial months/periods. Setup fees generally non-refundable.</li>
                            <li>Promotions (e.g., 50% off first 5 setups) are limited and non-transferable.</li>
                        </ul>
                    </section>

                    {/* Section 4 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">4. Term &amp; Termination</h2>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li><strong>Initial Term:</strong> 12 months minimum (or as specified in proposal/contract). Auto-renews monthly for basic retainers or quarterly (3-month cycles) for performance retainers.</li>
                            <li><strong>Cancellation:</strong> Written notice (email) at least 30 days before renewal. Early termination: Pay remaining minimum term fees + any outstanding amounts.</li>
                            <li>We may terminate immediately for breach, non-payment (&gt;14 days), or illegal use.</li>
                            <li><strong>Post-termination:</strong> Access to SaaS/website revoked. Since projects are leased, all content and designs remain our IP. Website/data export (e.g., for migration) is possible upon request (additional fee); process, format, timeline, and details will be communicated clearly in writing with the Client, specific to their situation and following legal requirements. Data deletion per Privacy Policy. Backups and retention follow legal basis.</li>
                        </ul>
                    </section>

                    {/* Section 5 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">5. Intellectual Property &amp; Licenses</h2>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li>We (or our licensors) retain all rights, title, and interest to pre-existing tools, code, templates, SaaS Applications (ReMesa, Nexus, etc.), designs, know-how, and all content/designs created for projects. Projects are provided on a lease basis; no ownership transfers to Client.</li>
                            <li>Upon full payment of setup + ongoing fees: Client receives a non-exclusive, perpetual license to use the final website (for its intended purpose) and the integrated SaaS Applications during the term.</li>
                            <li>Client grants us a worldwide, royalty-free license to use your content, branding, and data solely to provide services.</li>
                            <li>We may display your site in our portfolio (anonymized if requested).</li>
                            <li>SaaS Applications: Subscription license only; no ownership transfer.</li>
                            <li>For multi-location or custom projects: IP terms as specified in custom contract.</li>
                        </ul>
                    </section>

                    {/* Section 6 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">6. Data Privacy &amp; Security</h2>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li>We act as data processor for visitor data collected via your website/Nexus/ReMesa (e.g., cookies, consent logs, reservation data). You are the data controller for your operations and guest data. See our separate Privacy Policy and Cookie Policy, which are incorporated by reference.</li>
                            <li>We implement reasonable security (HTTPS, SOC 2/ISO 27001 aligned where applicable for Nexus, encryption, audits).</li>
                            <li>Nexus handles cookie consent and compliance tools; however, we provide no guarantee of full legal compliance &ndash; you remain responsible.</li>
                            <li>International transfers: Processed within EEA or with appropriate safeguards.</li>
                            <li>A separate Data Processing Agreement (DPA) can be provided upon request. We recommend executing one for GDPR compliance.</li>
                        </ul>
                    </section>

                    {/* Section 7 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">7. Warranties, Disclaimers &amp; Limitation of Liability</h2>
                        <p>Services are provided "as is." We warrant professional performance but disclaim:</p>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li>Guarantees of specific results (traffic, reservations, sales, rankings, no-show reduction effectiveness).</li>
                            <li>Liability for third-party integrations (reservation calendars, payment processors, Webflow, etc.), downtime caused by Client or third parties, or force majeure.</li>
                            <li>Full accuracy of AI features (Nexus scanning, etc.).</li>
                            <li>Any coverage during ReMesa beta phase.</li>
                            <li>Responsibility for any damage to our or your intellectual property originating from Client actions or sources.</li>
                        </ul>
                        <div className="space-y-4">
                            <p><strong>Limitation:</strong> Our total liability (contract, tort, etc.) is capped at the total fees paid by you in the 12 months preceding the claim. We are not liable for indirect, consequential, lost profits, or punitive damages.</p>
                            <p>We do not require Clients to hold specific insurance, but we advise obtaining basic necessities such as cyber liability insurance for 2026 and beyond.</p>
                        </div>
                    </section>

                    {/* Section 8 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">8. Indemnification</h2>
                        <p>You agree to indemnify, defend, and hold us harmless from claims arising from: your content/IP infringement, your use of reservations/guest data, your breach of law, or misuse of services.</p>
                    </section>

                    {/* Section 9 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">9. Uptime, Support &amp; Backups</h2>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li>Reasonable efforts for 99.9% uptime (excl. scheduled maintenance and outages from third-party providers, which we cannot cover). Credits or remedies at our discretion only.</li>
                            <li>Support via dashboard/email during business hours (Netherlands time).</li>
                            <li>Backups: Websites and projects are backed up automatically. SaaS Applications follow their own backup routines as specified in their respective terms; frequency and retention follow legal basis. Restoration may incur fees.</li>
                        </ul>
                    </section>

                    {/* Section 10 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">10. Governing Law &amp; Dispute Resolution</h2>
                        <p>These Terms are governed by the laws of the Netherlands. Any disputes shall be exclusively resolved by the competent court in Middelburg (or Amsterdam if applicable). Before litigation, parties shall attempt amicable resolution.</p>
                    </section>

                    {/* Section 11 */}
                    <section className="space-y-8">
                        <h2 className="font-heading font-bold text-3xl text-primary border-b-2 border-primary/10 pb-4 mt-16">11. Miscellaneous</h2>
                        <ul className="list-disc pl-5 space-y-4 marker:text-accent">
                            <li><strong>Entire Agreement:</strong> These Terms + signed proposal/quote/contract prevail. Amendments in writing.</li>
                            <li><strong>Severability:</strong> Invalid provisions do not affect others.</li>
                            <li><strong>Assignment:</strong> Not without our written consent.</li>
                            <li><strong>Force Majeure:</strong> Excused for events beyond control (e.g., internet outages, strikes, cyberattacks).</li>
                            <li><strong>Notices:</strong> To your provided email or our admin@vonzie.studio.</li>
                            <li><strong>Third-Party Terms:</strong> Webflow, hosting providers, Stripe, etc., apply where relevant.</li>
                            <li><strong>Acceptable Use:</strong> You agree not to use services for spam, illegal activities, or excessive resource consumption. Anti-spam provisions: No unsolicited communications via our tools; comply with anti-spam laws (e.g., GDPR, CAN-SPAM equivalents).</li>
                            <li><strong>Standalone SaaS:</strong> For Nexus/ReMesa used outside packages, separate terms apply (available at respective apps).</li>
                        </ul>
                    </section>

                </div>
            </div>
        </div>
    );
};

export default Terms;

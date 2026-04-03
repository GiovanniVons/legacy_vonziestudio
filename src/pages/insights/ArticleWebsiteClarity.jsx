import React from 'react';
import { Quote, Target } from 'lucide-react';
import ArticleLayout from '../../components/ArticleLayout';
import { useLangOptional } from '../../context/LanguageContext';

const ArticleWebsiteClarity = () => {
    const { lang, t } = useLangOptional();

    const meta = {
        seoTitle: t({
            en: 'Website Clarity: Marketing vs Sales Engine | Vonzie Architecture Notes',
            nl: 'Website Helderheid: Marketing vs Sales Engine | Vonzie Architectuur Notities',
        }),
        seoDescription: t({
            en: "Why your restaurant website is failing to convert. The difference between marketing (Instagram, PR) and the actual sales engine (your custom web architecture).",
            nl: "Waarom de website van jouw restaurant niet converteert. Het verschil tussen marketing (Instagram, PR) en de daadwerkelijke sales engine (jouw maatwerk webarchitectuur).",
        }),
        seoUrl: `https://vonzie.studio/${lang}/insights/website-clarity`,
        seoKeywords: t({
            en: 'restaurant marketing strategy, website vs social media, hospitality digital sales engine, restaurant website conversion',
            nl: 'restaurant marketingstrategie, website vs social media, hospitality digitale sales engine, restaurant website conversie',
        }),
        schemaHeadline: t({
            en: "The Restaurant Website Misunderstanding: Marketing vs. Sales Engine",
            nl: "Het grote misverstand over restaurantwebsites: marketing vs. sales engine",
        }),
        schemaDate: '2026-02-26',
    };

    const header = {
        category: t({ en: 'Agency Economics', nl: 'Bureau Economie' }),
        date: t({ en: 'Feb 2026', nl: 'Feb 2026' }),
        readTime: t({ en: '6 Min Read', nl: '6 min leestijd' }),
        title: t({
            en: 'The Restaurant Website Misunderstanding: Marketing vs. The Sales Engine',
            nl: 'Het grote misverstand over restaurantwebsites: marketing vs. de sales engine',
        }),
        subtitle: t({
            en: 'Most hospitality operators treat their website like a digital flyer, a static brochure gathering dust on the internet. This is a fundamental misunderstanding of what a website actually does in your operational funnel.',
            nl: 'De meeste horecaondernemers behandelen hun website als een digitale flyer, een statische brochure die stof verzamelt op het internet. Dit is een fundamenteel misverstand over wat een website daadwerkelijk doet in jouw operationele funnel.',
        }),
    };

    const summary = t({
        en: "Instagram and PR are marketing tools designed to generate attention. Your website is fundamentally different: it is a Sales Engine designed to convert that attention into a transaction. Treating your website like a static \"digital flyer\" with unreadable PDFs and clunky widgets introduces massive friction exactly at the point of sale, destroying the ROI of your entire marketing budget.",
        nl: "Instagram en PR zijn marketingtools die ontworpen zijn om aandacht te genereren. Jouw website is fundamenteel anders: het is een Sales Engine die ontworpen is om die aandacht om te zetten in een transactie. Je website behandelen als een statische \"digitale flyer\" met onleesbare PDF's en logge widgets introduceert enorme frictie op precies het verkooppunt, en vernietigt de ROI van je volledige marketingbudget.",
    });

    const cta = {
        heading: t({ en: 'Audit Your Sales Engine', nl: 'Audit jouw Sales Engine' }),
        description: t({
            en: "Stop guessing why your $5k PR retainer isn't resulting in a fully booked dining room. Request our deep diagnostic web audit today.",
            nl: "Stop met gissen waarom je maandelijkse PR-investering niet resulteert in een volgeboekte eetzaal. Vraag vandaag nog onze diepgaande diagnostische webaudit aan.",
        }),
        buttonText: t({ en: 'Initialize Technical Audit', nl: 'Technische Audit Starten' }),
        buttonTo: '/audit',
    };

    return (
        <ArticleLayout meta={meta} header={header} summary={summary} cta={cta}>
            {lang === 'nl' ? (
                <>
                    <h2>De scheiding van kerk en staat</h2>
                    <p>
                        Om te begrijpen waarom je website niet werkt, moet je <strong>Marketing</strong> en <strong>Sales</strong> van elkaar scheiden. In de restaurantindustrie is marketing het genereren van aandacht. Het is je PR-bureau dat een vermelding regelt in een gerenommeerd platform. Het is je social media manager die een high-definition reel post van smeltende kaas. Marketing cre&euml;ert verlangen.
                    </p>
                    <p>
                        Maar aandacht betaalt je huur niet. Omzet betaalt je huur.
                    </p>
                    <p>
                        Je website is de <strong>Sales Engine</strong>. Het enige doel is om alle menselijke aandacht die door je marketing is gegenereerd op te vangen en systematisch om te zetten in een meetbare transactie: een bevestigde reservering, een aanvraag voor priv&eacute;-dining, of een directe online bestelling.
                    </p>

                    <div className="bg-primary/5 border-l-4 border-accent p-8 md:p-12 my-16 font-heading text-2xl text-primary leading-tight italic not-prose relative">
                        <Quote size={48} className="absolute -top-6 -left-4 text-accent/20 rotate-180" />
                        "Als je maandelijks duizenden euro's uitgeeft aan PR, maar je website laadt 6 seconden op een mobiele verbinding, betaal je om een emmer te vullen met een enorm gat in de bodem."
                    </div>

                    <h2>De "digitale flyer"-ziekte</h2>
                    <p>
                        Wanneer een eigenaar zijn website als een "digitale flyer" beschouwt, neemt hij verschrikkelijke architecturale beslissingen. Ze kopen een WordPress-thema van &euro;50 of klussen een Squarespace-site in elkaar. Ze uploaden een PDF-menukaart van 10MB. Ze plakken een generieke widget voor hun reserveringssysteem.
                    </p>
                    <p>
                        Deze amateuristische aanpak introduceert enorme frictie op precies het verkooppunt.
                    </p>
                    <ul>
                        <li><strong>De PDF-menukaart:</strong> Dwingt de gebruiker om te knijpen, zoomen en moeizaam prijzen te lezen op een klein scherm. De cognitieve belasting schiet omhoog en de gebruiker laat het idee om uit eten te gaan vallen.</li>
                        <li><strong>Layout Shifts:</strong> Generieke thema's hebben last van Cumulative Layout Shift (CLS). Net als de gebruiker op "Reserveren" wil klikken, springt de pagina, misklikken ze, raken gefrustreerd en vertrekken.</li>
                        <li><strong>De 6-secondenboete:</strong> Als je zware, niet-geoptimaliseerde afbeeldingen langer dan 3 seconden laden, bewijzen Google-gegevens dat je direct 53% van je verkeer verliest.</li>
                    </ul>

                    <div className="bg-primary/5 border border-primary/10 rounded-[2rem] p-8 md:p-14 my-16 md:my-24 shadow-sm not-prose">
                        <h3 className="mt-0 flex items-center gap-4 text-3xl font-heading font-bold text-primary mb-8 tracking-tight">
                            <Target size={32} className="text-accent flex-shrink-0" />
                            Anatomie van een Sales Engine
                        </h3>
                        <p className="text-xl text-textdark/80 mb-8 leading-relaxed">
                            Een Vonzie Studio architectuurbouw is geen design-update. Het is een systematische verwijdering van frictie uit je verkoopproces.
                        </p>
                        <ul className="mb-0 space-y-6 text-lg md:text-xl text-textdark/80">
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">1.</span> <span><strong className="tracking-wide text-primary">Zero-Latency Boekingspaden:</strong> We ontkoppelen je boekingswidget (Resy, SevenRooms) zodat deze direct de viewport overneemt, zonder te wachten tot enorme hero-afbeeldingen eerst zijn geladen.</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">2.</span> <span><strong className="tracking-wide text-primary">Native React Menu's:</strong> We vertalen je platte menukaarten naar interactieve React-componenten. Dit voldoet aan Google's Semantic AI-zoekopdrachten en biedt tegelijkertijd een vlekkeloze scrollervaring van 120fps voor de gast.</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">3.</span> <span><strong className="tracking-wide text-primary">Performance Analytics:</strong> We lanceren niet en laten je vervolgens aan je lot over. Onze Tier 02 builds bevatten continu tracking om precies te identificeren waar gebruikers afhaken, zodat we actief omzetverlies kunnen beperken.</span></li>
                        </ul>
                    </div>

                    <h2>Bouwen voor AI-zoekintentie</h2>
                    <p>
                        Het "digitale flyer"-model is compleet dood in het tijdperk van AI. Engines zoals Perplexity en SearchGPT lezen geen PDF's. Ze geven niets om je mooie typografie als de onderliggende code niet correct is gestructureerd.
                    </p>
                    <p>
                        Om te presteren moet je website "Information Gain" leveren aan deze modellen. Het moet correcte JSON-LD gestructureerde schema gebruiken om exact te declareren welk type restaurant je bent, in welke prijsklasse je valt en welke gerechten je precies serveert. Als je site niet gebouwd is om met een machine te communiceren, zal de machine jou niet aanbevelen aan de mens.
                    </p>
                    <p>
                        Stop met optimaliseren voor een flyer. Begin met engineeren voor conversies.
                    </p>
                </>
            ) : (
                <>
                    <h2>The Separation of Church and State</h2>
                    <p>
                        To understand why your website isn't working, you have to separate <strong>Marketing</strong> from <strong>Sales</strong>. In the restaurant industry, marketing is the act of generating attention. It is your PR agency securing a write-up in Eater. It is your social media manager posting a high-definition reel of a cheese pull. Marketing creates desire.
                    </p>
                    <p>
                        But attention does not pay your lease. Revenue pays your lease.
                    </p>
                    <p>
                        Your website is the <strong>Sales Engine</strong>. Its sole purpose is to capture all of the human attention generated by your marketing and systematically convert it into a measurable transaction: a confirmed reservation, a private dining inquiry, or a direct online order.
                    </p>

                    <div className="bg-primary/5 border-l-4 border-accent p-8 md:p-12 my-16 font-heading text-2xl text-primary leading-tight italic not-prose relative">
                        <Quote size={48} className="absolute -top-6 -left-4 text-accent/20 rotate-180" />
                        "If you spend $5,000 a month on PR but your website takes 6 seconds to load on a mobile connection, you are paying to fill a bucket with a massive hole in the bottom."
                    </div>

                    <h2>The "Digital Flyer" Disease</h2>
                    <p>
                        When an owner views their website as a "digital flyer," they make terrible architectural decisions. They buy a $50 WordPress theme or slap together a Squarespace site. They upload a 10MB PDF of their menu. They paste a generic widget for their booking system.
                    </p>
                    <p>
                        This amateur approach introduces massive friction exactly at the point of sale.
                    </p>
                    <ul>
                        <li><strong>The PDF Menu:</strong> Forces the user to pinch, zoom, and struggle to read pricing on a tiny screen. Cognitive load spikes, and the user abandons the intent to dine.</li>
                        <li><strong>Layout Shifts:</strong> Generic themes suffer from Cumulative Layout Shift (CLS). Just as the user tries to click "Reserve," the page jumps, they misclick, get frustrated, and leave.</li>
                        <li><strong>The 6-Second Penalty:</strong> If your heavy, unoptimized images take longer than 3 seconds to load, Google data proves you lose 53% of your traffic instantly.</li>
                    </ul>

                    <div className="bg-primary/5 border border-primary/10 rounded-[2rem] p-8 md:p-14 my-16 md:my-24 shadow-sm not-prose">
                        <h3 className="mt-0 flex items-center gap-4 text-3xl font-heading font-bold text-primary mb-8 tracking-tight">
                            <Target size={32} className="text-accent flex-shrink-0" />
                            Anatomy of a Sales Engine
                        </h3>
                        <p className="text-xl text-textdark/80 mb-8 leading-relaxed">
                            A Vonzie Studio architecture build is not a design update. It is a systematic removal of friction from your sales process.
                        </p>
                        <ul className="mb-0 space-y-6 text-lg md:text-xl text-textdark/80">
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">1.</span> <span><strong className="tracking-wide text-primary">Zero-Latency Booking Paths:</strong> We decouple your booking widget (Resy, SevenRooms) so it commands the view-port instantly, without waiting for massive hero images to render first.</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">2.</span> <span><strong className="tracking-wide text-primary">Native React Menus:</strong> We translate your flat menus into interactive React components. This satisfies Google's Semantic AI search while providing a flawless, 120fps scrolling experience for the diner.</span></li>
                            <li className="flex items-start gap-3"><span className="text-accent mt-1">3.</span> <span><strong className="tracking-wide text-primary">Performance Analytics:</strong> We don't just launch and leave. Our Tier 02 builds include continuous tracking to identify exactly where users drop off, allowing us to actively mitigate revenue leak.</span></li>
                        </ul>
                    </div>

                    <h2>Building for AI Search Intent</h2>
                    <p>
                        The "digital flyer" model is completely dead in the era of AI. Engines like Perplexity and SearchGPT don't read PDFs. They don't care about your cool typography if the underlying code isn't structured correctly.
                    </p>
                    <p>
                        To perform, your website must feed "Information Gain" to these models. It must use proper JSON-LD structured schema to declare exactly what type of restaurant you are, what pricing tier you occupy, and what exact dishes you serve. If your site isn't built to talk to a machine, the machine won't recommend you to the human.
                    </p>
                    <p>
                        Stop optimizing for a flyer. Start engineering for conversions.
                    </p>
                </>
            )}
        </ArticleLayout>
    );
};

export default ArticleWebsiteClarity;

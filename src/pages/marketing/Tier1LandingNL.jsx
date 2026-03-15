import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight, Rocket, Shield, Zap, Server, Lock, Wrench, Gauge } from 'lucide-react';
import SEO from '../../components/SEO';

gsap.registerPlugin(ScrollTrigger);

const Tier1LandingNL = () => {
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

            gsap.utils.toArray(".scroll-reveal").forEach((el) => {
                gsap.from(el, {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                    }
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="font-sans bg-background">
            <SEO
                title="Restaurant Website Architectuur | Vonzie Studio"
                description="Jouw website is het instrument voor meer gasten. Maatwerk website architectuur voor restaurants en cafés, gebouwd in 24 uur. Vanaf €500."
                url="https://vonzie.studio/marketing/restaurant-website"
                keywords="restaurant website, cafe website, horeca website, website laten maken restaurant, vonzie studio"
            />

            {/* ========== 1. HERO ========== */}
            <section className="bg-primary min-h-screen flex flex-col relative overflow-hidden">
                {/* Minimal header */}
                <div className="fade-up flex items-center justify-between px-6 md:px-12 pt-6 md:pt-8">
                    <Link to="/" className="font-data text-background/80 text-sm tracking-[0.2em] hover:text-background transition-colors">
                        VONZIE STUDIO.
                    </Link>
                    <Link
                        to="/assessment"
                        className="magnetic-button bg-accent text-background px-5 py-2.5 rounded-full font-sans text-sm font-medium hover:bg-accent/90 transition-colors"
                    >
                        <span className="relative z-10">Start Bouw</span>
                    </Link>
                </div>

                {/* Hero content */}
                <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-24 pb-16 md:pb-24 max-w-6xl">
                    <p className="fade-up font-data text-accent text-xs tracking-[0.3em] uppercase mb-8">
                        Tier_01 Architectuur | Sales Brief
                    </p>
                    <h1 className="fade-up font-heading font-bold text-4xl md:text-6xl lg:text-8xl text-background tracking-tight leading-[1.05] mb-6">
                        Jouw website is<br />
                        het <span className="text-accent">_Instrument</span><br />
                        voor meer gasten
                    </h1>
                    <p className="fade-up text-background/60 text-lg md:text-xl max-w-xl mb-10">
                        Welkom in 2026. En de meest efficiënte website agency in Nederland.
                    </p>
                    <div className="fade-up">
                        <Link
                            to="/assessment"
                            className="magnetic-button inline-flex items-center gap-2 bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-medium hover:bg-accent/90 transition-colors"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Start jouw project <ArrowRight size={18} />
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Accent top bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
            </section>

            {/* ========== 2. PROBLEM ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Het _algemene probleem met websites
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-16 max-w-4xl">
                        Een website die klanten kost in plaats van genereert.
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            {
                                title: "Trage Laadtijden",
                                desc: "Gasten vertrekken voordat de pagina laadt. 53% verlaat een site die langer dan 3 seconden duurt."
                            },
                            {
                                title: "Generieke Templates",
                                desc: "Copy-paste ontwerpen die de sfeer van jouw zaak niet weten te vangen."
                            },
                            {
                                title: "Statische PDF Menu's",
                                desc: "Kapot op mobiel, onzichtbaar voor zoekmachines, onmogelijk om snel te updaten."
                            },
                            {
                                title: "Opgeblazen Tijdlijnen",
                                desc: "Bureaus rekenen duizenden euro's en doen er maanden over om iets middelmatigs op te leveren."
                            }
                        ].map((item, i) => (
                            <div key={i} className="scroll-reveal bg-white/60 border-l-4 border-accent rounded-2xl p-6 md:p-8">
                                <h3 className="font-heading font-bold text-xl text-primary mb-3">{item.title}</h3>
                                <p className="text-textdark/70 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 3. SOLUTION ========== */}
            <section className="bg-background pb-20 md:pb-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        De oplossing
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-6 max-w-4xl">
                        Een op maat gemaakt digitaal instrument voor jouw restaurant.
                    </h2>
                    <p className="scroll-reveal text-textdark/70 text-lg max-w-3xl mb-12">
                        7 jaar aan custom webdesign-ervaring gecomprimeerd tot een AI-gestuurde workflow. Wij bouwen de basis van jouw website in één dag, en optimaliseren vervolgens op basis van echte gasten data.
                    </p>

                    {/* Value props */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {[
                            {
                                icon: <Rocket className="text-accent" size={24} />,
                                text: "Geen \"laat ze goed voelen door meer tijd in meetings te besteden\" mentaliteit."
                            },
                            {
                                icon: <Shield className="text-accent" size={24} />,
                                text: "AVG-compliant vanaf dag één. Met onze eigen cookie en privacy automatisering."
                            },
                            {
                                icon: <Zap className="text-accent" size={24} />,
                                text: "Zo min mogelijk externe afhankelijkheden."
                            }
                        ].map((item, i) => (
                            <div key={i} className="scroll-reveal flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    {item.icon}
                                </div>
                                <p className="text-textdark/80 leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { value: "24u", label: "Bouwtijd" },
                            { value: "0", label: "Externe Afhankelijkheden" },
                            { value: "100%", label: "Maatwerk Architectuur" }
                        ].map((stat, i) => (
                            <div key={i} className="scroll-reveal bg-primary rounded-2xl p-8 text-center">
                                <p className="font-heading font-bold text-4xl md:text-5xl text-accent mb-2">{stat.value}</p>
                                <p className="font-data text-xs text-background/60 tracking-widest uppercase">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 4. DID YOU KNOW ========== */}
            <section className="bg-primary py-20 md:py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-background/50 text-sm tracking-widest mb-6">
                        Wist je_
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-7xl text-background tracking-tight leading-tight mb-8">
                        Dat dit proces ooit 6 weken kostte? (En <span className="text-accent">_minimaal €4000,-</span>)
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-8 max-w-2xl">
                        Maar wij houden van win-win. Hier een rekenwonder op basis van tier_1:
                    </p>
                    <div className="scroll-reveal bg-background/5 border border-background/10 rounded-[2rem] p-6 md:p-8 max-w-2xl">
                        <p className="text-background/80 leading-relaxed font-data text-sm">
                            [ Je bespaart <span className="text-accent font-bold">87.5%</span>, met <span className="text-accent font-bold">41 dagen</span> minder hoofdpijn en onze tijd is <span className="text-accent font-bold">3.75x</span> zoveel waard. Wij noemen dat een win-win ]
                        </p>
                    </div>
                </div>
                <p className="font-data text-background/20 text-xs tracking-widest mt-8 max-w-5xl mx-auto">
                    TIER_01 ARCHITECTUUR &nbsp;|&nbsp; SALES BRIEF
                </p>
            </section>

            {/* ========== 5. PROTOCOLS ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Onze _protocollen
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-16">
                        Null tijdverspilling.
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                num: "01",
                                title: "Resultaat",
                                desc: "Behaal het doel."
                            },
                            {
                                num: "02",
                                title: "Architectuur",
                                desc: "Solide fundering, meetbaar en vindbaar."
                            },
                            {
                                num: "03",
                                title: "Snelheid",
                                desc: "Snel gebouwd, snel geladen, snel geleverd."
                            }
                        ].map((proto, i) => (
                            <div key={i} className="scroll-reveal bg-white/60 border border-primary/10 rounded-[2rem] p-8 md:p-10">
                                <p className="font-heading font-bold text-5xl text-accent/80 mb-6">{proto.num}</p>
                                <h3 className="font-heading font-bold text-2xl text-primary mb-3">{proto.title}</h3>
                                <p className="text-textdark/70 leading-relaxed">{proto.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 6. TIER_01 DETAILS ========== */}
            <section className="bg-primary py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Tier_01 Architectuur
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-background tracking-tight mb-4">
                        Kleine Restaurants & Cafés
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-12 max-w-2xl">
                        De compromisloze basis voor elke Vonzie Studio build. Ideaal voor lokale cafés, bistro's en 1-locatie zaken die een directe upgrade nodig hebben.
                    </p>

                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                        {/* Pain points checklist */}
                        <div className="flex-1">
                            <h3 className="scroll-reveal font-heading font-bold text-xl text-background mb-6">
                                Wanneer moet je een nieuwe fundering bouwen?
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "Je website laadt traag",
                                    "Slechte lokale vindbaarheid",
                                    "Geen cookie banners, privacy op de website",
                                    "Je gebruikt nog PDF's (geen online menu)",
                                    "Overtollige elementen op je website die afleiden",
                                    "Je hebt geen online reserveringssysteem",
                                    "Je website is in OF voor <2025 gebouwd"
                                ].map((item, i) => (
                                    <li key={i} className="scroll-reveal flex items-start gap-3 text-background/80">
                                        <span className="text-accent font-data font-bold mt-0.5">_</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="scroll-reveal font-drama italic text-accent/60 text-sm mt-6">
                                [geen AI search of voice optimalisaties]
                            </p>
                        </div>

                        {/* Pricing card */}
                        <div className="scroll-reveal w-full lg:w-80 bg-background rounded-[2rem] p-8 text-center flex-shrink-0">
                            <p className="font-data text-xs text-accent tracking-[0.3em] uppercase font-bold mb-4">
                                Jouw Investering
                            </p>
                            <p className="font-heading text-6xl md:text-7xl font-bold text-primary mb-1">€500</p>
                            <p className="font-data text-sm text-textdark/50 mb-6">eenmalige setup</p>
                            <div className="border-t border-primary/10 pt-6 mb-6">
                                <p className="font-heading text-2xl font-bold text-primary mb-1">+ €50/maand</p>
                                <p className="font-data text-xs text-textdark/50">min. 12 maanden retainer</p>
                            </div>
                            <Link
                                to="/assessment"
                                className="magnetic-button flex justify-center items-center w-full bg-accent text-background px-6 py-4 rounded-[2rem] font-sans font-medium hover:bg-accent/90 transition-colors"
                            >
                                <span className="relative z-10 flex items-center gap-2">Start Bouw <ArrowRight size={16} /></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 7. MONTHLY RETAINER ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Maandelijkse retainer
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-16 max-w-4xl">
                        Jouw website stopt nooit met werken. Wij ook niet.
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            {
                                icon: <Server className="text-background/80" size={24} />,
                                title: "Veilige Hosting",
                                desc: "Enterprise-grade infrastructuur met continue uptime-monitoring inbegrepen."
                            },
                            {
                                icon: <Lock className="text-background/80" size={24} />,
                                title: "Ecosysteem Toegang",
                                desc: "Basis licenties voor Vonzie ReMesa, Nexus en alle eigen integraties."
                            },
                            {
                                icon: <Wrench className="text-background/80" size={24} />,
                                title: "Doorlopend Onderhoud",
                                desc: "Routinematige prestatie-updates, beveiligingspatches en lokale SEO-indexering."
                            },
                            {
                                icon: <Gauge className="text-background/80" size={24} />,
                                title: "Prestatie-analyse",
                                desc: "Continue user-flow telemetrie voor maximale conversieratio's. Conversie gerichte optimalisatie rondes in Tier_02."
                            }
                        ].map((item, i) => (
                            <div key={i} className="scroll-reveal bg-primary rounded-[2rem] p-8">
                                <div className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center mb-4">
                                    {item.icon}
                                </div>
                                <h3 className="font-heading font-bold text-xl text-background mb-3">{item.title}</h3>
                                <p className="text-background/60 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== 8. BUILT IN 1 DAY ========== */}
            <section className="overflow-hidden">
                <div className="flex flex-col md:flex-row min-h-[80vh]">
                    {/* Left — accent background */}
                    <div className="w-full md:w-1/2 bg-accent px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center">
                        <p className="scroll-reveal font-data text-background/60 text-xs tracking-[0.3em] uppercase mb-6">
                            Gebouwd in
                        </p>
                        <p className="scroll-reveal font-heading font-bold text-7xl md:text-8xl lg:text-[10rem] text-background leading-none tracking-tight mb-8">
                            1<span className="text-primary">_</span>DAG
                        </p>
                        <p className="scroll-reveal text-background/80 text-lg max-w-sm mb-6">
                            Geen weken. Geen maanden.<br />
                            Eén enkele dag.
                        </p>
                        <p className="scroll-reveal font-data text-background/50 text-sm">
                            Wist je dat onze automatisering jou al minstens €1000,- bespaart?
                        </p>
                    </div>

                    {/* Right — light background with steps */}
                    <div className="w-full md:w-1/2 bg-background px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center">
                        <h3 className="scroll-reveal font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
                            Snelheid is een feature
                        </h3>
                        <p className="scroll-reveal text-textdark/70 mb-12 max-w-md">
                            Succes komt van het zo snel mogelijk verzamelen van echte data. Elke dag dat jouw website in een agency-pipeline zit, is een dag dat je potentiële gasten verliest.
                        </p>

                        <div className="space-y-8">
                            {[
                                {
                                    num: "1",
                                    title: "Bouw je project",
                                    desc: "Beantwoord een paar vragen in enkele minuten en stuur je aanvraag."
                                },
                                {
                                    num: "2",
                                    title: "We sturen je automatisch een voorstel",
                                    desc: "Het is 2026. Meer automatisering, meer tijd voor resultaten."
                                },
                                {
                                    num: "3",
                                    title: "Begin onboarding",
                                    desc: "Ook automatisch. [Lees stap 4]"
                                },
                                {
                                    num: "4",
                                    title: "Binnen 24 uur binnen",
                                    desc: "Niet automatisch. Hier investeren wij al onze kracht om resultaten te behalen voor jou."
                                }
                            ].map((step, i) => (
                                <div key={i} className="scroll-reveal flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-background font-data text-sm font-bold flex-shrink-0">
                                        {step.num}
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-bold text-primary mb-1">{step.title}</h4>
                                        <p className="text-textdark/60 text-sm">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 9. GROWTH PATH ========== */}
            <section className="bg-background py-20 md:py-32 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Groeipad
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-primary tracking-tight mb-4">
                        Schaal op wanneer jij er klaar voor bent.
                    </h2>
                    <p className="scroll-reveal text-textdark/60 text-lg mb-16 max-w-2xl">
                        Begin met Tier_01 en upgrade naarmate jouw restaurant groeit. Elke tier bouwt voort op de vorige.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Tier 01 — highlighted */}
                        <div className="scroll-reveal bg-primary text-background rounded-[2rem] p-8 md:p-10 flex flex-col">
                            <span className="font-data text-accent font-bold text-xs tracking-widest mb-3">TIER_01</span>
                            <h3 className="font-heading font-bold text-3xl mb-2">Essentieel</h3>
                            <p className="text-accent font-data text-sm font-bold mb-6">€500 + €50/mo</p>
                            <div className="border-t border-background/10 pt-6">
                                <ul className="space-y-3 text-sm text-background/70">
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Maatwerk Architectuur
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        High-Velocity Hosting
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Dynamische Menu Engine
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        AVG Compliance
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Tier 02 */}
                        <div className="scroll-reveal bg-white/60 border border-primary/10 rounded-[2rem] p-8 md:p-10 flex flex-col">
                            <span className="font-data text-accent font-bold text-xs tracking-widest mb-3">TIER_02</span>
                            <h3 className="font-heading font-bold text-3xl text-primary mb-2">Performance</h3>
                            <p className="text-accent font-data text-sm font-bold mb-6">€2.500 + €175/mo</p>
                            <div className="border-t border-primary/10 pt-6">
                                <ul className="space-y-3 text-sm text-textdark/70">
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Alles in Tier_01
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Reserveringsintegratie
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Kwartaaloptimalisatie
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Herbouw in het Webflow CMS
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Tier 03 */}
                        <div className="scroll-reveal bg-white/60 border border-primary/10 rounded-[2rem] p-8 md:p-10 flex flex-col">
                            <span className="font-data text-accent font-bold text-xs tracking-widest mb-3">TIER_03</span>
                            <h3 className="font-heading font-bold text-3xl text-primary mb-2">Enterprise</h3>
                            <p className="text-accent font-data text-sm font-bold mb-6">Custom - voor meerdere locaties</p>
                            <div className="border-t border-primary/10 pt-6">
                                <ul className="space-y-3 text-sm text-textdark/70">
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Alles in Tier_01 & 02
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Custom CMS
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Centraal Reserveringshub
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-accent mt-0.5 flex-shrink-0" />
                                        Multi-Lokalisatie
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== 10. CTA ========== */}
            <section id="start-bouw" className="bg-primary py-20 md:py-32 px-6 relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
                <div className="max-w-5xl mx-auto">
                    <p className="scroll-reveal font-data text-accent text-xs tracking-[0.3em] uppercase mb-4">
                        Klaar om te bouwen?
                    </p>
                    <h2 className="scroll-reveal font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-background tracking-tight mb-4">
                        Start jouw project<br />
                        <span className="text-accent">in minuten.</span>
                    </h2>
                    <p className="scroll-reveal text-background/60 text-lg mb-4 max-w-2xl">
                        Doorloop onze geautomatiseerde onboarding-diagnose, lever je merkidentiteit en menu aan, en wij deployen jouw volledig operationeel digitaal instrument binnen 24 uur.
                    </p>
                    <p className="scroll-reveal font-drama italic text-background/40 mb-10">
                        Of reageer simpelweg op deze e-mail en we plannen een onboarding-gesprek in.
                    </p>
                    <div className="scroll-reveal">
                        <Link
                            to="/assessment"
                            className="magnetic-button inline-flex items-center gap-2 bg-accent text-background px-10 py-5 rounded-[2rem] font-sans font-bold text-lg hover:bg-accent/90 transition-colors shadow-lg"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                START BOUW <ArrowRight size={20} />
                            </span>
                        </Link>
                    </div>
                    <p className="font-data text-background/20 text-xs tracking-widest mt-16">
                        VONZIE STUDIO. &nbsp;|&nbsp; EST. 2026
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Tier1LandingNL;

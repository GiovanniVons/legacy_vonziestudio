/**
 * Projects page + Case Study copy -- Projects.jsx gallery,
 * CaseStudyLayout.jsx static labels, and all ProjectXxx detail pages.
 *
 * Pattern: { en: "English", nl: "Dutch" }
 * Brand names (China Star Group, The Dog House Bali, etc.) stay English in both languages.
 */

// ---------------------------------------------------------------------------
// Projects.jsx -- gallery page
// ---------------------------------------------------------------------------

export const projectsPage = {
  seo: {
    title: {
      en: "Vonzie Studio Case Studies & Featured Work",
      nl: "Vonzie Studio Cases & Uitgelicht Werk",
    },
    description: {
      en: "Explore our latest digital architecture builds. See how we help premium restaurants, cafes, and hospitality groups capture more reservations online.",
      nl: "Ontdek onze nieuwste digitale architectuurprojecten. Zie hoe wij premium restaurants, cafes en horecagroepen helpen meer reserveringen te genereren.",
    },
  },
  label: { en: "Case Studies", nl: "Cases" },
  heading: { en: "Featured Projects", nl: "Uitgelichte projecten" },
  subtitle: {
    en: "A selection of websites built exclusively for ambitious hospitality brands.",
    nl: "Websites die we speciaal hebben gemaakt voor ambitieuze horecamerken.",
  },
  projects: [
    {
      id: "china-star-group",
      title: "China Star Group",
      client: "China Star Group",
      category: {
        en: "Food & Hospitality / Multi-Brand",
        nl: "Food & Horeca / Multi-Brand",
      },
      tier: "Tier_02",
      description: {
        en: "A luxury brand platform for a 60+ location restaurant group, unifying four dining concepts under one commanding corporate identity with Yuan Dining.",
        nl: "Een luxe merkplatform voor een restaurantgroep met 60+ locaties, dat vier horecaconcepten verenigt onder \u00e9\u00e9n krachtige bedrijfsidentiteit met Yuan Dining.",
      },
      image: "/assets/projects/chinese.webp",
    },
    {
      id: "olympiana-creamery",
      title: "Olympiana Creamery",
      client: "Olympiana Creamery",
      category: {
        en: "Artisan Dairy / Food & Beverage",
        nl: "Ambachtelijke Zuivel / Food & Beverage",
      },
      tier: "Tier_02",
      description: {
        en: "A cinematic storytelling website for the only farmstead Greek cheese brand in the United States. Born in Boston, made on a solar-powered sheep farm in Greece.",
        nl: "Een cinematische storytelling-website voor het enige boerderij Griekse kaasmerk in de Verenigde Staten. Ontstaan in Boston, gemaakt op een zonnepaneel-schapenboerderij in Griekenland.",
      },
      image: "/assets/projects/olympiana.webp",
    },
    {
      id: "remesa",
      title: "Remesa",
      client: "Vonzie Studio",
      category: {
        en: "Restaurant Reservation Platform",
        nl: "Reserveringsplatform voor Restaurants",
      },
      tier: "In-House",
      description: {
        en: "A full-stack reservation platform built for independent restaurants. No per-cover fees, no data hoarding, no locked-in contracts. Just elegant flow and intelligent CRM.",
        nl: "Een full-stack reserveringsplatform gebouwd voor onafhankelijke restaurants. Geen kosten per couvert, geen dataverzameling, geen vastgezette contracten. Gewoon elegante flow en intelligente CRM.",
      },
      image: "/assets/projects/remesa-hero.webp",
    },
    {
      id: "plaza-de-vogel",
      title: "Plaza de Vogel",
      client: "Plaza de Vogel",
      category: {
        en: "Family Restaurant & Cafeteria",
        nl: "Familierestaurant & Cafetaria",
      },
      tier: "Tier_02",
      description: {
        en: "A robust dual-purpose platform balancing online ordering velocity with relaxed dining reservations, managed entirely by a custom Webflow architecture.",
        nl: "Een robuust platform met dubbele functie dat online bestelsnelheid balanceert met ontspannen dinerreserveringen, volledig beheerd via een op maat gemaakte Webflow-architectuur.",
      },
      image: "/assets/plaza de vogel.avif",
    },
    {
      id: "the-dog-house-bali",
      title: "The Dog House Bali",
      client: "The Dog House Cafe",
      category: { en: "Food & Beverage", nl: "Food & Beverage" },
      tier: "Tier_01",
      description: {
        en: 'A "Conscious Cafe" in Canggu requiring a digital platform to bridge premium free-range dining with a philanthropic mission.',
        nl: 'Een "Conscious Cafe" in Canggu dat een digitaal platform nodig had om premium free-range dining te verbinden met een filantropische missie.',
      },
      image: "/assets/projects/doghousebali.webp",
    },
  ],
};

// ---------------------------------------------------------------------------
// CaseStudyLayout.jsx -- static labels (not project-specific content)
// ---------------------------------------------------------------------------

export const caseStudyLabels = {
  backToProjects: {
    en: "\u2190 Back to Projects",
    nl: "\u2190 Terug naar Projecten",
  },
  clientLabel: { en: "Client", nl: "Klant" },
  architectureLabel: { en: "Architecture", nl: "Architectuur" },
  liveSiteLabel: { en: "Live Site", nl: "Live Site" },
  visitSite: { en: "Visit Site", nl: "Bezoek site" },
  locationLabel: { en: "Location", nl: "Locatie" },
  industryLabel: { en: "Industry", nl: "Industrie" },
  agencyLabel: { en: "Agency", nl: "Bureau" },
  agencyName: "Vonzie Studio",
  sectionOverview: { en: "1. Overview", nl: "1. Overzicht" },
  sectionChallenge: { en: "2. The Challenge", nl: "2. De Uitdaging" },
  sectionSolution: { en: "3. The Solution", nl: "3. De Oplossing" },
  keyFeatures: {
    en: "Key Features & Execution:",
    nl: "Belangrijkste functies & uitvoering:",
  },
  defaultResultsTitle: { en: "4. Results", nl: "4. Resultaten" },
  kpiAnalyticsLabel: {
    en: "Tier_02 Performance Analytics",
    nl: "Tier_02 Performance Analytics",
  },
  kpiResultsHeading: {
    en: "4. Expected Results & Optimization",
    nl: "4. Verwachte Resultaten & Optimalisatie",
  },
  defaultCtaTagline: {
    en: "Looking for a custom digital solution?",
    nl: "Op zoek naar een digitale oplossing op maat?",
  },
  defaultCtaHeading: {
    en: "Discover more at vonzie.studio",
    nl: "Ontdek meer op vonzie.studio",
  },
  defaultPrimaryLabel: {
    en: "Start a Project",
    nl: "Start een Project",
  },
  defaultSecondaryLabel: {
    en: "Use Project Builder",
    nl: "Gebruik Project Builder",
  },
};

// ---------------------------------------------------------------------------
// ProjectDogHouse.jsx
// ---------------------------------------------------------------------------

export const projectDogHouse = {
  meta: {
    title: "The Dog House Bali",
    seoTitle: {
      en: "Case Study: The Dog House Bali | Vonzie Studio Projects",
      nl: "Case Study: The Dog House Bali | Vonzie Studio Projecten",
    },
    seoDescription: {
      en: "Discover how Vonzie Studio designed and developed a high-conversion digital platform for The Dog House Bali, a conscious cafe in Canggu.",
      nl: "Ontdek hoe Vonzie Studio een high-conversion digitaal platform ontwierp en bouwde voor The Dog House Bali, een conscious cafe in Canggu.",
    },
    seoKeywords: {
      en: "The Dog House Bali, Canggu cafe website, conscious eating Bali, restaurant web design",
      nl: "The Dog House Bali, Canggu cafe website, bewust eten Bali, restaurant webdesign",
    },
    client: "The Dog House Bali",
    tier: "Tier_01",
    siteUrl: "https://thedoghousebali.com",
    seoUrl: "https://vonzie.studio/projects/the-dog-house-bali",
    seoImage: "https://vonzie.studio/assets/projects/doghousebali.png",
    location: "Canggu, Bali",
    industry: {
      en: "Food & Bev / Social Impact",
      nl: "Food & Bev / Social Impact",
    },
  },
  heroImage: {
    src: "/assets/projects/doghousebali.webp",
    alt: {
      en: "Hero section web design for The Dog House Cafe, featuring cinematic typography and conscious messaging",
      nl: "Hero-sectie webdesign voor The Dog House Cafe, met cinematische typografie en bewuste boodschap",
    },
  },
  overview: [
    {
      en: 'The Dog House Bali is a "Conscious Cafe" located in the heart of Canggu. Built on the philosophy of "Conscious Cooking for Mindful Eaters," the establishment prioritizes high-quality, ethically sourced ingredients, specifically excluding seed oils and using only free-range produce.',
      nl: 'The Dog House Bali is een "Conscious Cafe" in het hart van Canggu. Gebouwd op de filosofie van "Conscious Cooking for Mindful Eaters" geeft de zaak prioriteit aan hoogwaardige, ethisch verantwoorde ingredi\u00ebnten, specifiek zonder zaadoli\u00ebn en met uitsluitend scharrelproducten.',
    },
    {
      en: "Beyond the plate, the cafe serves as a community hub with a mission: a portion of their revenue is dedicated to rescuing and supporting Bali's local dog population.",
      nl: "Naast het bord fungeert het cafe als een community hub met een missie: een deel van de omzet wordt besteed aan het redden en ondersteunen van de lokale hondenpopulatie op Bali.",
    },
    {
      en: "Vonzie Studio was tasked with creating a digital home for the brand that reflects its dual identity as a premium health-conscious eatery and a philanthropic organization.",
      nl: "Vonzie Studio kreeg de opdracht om een digitaal thuis te cre\u00ebren voor het merk dat de dubbele identiteit weerspiegelt als premium gezondheidsbewuste eetgelegenheid en filantropische organisatie.",
    },
  ],
  challengeIntro: {
    en: "The client needed a digital presence that could achieve three distinct goals:",
    nl: "De klant had een digitale aanwezigheid nodig die drie afzonderlijke doelen kon bereiken:",
  },
  challenges: [
    {
      label: { en: "Brand Positioning", nl: "Merkpositionering" },
      text: {
        en: 'Differentiate the cafe in the competitive Canggu market by highlighting its "no seed oil" and "free-range" USP.',
        nl: 'Het cafe onderscheiden in de competitieve Canggu-markt door de "geen zaadolie" en "scharrel" USP te benadrukken.',
      },
    },
    {
      label: { en: "Operational Efficiency", nl: "Operationele effici\u00ebntie" },
      text: {
        en: "Provide an easy way for guests to view the menu and book tables in real-time.",
        nl: "Een eenvoudige manier bieden voor gasten om het menu te bekijken en tafels in realtime te reserveren.",
      },
    },
    {
      label: { en: "Mission Transparency", nl: "Missietransparantie" },
      text: {
        en: "Clearly communicate their commitment to dog rescue to build trust and community loyalty.",
        nl: "Helder communiceren over hun toewijding aan hondenredding om vertrouwen en gemeenschapsloyaliteit op te bouwen.",
      },
    },
  ],
  midImage: {
    src: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop",
    alt: {
      en: "Minimalist coastal web design aesthetics used for The Dog House Cafe digital platform in Bali",
      nl: "Minimalistische kust-webdesign-esthetiek gebruikt voor het digitale platform van The Dog House Cafe op Bali",
    },
  },
  solutionIntro: {
    en: "Vonzie Studio developed a custom-built website (thedoghousebali.com) designed for high conversion and seamless user experience.",
    nl: "Vonzie Studio ontwikkelde een op maat gebouwde website (thedoghousebali.com) ontworpen voor hoge conversie en een naadloze gebruikerservaring.",
  },
  features: [
    {
      title: { en: "Identity-Forward Design", nl: "Identiteitsgedreven design" },
      desc: {
        en: "A clean, modern aesthetic that mirrors the cafe's \"mindful\" approach. The UI uses warm, approachable tones to bridge the gap between high-end culinary standards and the warmth of a community pet rescue.",
        nl: "Een strakke, moderne esthetiek die de \"mindful\" aanpak van het cafe weerspiegelt. De UI gebruikt warme, toegankelijke tonen om de kloof te overbruggen tussen hoogwaardige culinaire standaarden en de warmte van een community dierenredding.",
      },
    },
    {
      title: {
        en: "Integrated Reservation System",
        nl: "Ge\u00efntegreerd Reserveringssysteem",
      },
      desc: {
        en: 'Implementation of a direct "Reserve a Table" functionality to capture bookings without third-party friction.',
        nl: 'Implementatie van een directe "Reserveer een Tafel" functionaliteit om boekingen vast te leggen zonder third-party frictie.',
      },
    },
    {
      title: { en: "Dynamic Menu Display", nl: "Dynamische menuweergave" },
      desc: {
        en: "A mobile-optimized digital menu that allows tourists and locals to browse offerings (brunch, coffee, etc.) quickly while on the move.",
        nl: "Een voor mobiel geoptimaliseerd digitaal menu waarmee toeristen en locals snel het aanbod (brunch, koffie, etc.) kunnen bekijken onderweg.",
      },
    },
    {
      title: {
        en: "Social Impact Storytelling",
        nl: "Social impact storytelling",
      },
      desc: {
        en: "Dedicated sections for \"Happenings\" and \"About\" that highlight their investment in Bali's street dogs, turning casual diners into mission-driven supporters.",
        nl: "Speciale secties voor \"Happenings\" en \"Over ons\" die hun investering in de straathonden van Bali benadrukken en casual bezoekers omvormen tot missiegedreven supporters.",
      },
    },
    {
      title: { en: "SEO & Speed Optimization", nl: "SEO & Snelheidsoptimalisatie" },
      desc: {
        en: "As a custom build by Vonzie Studio, the site is optimized for fast loading on Bali's mobile networks and localized SEO to capture \"Cafe in Canggu\" search traffic.",
        nl: "Als custom build door Vonzie Studio is de site geoptimaliseerd voor snel laden op Bali's mobiele netwerken en gelokaliseerde SEO om \"Cafe in Canggu\" zoekverkeer te vangen.",
      },
    },
  ],
  secondaryImage: {
    src: "/assets/projects/doghousebali-noseedoils.webp",
    alt: {
      en: "High conversion landing page design highlighting the 100% Healthy 0% Seed Oils mission statement",
      nl: "High-conversion landingspagina-ontwerp met de 100% Healthy 0% Seed Oils missieverklaring",
    },
  },
  resultsIntro: {
    en: "The partnership resulted in a professional, scalable platform that has helped The Dog House Bali:",
    nl: "De samenwerking resulteerde in een professioneel, schaalbaar platform dat The Dog House Bali heeft geholpen:",
  },
  results: [
    {
      title: { en: "Establish Authority", nl: "Autoriteit vestigen" },
      desc: {
        en: 'Solidified their reputation as the go-to spot for "clean eaters" in Bali.',
        nl: 'Hun reputatie verstevigd als de go-to plek voor "clean eaters" op Bali.',
      },
    },
    {
      title: { en: "Drive Foot Traffic", nl: "Meer bezoekers trekken" },
      desc: {
        en: "Increased table bookings through a frictionless digital reservation flow.",
        nl: "Meer tafelreserveringen door een wrijvingsloze digitale reserveringsflow.",
      },
    },
    {
      title: { en: "Community Growth", nl: "Communitygroei" },
      desc: {
        en: 'Successfully linked the dining experience to their social cause, fostering a loyal following of "mindful" consumers and dog lovers.',
        nl: 'De dining experience succesvol verbonden aan hun sociale doel, met een loyale achterban van "mindful" consumenten en hondenliefhebbers.',
      },
    },
  ],
  quote: {
    text: {
      en: "Vonzie Studio took the 'Conscious Cooking' ethos and translated it into a 'Conscious Digital Experience.' By focusing on the unique health benefits and the social mission, the website doesn't just sell food; it sells a movement.",
      nl: "Vonzie Studio nam het 'Conscious Cooking' ethos en vertaalde het naar een 'Conscious Digital Experience.' Door te focussen op de unieke gezondheidsvoordelen en de sociale missie verkoopt de website niet alleen eten; het verkoopt een beweging.",
    },
    variant: "dark",
  },
  cta: {
    tagline: {
      en: "Ready to upgrade?",
      nl: "Klaar voor een upgrade?",
    },
    heading: {
      en: "Build your own digital presence.",
      nl: "Bouw je eigen digitale aanwezigheid.",
    },
  },
};

// ---------------------------------------------------------------------------
// ProjectPlaza.jsx
// ---------------------------------------------------------------------------

export const projectPlaza = {
  meta: {
    title: "Plaza de Vogel",
    seoTitle: {
      en: "Case Study: Plaza de Vogel | Vonzie Studio Projects",
      nl: "Case Study: Plaza de Vogel | Vonzie Studio Projecten",
    },
    seoDescription: {
      en: "Explore how Vonzie Studio built the custom digital platform for Plaza de Vogel, separating a family restaurant and fast-paced cafeteria into one hybrid experience.",
      nl: "Ontdek hoe Vonzie Studio het op maat gemaakte digitale platform bouwde voor Plaza de Vogel, dat een familierestaurant en snelle cafetaria combineert in \u00e9\u00e9n hybride ervaring.",
    },
    seoKeywords: {
      en: "Plaza de Vogel Hengstdijk, family restaurant website, cafeteria online ordering, Netherlands hospitality design",
      nl: "Plaza de Vogel Hengstdijk, familierestaurant website, cafetaria online bestellen, Nederlands horecadesign",
    },
    client: "Plaza de Vogel",
    tier: "Tier_02",
    tierBadge: {
      label: "Tier_02",
      subtitle: { en: "Performance Architecture", nl: "Performance architectuur" },
    },
    siteUrl: "https://plazadevogel.com",
    seoUrl: "https://vonzie.studio/projects/plaza-de-vogel",
    seoImage: "https://vonzie.studio/assets/plaza%20de%20vogel.avif",
    location: "Hengstdijk, NL",
    industry: {
      en: "Family Restaurant & Cafeteria",
      nl: "Familierestaurant & Cafetaria",
    },
  },
  heroImage: {
    src: "/assets/plaza de vogel.avif",
    alt: {
      en: "High traffic family restaurant and cafeteria web architecture built for Plaza de Vogel Hengstdijk",
      nl: "High-traffic familierestaurant en cafetaria webarchitectuur gebouwd voor Plaza de Vogel Hengstdijk",
    },
  },
  overview: [
    {
      en: "Plaza de Vogel is a beloved family destination located in Hengstdijk, near Hulst. Known for its warm, no-nonsense Zeeuws-Vlaanderen hospitality, the venue serves a dual purpose: it is both an expansive family restaurant offering fresh, accessible dining, and the fastest, most popular cafeteria (snackbar) in the region.",
      nl: "Plaza de Vogel is een geliefd familiepunt in Hengstdijk, nabij Hulst. Bekend om de warme, nuchtere Zeeuws-Vlaamse gastvrijheid dient de locatie een dubbel doel: het is zowel een uitgebreid familierestaurant met vers en toegankelijk eten als de snelste en populairste cafetaria (snackbar) in de regio.",
    },
    {
      en: "Beyond food, it's a haven for families, offering an indoor swimming pool, playgrounds, a spray park, and a petting zoo.",
      nl: "Naast eten is het een toevluchtsoord voor gezinnen, met een binnenzwembad, speeltuinen, een spraypark en een kinderboerderij.",
    },
    {
      en: "As they approached their busy season, Vonzie Studio was commissioned to entirely rebuild their digital presence. The goal was to create a modern, high-performing website that perfectly balances the diverse offerings of the venue while significantly streamlining backend operations for the management team.",
      nl: "Bij het naderen van hun drukke seizoen kreeg Vonzie Studio de opdracht om hun digitale aanwezigheid volledig te herbouwen. Het doel was een moderne, high-performance website te cre\u00ebren die de diverse aanbiedingen van de locatie perfect balanceert en tegelijkertijd de backendoperaties voor het managementteam aanzienlijk stroomlijnt.",
    },
  ],
  challengeIntro: {
    en: "Plaza de Vogel operates on high volume and caters to very different customer needs simultaneously. They required a digital identity that could solve the following operational hurdles:",
    nl: "Plaza de Vogel opereert op hoog volume en bedient tegelijkertijd zeer verschillende klantbehoeften. Ze hadden een digitale identiteit nodig die de volgende operationele uitdagingen kon oplossen:",
  },
  challenges: [
    {
      label: {
        en: "Dual-Identity Management",
        nl: "Dubbele identiteitsbeheer",
      },
      text: {
        en: 'Clearly separating the "Family Restaurant" (which requires table reservations and a relaxed dining atmosphere) from the "Cafeteria" (focused on speed, takeout, and online ordering) without confusing the user.',
        nl: 'Duidelijk scheiden van het "Familierestaurant" (dat tafelreserveringen en een ontspannen sfeer vereist) van de "Cafetaria" (gericht op snelheid, afhaal en online bestellen) zonder de gebruiker te verwarren.',
      },
    },
    {
      label: { en: "Menu Agility", nl: "Menuflexibiliteit" },
      text: {
        en: "The management team needed to be able to update seasonal dishes, pricing, and cafeteria specials on the fly without writing code or waiting on a developer.",
        nl: "Het managementteam moest seizoensgerechten, prijzen en cafetaria-aanbiedingen direct kunnen bijwerken zonder code te schrijven of op een ontwikkelaar te wachten.",
      },
    },
    {
      label: { en: "Complex Group Bookings", nl: "Complexe groepsboekingen" },
      text: {
        en: "The venue hosts numerous kids' parties (kinderfeestjes), weddings, and large group events. The previous process of handling these inquiries manually was time-consuming and prone to friction.",
        nl: "De locatie organiseert talloze kinderfeestjes, bruiloften en grote groepsevenementen. Het eerdere proces van handmatige afhandeling van deze aanvragen was tijdrovend en frictiegevoelig.",
      },
    },
  ],
  midImage: {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2574&auto=format&fit=crop",
    alt: {
      en: "Dynamic event booking form and family restaurant reservation system interface",
      nl: "Dynamisch evenementboekingsformulier en reserveringssysteem-interface voor familierestaurant",
    },
  },
  solutionIntro: {
    en: "Vonzie Studio developed a fully custom-built platform using Webflow, designed to handle high traffic and deliver a flawless user experience for both guests and the internal team.",
    nl: "Vonzie Studio ontwikkelde een volledig op maat gebouwd platform met Webflow, ontworpen om hoog verkeer aan te kunnen en een vlekkeloze gebruikerservaring te leveren voor zowel gasten als het interne team.",
  },
  features: [
    {
      title: { en: "Distinct User Journeys", nl: "Onderscheidende gebruikerspaden" },
      desc: {
        en: "Structured site architecture to instantly segment visitors. The UI visually and functionally separates the Restaurant and the Cafeteria. Restaurant visitors go to 'Reserve a Table', while Cafeteria visitors go to online ordering.",
        nl: "Gestructureerde site-architectuur om bezoekers direct te segmenteren. De UI scheidt visueel en functioneel het Restaurant en de Cafetaria. Restaurantbezoekers gaan naar 'Reserveer een Tafel', terwijl Cafetariabezoekers naar online bestellen gaan.",
      },
    },
    {
      title: {
        en: "Fully Dynamic Menu Management",
        nl: "Volledig dynamisch menubeheer",
      },
      desc: {
        en: "A custom Content Management System (CMS) allows the team to easily edit, hide, or update menu items in real-time. This keeps both the digital menu and downloadable PDFs perfectly synced.",
        nl: "Een op maat gemaakt Content Management Systeem (CMS) stelt het team in staat om menu-items eenvoudig te bewerken, verbergen of bijwerken in realtime. Dit houdt zowel het digitale menu als downloadbare PDF's perfect gesynchroniseerd.",
      },
    },
    {
      title: { en: "Dynamic Event Forms", nl: "Dynamische evenementformulieren" },
      desc: {
        en: "To streamline group bookings, we implemented intelligent dynamic forms. Building a kids' party package or requesting a family buffet quote adapts to user inputs before it even reaches the inbox.",
        nl: "Om groepsboekingen te stroomlijnen implementeerden we intelligente dynamische formulieren. Het samenstellen van een kinderfeestpakket of het aanvragen van een familiebuffetofferte past zich aan op basis van gebruikersinvoer voordat het de inbox bereikt.",
      },
    },
    {
      title: {
        en: "Atmospheric & Family-Centric UI",
        nl: "Sfeervol & Familiegericht UI",
      },
      desc: {
        en: "The design uses warm, inviting visuals highlighting the venue's greatest assets: fresh food, friendly service, and endless fun for children.",
        nl: "Het ontwerp gebruikt warme, uitnodigende visuals die de grootste troeven van de locatie benadrukken: vers eten, vriendelijke service en eindeloos plezier voor kinderen.",
      },
    },
  ],
  kpis: {
    intro: {
      en: "Because this project is freshly launched, our partnership transitions into an active growth phase. In our upcoming quarterly optimization round, we are actively tracking and forecasting growth across three primary APIs:",
      nl: "Omdat dit project net is gelanceerd, gaat ons partnerschap over in een actieve groeifase. In onze aankomende kwartaaloptimalisatieronde volgen en voorspellen we actief groei over drie primaire KPI's:",
    },
    cards: [
      {
        icon: "Activity",
        title: {
          en: "Bookings (Guests Generated)",
          nl: "Boekingen (Gegenereerde Gasten)",
        },
        value: "+25-30%",
        description: {
          en: "By minimizing booking friction and integrating direct table reservations alongside quick cafeteria ordering, we project a 25-30% increase in digital conversions.",
          nl: "Door boekingsfrictie te minimaliseren en directe tafelreserveringen te integreren naast snelle cafetariabestellingen, verwachten we een toename van 25-30% in digitale conversies.",
        },
      },
      {
        icon: "Users",
        title: {
          en: "Website Visitor Retention",
          nl: "Websitebezoekersretentie",
        },
        value: "+40% Session",
        description: {
          en: "With the improved mobile-first design, faster loading speeds, and clear navigation, we anticipate a significant drop in bounce rates as visitors explore the menus and events.",
          nl: "Met het verbeterde mobile-first design, snellere laadtijden en duidelijke navigatie verwachten we een aanzienlijke daling van het bouncepercentage terwijl bezoekers menu's en evenementen verkennen.",
        },
      },
      {
        icon: "Search",
        title: {
          en: "Local SEO Dominance",
          nl: "Lokale SEO-dominantie",
        },
        value: { en: "Target: #1", nl: "Doel: #1" },
        description: {
          en: 'Built with best-in-class technical SEO, the site is primed to capture regional search traffic for "Familierestaurant Hulst" and "Kinderfeestje Zeeuws-Vlaanderen".',
          nl: 'Gebouwd met best-in-class technische SEO is de site klaar om regionaal zoekverkeer te vangen voor "Familierestaurant Hulst" en "Kinderfeestje Zeeuws-Vlaanderen".',
        },
      },
    ],
  },
  quote: {
    text: {
      en: "Plaza de Vogel is all about bringing people together effortlessly. With this fully custom build, Vonzie Studio ensured that the digital experience matches the physical one: fast, friendly, and built for everyone. By automating the heavy lifting... the team can focus on what they do best.",
      nl: "Plaza de Vogel draait om het moeiteloos samenbrengen van mensen. Met deze volledig op maat gemaakte build zorgde Vonzie Studio ervoor dat de digitale ervaring overeenkomt met de fysieke: snel, vriendelijk en gebouwd voor iedereen. Door het zware werk te automatiseren... kan het team focussen op waar ze het beste in zijn.",
    },
    variant: "light",
  },
  cta: {
    tagline: {
      en: "Looking for a custom digital solution?",
      nl: "Op zoek naar een digitale oplossing op maat?",
    },
    heading: {
      en: "Discover more at vonzie.studio",
      nl: "Ontdek meer op vonzie.studio",
    },
  },
};

// ---------------------------------------------------------------------------
// ProjectRemesa.jsx
// ---------------------------------------------------------------------------

export const projectRemesa = {
  meta: {
    title: "Remesa",
    seoTitle: {
      en: "Case Study: Remesa | Vonzie Studio Projects",
      nl: "Case Study: Remesa | Vonzie Studio Projecten",
    },
    seoDescription: {
      en: "How Vonzie Studio designed and built Remesa, a full-stack reservation platform for independent restaurants. No per-cover fees, full data ownership, and a booking widget that deploys in 5 minutes.",
      nl: "Hoe Vonzie Studio Remesa ontwierp en bouwde, een full-stack reserveringsplatform voor onafhankelijke restaurants. Geen kosten per couvert, volledig data-eigenaarschap en een boekingswidget die in 5 minuten deployt.",
    },
    seoKeywords: {
      en: "Remesa, restaurant reservation software, booking platform, Vonzie Studio, SaaS case study, hospitality technology",
      nl: "Remesa, restaurant reserveringssoftware, boekingsplatform, Vonzie Studio, SaaS case study, horeca technologie",
    },
    schemaName: "Remesa Case Study",
    schemaGenre: { en: "SaaS Product Case Study", nl: "SaaS Product Case Study" },
    client: "Vonzie Studio",
    tier: "In-House",
    tierBadge: {
      label: "In-House",
      subtitle: { en: "Full-Stack SaaS Product", nl: "Full-Stack SaaS Product" },
    },
    siteUrl: "https://remesa.vonzie.app",
    seoUrl: "https://vonzie.studio/projects/remesa",
    seoImage: "https://vonzie.studio/assets/projects/remesa-hero.jpg",
    location: { en: "Netherlands", nl: "Nederland" },
    industry: {
      en: "Restaurant Technology",
      nl: "Restauranttechnologie",
    },
  },
  heroImage: {
    src: "/assets/projects/remesa-hero.webp",
    alt: {
      en: "Remesa reservation platform landing page showing the dashboard with daily covers, lunch, dinner, and pending reservation metrics",
      nl: "Remesa reserveringsplatform landingspagina met het dashboard met dagelijkse couverts, lunch, diner en openstaande reserveringsmetrics",
    },
  },
  overview: [
    {
      en: "Remesa is a reservation management platform we designed and built from the ground up for independent restaurants in Europe. The name means \"batch\" or \"shipment\" in Spanish and Dutch, reflecting the platform's core purpose: managing the flow of guests through a restaurant's dining room.",
      nl: "Remesa is een reserveringsplatform dat we vanaf de grond hebben ontworpen en gebouwd voor onafhankelijke restaurants in Europa. De naam betekent \"partij\" of \"zending\" in het Spaans en Nederlands, wat het kerndoel van het platform weerspiegelt: het beheren van de gaststroom door de eetzaal van een restaurant.",
    },
    {
      en: "Most reservation platforms either overcharge with per-cover fees, lock restaurants into opaque contracts, or funnel guest data into corporate ecosystems owned by hotel conglomerates, financial services companies, and food delivery corporations. We built Remesa to fill the gap: transparent flat pricing starting at EUR 19 per month, full data ownership, and a booking widget that deploys with a single script tag.",
      nl: "De meeste reserveringsplatforms brengen te veel in rekening met kosten per couvert, sluiten restaurants op in ondoorzichtige contracten, of sluizen gastgegevens door naar bedrijfsecosystemen van hotelconglomeraten, financi\u00eble dienstverleners en bezorgbedrijven. We bouwden Remesa om dit gat te vullen: transparante vaste prijzen vanaf EUR 19 per maand, volledig data-eigenaarschap en een boekingswidget die deployt met \u00e9\u00e9n script tag.",
    },
    {
      en: "This is not a client project. Remesa is Vonzie Studio's own product, built with the same architectural precision we bring to client work, but with the freedom to make every design decision ourselves. From the availability engine to the AI briefings, every feature exists because we believe it solves a real problem for the restaurants we serve.",
      nl: "Dit is geen klantproject. Remesa is het eigen product van Vonzie Studio, gebouwd met dezelfde architecturale precisie die we in klantwerk brengen, maar met de vrijheid om elke designbeslissing zelf te nemen. Van de beschikbaarheidsengine tot de AI-briefings: elke functie bestaat omdat we geloven dat het een echt probleem oplost voor de restaurants die we bedienen.",
    },
  ],
  challengeIntro: {
    en: "Before writing a single line of code, we spent two months researching the total cost of ownership across 12 reservation platforms. The findings shaped every product decision we made.",
    nl: "Voordat we \u00e9\u00e9n regel code schreven, besteedden we twee maanden aan het onderzoeken van de totale eigendomskosten bij 12 reserveringsplatforms. De bevindingen vormden elke productbeslissing die we namen.",
  },
  challenges: [
    {
      label: { en: "Per-Cover Pricing", nl: "Prijzen per Couvert" },
      text: {
        en: "The dominant platforms charge EUR 1 to EUR 2 per seated guest. A busy 60-seat restaurant can pay EUR 20,000 to EUR 50,000 per year in per-cover fees alone. Success is taxed, not rewarded.",
        nl: "De dominante platforms rekenen EUR 1 tot EUR 2 per gezeten gast. Een druk 60-zits restaurant kan EUR 20.000 tot EUR 50.000 per jaar betalen aan couvertkosten alleen. Succes wordt belast, niet beloond.",
      },
    },
    {
      label: { en: "Data Exploitation", nl: "Data-exploitatie" },
      text: {
        en: "Every major reservation platform is now owned by a corporation with interests beyond restaurants. Guest data feeds hotel packages, card member marketing, and delivery order ecosystems. The restaurant's most valuable asset, their guest relationships, belongs to someone else.",
        nl: "Elk groot reserveringsplatform is nu eigendom van een bedrijf met belangen buiten de horeca. Gastgegevens voeden hotelpakketten, kaartenledenmarketing en bezorgorder-ecosystemen. Het meest waardevolle bezit van het restaurant, hun gastrelaties, behoort tot iemand anders.",
      },
    },
    {
      label: { en: "Pricing Opacity", nl: "Prijsondoorzichtigheid" },
      text: {
        en: "One platform quotes per-cover fees, another bundles email notifications as an add-on, a third requires a phone call just to learn the price. Transparent pricing is the exception, not the rule.",
        nl: "Het ene platform hanteert couvertprijzen, het andere bundelt e-mailnotificaties als een add-on, een derde vereist een telefoontje alleen al om de prijs te vernemen. Transparante prijzen zijn de uitzondering, niet de regel.",
      },
    },
    {
      label: { en: "Complexity Gap", nl: "Complexiteitskloof" },
      text: {
        en: "Budget tools lack POS integration and CRM. Enterprise platforms cost EUR 499 to EUR 899 per month. The EUR 49 to EUR 99 sweet spot for small-to-medium independents is remarkably underserved.",
        nl: "Budgettools missen POS-integratie en CRM. Enterprise-platforms kosten EUR 499 tot EUR 899 per maand. De EUR 49 tot EUR 99 sweet spot voor kleine tot middelgrote onafhankelijke restaurants is opmerkelijk onderbedeeld.",
      },
    },
  ],
  solutionIntro: {
    en: "We designed Remesa around three non-negotiable principles: flat monthly pricing with no per-cover fees, full data ownership for the restaurant, and a setup flow that gets any restaurant live in under 10 minutes. Then we built the platform to deliver on all three.",
    nl: "We ontwierpen Remesa rond drie niet-onderhandelbare principes: vast maandelijks tarief zonder kosten per couvert, volledig data-eigenaarschap voor het restaurant, en een setupflow die elk restaurant binnen 10 minuten live krijgt. Vervolgens bouwden we het platform om alle drie waar te maken.",
  },
  features: [
    {
      title: {
        en: "Real-Time Availability Engine",
        nl: "Realtime beschikbaarheidsengine",
      },
      desc: {
        en: "Five parallel database queries, interval overlap math across tables, sections, and service periods. Every time slot a guest sees is accurate. No caching on availability data. Response time under 50 milliseconds.",
        nl: "Vijf parallelle database-queries, intervaloverlap-berekeningen over tafels, secties en serviceperiodes. Elk tijdslot dat een gast ziet is accuraat. Geen caching op beschikbaarheidsdata. Responstijd onder 50 milliseconden.",
      },
    },
    {
      title: { en: "6-Step Booking Widget", nl: "6-Staps Boekingswidget" },
      desc: {
        en: "An accordion-based booking flow that embeds on any website with a single script tag. Under 50KB, five languages with automatic detection, built-in honeypot spam protection, and a waitlist fallback when fully booked.",
        nl: "Een accordeon-gebaseerde boekingsflow die op elke website wordt ge\u00efntegreerd met \u00e9\u00e9n script tag. Onder 50KB, vijf talen met automatische detectie, ingebouwde honeypot spambescherming en een wachtlijst-fallback wanneer volgeboekt.",
      },
    },
    {
      title: {
        en: "Canvas-Based Floor Plan Editor",
        nl: "Canvas-gebaseerde Plattegrondeditor",
      },
      desc: {
        en: "A full Konva canvas editor for placing tables and drawing walls, a live operations view for real-time seating during service, and a compact viewer for table assignment inside the reservation panel.",
        nl: "Een volledige Konva canvas-editor voor het plaatsen van tafels en tekenen van muren, een live-operationsweergave voor realtime zitplaatsen tijdens service, en een compacte viewer voor tafeltoewzijzing binnen het reserveringspaneel.",
      },
    },
    {
      title: { en: "Automated Guest CRM", nl: "Geautomatiseerde gast-CRM" },
      desc: {
        en: "Every booking automatically builds a guest profile with visit counts, preferences, allergies, and VIP status. Guests who visit three or more times are promoted to MVP. No manual data entry required.",
        nl: "Elke boeking bouwt automatisch een gastprofiel op met bezoektellingen, voorkeuren, allergie\u00ebn en VIP-status. Gasten die drie of meer keer komen worden gepromoveerd tot MVP. Geen handmatige gegevensinvoer nodig.",
      },
    },
    {
      title: {
        en: "Smart No-Show Prevention",
        nl: "Slimme no-show preventie",
      },
      desc: {
        en: "A three-layer system: automated email reminders at 24 hours and 2 hours, Stripe-powered smart deposits with manual capture, and a waitlist that automatically fills cancellations.",
        nl: "Een drielagig systeem: geautomatiseerde e-mailherinneringen op 24 uur en 2 uur, Stripe-aangedreven slimme aanbetalingen met handmatige capture, en een wachtlijst die annuleringen automatisch opvult.",
      },
    },
    {
      title: {
        en: "AI Daily Briefings & Churn Prediction",
        nl: "AI Dagelijkse Briefings & Churn Voorspelling",
      },
      desc: {
        en: "Every morning, Claude reads today's reservations and writes a briefing for the manager. Deterministic churn scoring flags at-risk guests. Signed outbound webhooks push events to external systems.",
        nl: "Elke ochtend leest Claude de reserveringen van vandaag en schrijft een briefing voor de manager. Deterministische churn-scoring markeert risicovolle gasten. Ondertekende outbound webhooks sturen events naar externe systemen.",
      },
    },
    {
      title: {
        en: "Stripe Billing with Tier Gating",
        nl: "Stripe-facturering met tier gating",
      },
      desc: {
        en: "Three tiers (Essential at EUR 19, Grow at EUR 39, Pro at EUR 79) with 14-day free trials, Stripe-managed billing, and runtime feature gating that unlocks capabilities per plan.",
        nl: "Drie tiers (Essential \u00e0 EUR 19, Grow \u00e0 EUR 39, Pro \u00e0 EUR 79) met 14 dagen gratis proefperiode, Stripe-beheerde facturering en runtime feature gating die mogelijkheden per plan ontgrendelt.",
      },
    },
    {
      title: { en: "White-Label Branding", nl: "White-Label Branding" },
      desc: {
        en: "Pro-tier restaurants get full white-label: every trace of Remesa removed from guest-facing touchpoints. Custom VIP tags, full CSV data export, and branded email templates.",
        nl: "Pro-tier restaurants krijgen volledig white-label: elke verwijzing naar Remesa verwijderd uit gastgerichte touchpoints. Aangepaste VIP-tags, volledige CSV data-export en branded e-mailtemplates.",
      },
    },
  ],
  resultsTitle: {
    en: "4. What We Built",
    nl: "4. Wat We Hebben Gebouwd",
  },
  resultsIntro: {
    en: "The scope of Remesa goes beyond a typical client engagement. This is a full product with authentication, billing, real-time data, and AI, built to serve hundreds of restaurants simultaneously.",
    nl: "De reikwijdte van Remesa gaat verder dan een typische klantrelatie. Dit is een volledig product met authenticatie, facturering, realtime data en AI, gebouwd om honderden restaurants tegelijkertijd te bedienen.",
  },
  results: [
    {
      title: {
        en: "Full-Stack Next.js + Supabase Platform",
        nl: "Full-Stack Next.js + Supabase Platform",
      },
      desc: {
        en: "Server components, server actions, row-level security, real-time subscriptions, and edge-deployed APIs powering the entire stack.",
        nl: "Server components, server actions, row-level security, realtime subscriptions en edge-deployed API's die de gehele stack aandrijven.",
      },
    },
    {
      title: {
        en: "Real-Time Availability in Under 50ms",
        nl: "Realtime beschikbaarheid in onder 50ms",
      },
      desc: {
        en: "Parallel database queries, interval overlap math, same-day cutoffs, and server-side re-verification eliminating double-bookings entirely.",
        nl: "Parallelle database-queries, intervaloverlap-berekeningen, same-day cutoffs en server-side herverificatie die dubbelboekingen volledig elimineren.",
      },
    },
    {
      title: {
        en: "Embeddable Widget at 50KB",
        nl: "Integreerbare widget van 50KB",
      },
      desc: {
        en: "Single script tag deployment. Works on WordPress, Squarespace, Wix, or raw HTML. Five European languages with locale-aware formatting.",
        nl: "Deployment met \u00e9\u00e9n script tag. Werkt op WordPress, Squarespace, Wix of raw HTML. Vijf Europese talen met locale-bewuste opmaak.",
      },
    },
    {
      title: {
        en: "Canvas Floor Plan with Live Seating",
        nl: "Canvasplattegrond met live zitplaatsen",
      },
      desc: {
        en: "Drag-and-drop table placement, wall drawing, and a real-time operations view showing occupied, available, and reserved tables during service.",
        nl: "Drag-and-drop tafelplaatsing, muren tekenen en een realtime-operationsweergave met bezette, beschikbare en gereserveerde tafels tijdens service.",
      },
    },
    {
      title: {
        en: "Three-Tier Subscription System",
        nl: "Drielaags abonnementssysteem",
      },
      desc: {
        en: "Stripe webhooks, trial management, and runtime feature gating. No per-cover fees on any plan. Flat monthly pricing that scales by features, not by success.",
        nl: "Stripe webhooks, trialbeheer en runtime feature gating. Geen couvertkosten op elk plan. Vast maandelijks tarief dat schaalt op functies, niet op succes.",
      },
    },
    {
      title: {
        en: "AI-Powered Intelligence Layer",
        nl: "AI-aangedreven Intelligentielaag",
      },
      desc: {
        en: "Claude-generated daily briefings, deterministic guest churn scoring, and signed outbound webhooks for third-party integrations.",
        nl: "Door Claude gegenereerde dagelijkse briefings, deterministische gast-churn-scoring en ondertekende outbound webhooks voor third-party integraties.",
      },
    },
    {
      title: {
        en: "20 Build Journal Articles",
        nl: "20 Bouwjournaal Artikelen",
      },
      desc: {
        en: "Every engineering decision documented: from the onboarding wizard to the availability engine, from the status lifecycle to the email template system.",
        nl: "Elke engineering-beslissing gedocumenteerd: van de onboarding wizard tot de beschikbaarheidsengine, van de statuslevenscyclus tot het e-mailtemplatesysteem.",
      },
    },
  ],
  quote: {
    text: {
      en: "We built Remesa around a single principle: restaurant technology should be infrastructure, not a toll booth. Your growth should never cost you more. No per-cover fees, no data hoarding, no locked-in contracts. Just elegant flow and intelligent CRM for the independent.",
      nl: "We bouwden Remesa rond \u00e9\u00e9n principe: restauranttechnologie moet infrastructuur zijn, geen tolpoort. Je groei mag je nooit meer kosten. Geen couvertkosten, geen dataverzameling, geen vastgezette contracten. Gewoon elegante flow en intelligente CRM voor de onafhankelijke ondernemer.",
    },
    variant: "dark",
  },
  cta: {
    tagline: {
      en: "Explore the engineering behind Remesa",
      nl: "Ontdek de engineering achter Remesa",
    },
    heading: {
      en: "Read the full build journal",
      nl: "Lees het volledige bouwjournaal",
    },
    secondaryLabel: {
      en: "Read Build Journal",
      nl: "Lees bouwjournaal",
    },
    secondaryTo: "/insights",
    secondaryState: { filter: "build-journal" },
  },
};

// ---------------------------------------------------------------------------
// ProjectOlympiana.jsx
// ---------------------------------------------------------------------------

export const projectOlympiana = {
  meta: {
    title: "Olympiana Creamery",
    seoTitle: {
      en: "Case Study: Olympiana Creamery | Vonzie Studio Projects",
      nl: "Case Study: Olympiana Creamery | Vonzie Studio Projecten",
    },
    seoDescription: {
      en: "How Vonzie Studio crafted a cinematic storytelling website for Olympiana Creamery, the only farmstead Greek cheese brand in the United States.",
      nl: "Hoe Vonzie Studio een cinematische storytelling-website cre\u00eberde voor Olympiana Creamery, het enige boerderij Griekse kaasmerk in de Verenigde Staten.",
    },
    seoKeywords: {
      en: "Olympiana Creamery, Greek cheese website, farmstead dairy branding, artisan food web design, storytelling website",
      nl: "Olympiana Creamery, Grieks kaas website, boerderijzuivel branding, ambachtelijk food webdesign, storytelling website",
    },
    client: "Olympiana Creamery",
    tier: "Tier_02",
    siteUrl: "https://olympiana-creamery.vonzie-host.com",
    seoUrl: "https://vonzie.studio/projects/olympiana-creamery",
    seoImage: "https://vonzie.studio/assets/projects/olympiana.jpg",
    location: "Boston / Greece",
    industry: {
      en: "Food & Bev / Artisan Dairy",
      nl: "Food & Bev / Ambachtelijke Zuivel",
    },
  },
  heroImage: {
    src: "/assets/projects/olympiana.webp",
    alt: {
      en: "Grass-fed sheep grazing on Olympiana Creamery's farmstead in the Greek countryside",
      nl: "Grasgefokte schapen grazend op de boerderij van Olympiana Creamery op het Griekse platteland",
    },
  },
  overview: [
    {
      en: "Olympiana Creamery is the only farmstead Greek cheese brand in the United States. Founded in 2009 by Paul Hatziiliades, a Boston native with deep roots in Greek food culture, the company began by distributing family olive oil to James Beard award-winning restaurants across New England.",
      nl: "Olympiana Creamery is het enige boerderij Griekse kaasmerk in de Verenigde Staten. Opgericht in 2009 door Paul Hatziiliades, een geboren Bostonian met diepe wortels in de Griekse voedselcultuur, begon het bedrijf met het distribueren van olijfolie uit de familie aan James Beard award-winnende restaurants in heel New England.",
    },
    {
      en: "That passion evolved into something bigger. In 2011, Paul established a fully off-grid, solar-powered sheep farm in the mountainous Arcadia region of Greece. Today, Olympiana produces grass-fed sheep feta, sheep butter, and sheep ghee using time-honored Greek methods and only fresh milk from their own flock and neighboring family farms.",
      nl: "Die passie groeide uit tot iets groters. In 2011 vestigde Paul een volledig off-grid, op zonne-energie draaiende schapenboerderij in de bergachtige Arcadi\u00eb-regio van Griekenland. Vandaag produceert Olympiana grasgefokte schapenfeta, schapenboter en schapenghi met eeuwenoude Griekse methoden en uitsluitend verse melk van hun eigen kudde en naburige familieboerderijen.",
    },
    {
      en: "Vonzie Studio was brought on to build a digital home that could do justice to this story: a website that captures the heritage, the land, and the craft behind every product.",
      nl: "Vonzie Studio werd ingeschakeld om een digitaal thuis te bouwen dat recht doet aan dit verhaal: een website die het erfgoed, het land en het vakmanschap achter elk product vastlegt.",
    },
  ],
  challengeIntro: {
    en: "Olympiana needed a website that could bridge two continents, educate a market, and honor a tradition:",
    nl: "Olympiana had een website nodig die twee continenten kon overbruggen, een markt kon informeren en een traditie kon eren:",
  },
  challenges: [
    {
      label: { en: "Heritage Translation", nl: "Erfgoedvertaling" },
      text: {
        en: "Conveying the authenticity of a centuries-old Greek cheesemaking tradition through a modern digital experience, without reducing it to marketing cliches.",
        nl: "De authenticiteit van een eeuwenoude Griekse kaasmaaktraditie overbrengen via een moderne digitale ervaring, zonder het te reduceren tot marketingclich\u00e9s.",
      },
    },
    {
      label: { en: "Dual Identity", nl: "Dubbele identiteit" },
      text: {
        en: "The brand lives between two worlds. Born in Boston, made in Greece. The site needed to honor both origins and make the transatlantic story feel seamless, not fragmented.",
        nl: "Het merk leeft tussen twee werelden. Ontstaan in Boston, gemaakt in Griekenland. De site moest beide oorsprong eren en het transatlantische verhaal naadloos laten aanvoelen, niet gefragmenteerd.",
      },
    },
    {
      label: { en: "Product Education", nl: "Producteducatie" },
      text: {
        en: "Most American consumers default to cow or goat dairy. Olympiana needed to educate visitors on why sheep milk is different, why grass-fed matters, and what farmstead production actually means.",
        nl: "De meeste Amerikaanse consumenten kiezen standaard voor koe- of geitenzuivel. Olympiana moest bezoekers informeren over waarom schapenmelk anders is, waarom grasgevoed belangrijk is en wat boerderijproductie werkelijk betekent.",
      },
    },
  ],
  solutionIntro: {
    en: "Vonzie Studio designed a cinematic, narrative-driven website that lets the story sell the product. Every section is sequenced to deepen the visitor's connection to the brand before presenting anything for sale.",
    nl: "Vonzie Studio ontwierp een cinematische, verhaalsgedreven website die het verhaal het product laat verkopen. Elke sectie is zodanig opgebouwd dat de verbinding van de bezoeker met het merk wordt verdiept voordat er iets te koop wordt aangeboden.",
  },
  features: [
    {
      title: {
        en: "Cinematic Storytelling Design",
        nl: "Cinematisch storytellingdesign",
      },
      desc: {
        en: "Full-bleed hero imagery of the Greek farmstead paired with layered serif typography creates an editorial, magazine-quality feel. The visual language evokes the warmth of the Mediterranean landscape and the heritage of the brand.",
        nl: "Full-bleed hero-afbeeldingen van de Griekse boerderij gecombineerd met gelaagde serif-typografie cre\u00ebren een redactioneel, tijdschriftkwaliteit gevoel. De visuele taal roept de warmte van het Mediterrane landschap en het erfgoed van het merk op.",
      },
    },
    {
      title: {
        en: "Origin Narrative Architecture",
        nl: "Oorsprongsverhaalarchitectuur",
      },
      desc: {
        en: "The site is structured to walk visitors through the 'Born in Boston, Made in Greece' journey, building an emotional connection to the land, the animals, and the family before ever presenting a product.",
        nl: "De site is zo opgebouwd dat bezoekers worden meegenomen door de 'Born in Boston, Made in Greece' reis, waarbij een emotionele verbinding wordt opgebouwd met het land, de dieren en de familie voordat er ooit een product wordt gepresenteerd.",
      },
    },
    {
      title: {
        en: "Farm Transparency Section",
        nl: "Boerderijtransparantiesectie",
      },
      desc: {
        en: "A dedicated farmstead page showcases the solar-powered, fully off-grid operation with real sustainability credentials. Visitors can see the farm, the sheep, and the process that makes Olympiana different.",
        nl: "Een speciale boerderijpagina toont de op zonne-energie draaiende, volledig off-grid operatie met echte duurzaamheidscredentials. Bezoekers kunnen de boerderij, de schapen en het proces zien dat Olympiana anders maakt.",
      },
    },
    {
      title: { en: "Product-Forward Layout", nl: "Productgerichte layout" },
      desc: {
        en: "Clean product presentation emphasizing the unique value propositions: 100% sheep milk, grass-fed, no fillers, 85% butterfat. Each product tells its own story of provenance and craft.",
        nl: "Strakke productpresentatie die de unieke waardeproposities benadrukt: 100% schapenmelk, grasgevoed, geen vulmiddelen, 85% botervet. Elk product vertelt zijn eigen verhaal van herkomst en vakmanschap.",
      },
    },
    {
      title: {
        en: "Vonzie Hosting & Performance",
        nl: "Vonzie Hosting & Performance",
      },
      desc: {
        en: "Globally-optimized hosting ensures the image-heavy storytelling site loads quickly for US-based consumers, maintaining the cinematic experience without sacrificing speed.",
        nl: "Wereldwijd geoptimaliseerde hosting zorgt ervoor dat de beeldrijke storytelling-site snel laadt voor Amerikaanse consumenten, waarbij de cinematische ervaring behouden blijft zonder snelheid op te offeren.",
      },
    },
  ],
  resultsIntro: {
    en: "The new digital presence gave Olympiana Creamery a platform that matches the quality of their craft:",
    nl: "De nieuwe digitale aanwezigheid gaf Olympiana Creamery een platform dat past bij de kwaliteit van hun vakmanschap:",
  },
  results: [
    {
      title: {
        en: "Authentic Brand Presence",
        nl: "Authentieke merkaanwezigheid",
      },
      desc: {
        en: "A digital experience that matches the artisanal quality of the product itself, giving Olympiana a platform worthy of their heritage and craft.",
        nl: "Een digitale ervaring die past bij de ambachtelijke kwaliteit van het product zelf, waardoor Olympiana een platform krijgt dat hun erfgoed en vakmanschap waardig is.",
      },
    },
    {
      title: {
        en: "Story-Driven Conversion",
        nl: "Verhaalgedreven conversie",
      },
      desc: {
        en: "Visitors experience the farm, the heritage, and the values before ever seeing a product, building trust and desire through narrative rather than hard selling.",
        nl: "Bezoekers ervaren de boerderij, het erfgoed en de waarden voordat ze ooit een product zien, waarbij vertrouwen en verlangen worden opgebouwd door verhaal in plaats van harde verkoop.",
      },
    },
    {
      title: {
        en: "Sustainability Credibility",
        nl: "Duurzaamheidsgeloofwaardigheid",
      },
      desc: {
        en: "Transparent presentation of the off-grid solar farm operation gives real substance to their environmental claims, resonating with conscious consumers.",
        nl: "Transparante presentatie van de off-grid zonneboerderij-operatie geeft echte substantie aan hun milieuclaims en resoneert met bewuste consumenten.",
      },
    },
  ],
  quote: {
    text: {
      en: "Olympiana Creamery doesn't just sell cheese. They sell a connection to the land, the animals, and a centuries-old tradition. Vonzie Studio built a digital home that lets visitors feel the Greek sun, hear the sheep, and understand why this milk is different, before they ever taste it.",
      nl: "Olympiana Creamery verkoopt niet alleen kaas. Ze verkopen een verbinding met het land, de dieren en een eeuwenoude traditie. Vonzie Studio bouwde een digitaal thuis dat bezoekers de Griekse zon laat voelen, de schapen laat horen en laat begrijpen waarom deze melk anders is, voordat ze het ooit proeven.",
    },
    variant: "dark",
  },
  cta: {
    tagline: {
      en: "Have a story worth telling?",
      nl: "Heb je een verhaal dat verteld moet worden?",
    },
    heading: {
      en: "Let's build something authentic.",
      nl: "Laten we iets authentieks bouwen.",
    },
  },
};

// ---------------------------------------------------------------------------
// ProjectChinaStarGroup.jsx
// ---------------------------------------------------------------------------

export const projectChinaStar = {
  meta: {
    title: "China Star Group",
    seoTitle: {
      en: "Case Study: China Star Group | Vonzie Studio Projects",
      nl: "Case Study: China Star Group | Vonzie Studio Projecten",
    },
    seoDescription: {
      en: "How Vonzie Studio built a luxury brand platform for China Star Group, unifying 60+ restaurant locations and four dining concepts under the Yuan Dining identity.",
      nl: "Hoe Vonzie Studio een luxe merkplatform bouwde voor China Star Group, dat 60+ restaurantlocaties en vier horecaconcepten verenigt onder de Yuan Dining-identiteit.",
    },
    seoKeywords: {
      en: "China Star Group, Yuan Dining, restaurant group website, multi-brand hospitality, luxury restaurant design",
      nl: "China Star Group, Yuan Dining, restaurantgroep website, multi-brand horeca, luxe restaurantdesign",
    },
    client: "China Star Group",
    tier: "Tier_02",
    tierBadge: {
      label: "Tier_02",
      subtitle: { en: "Performance Architecture", nl: "Performance architectuur" },
    },
    siteUrl: "https://cgi-group.vonzie-host.com",
    seoUrl: "https://vonzie.studio/projects/china-star-group",
    seoImage: "https://vonzie.studio/assets/projects/chinese.jpg",
    location: { en: "United States", nl: "Verenigde Staten" },
    industry: {
      en: "Food & Hospitality / Multi-Brand",
      nl: "Food & Horeca / Multi-Brand",
    },
  },
  heroImage: {
    src: "/assets/projects/chinese.webp",
    alt: {
      en: "China Star Group luxury brand platform showcasing Yuan Dining's elevated restaurant portfolio",
      nl: "China Star Group luxe merkplatform dat het verheven restaurantportfolio van Yuan Dining toont",
    },
  },
  overview: [
    {
      en: "China Star Group has quietly built one of the largest Chinese restaurant networks in America. With 60+ locations across US malls, four distinct dining concepts, and a team of 1,500+, the group has spent 25 years growing through operational excellence and consistent quality.",
      nl: "China Star Group heeft stilletjes een van de grootste Chinese restaurantnetwerken in Amerika opgebouwd. Met 60+ locaties in Amerikaanse winkelcentra, vier onderscheidende horecaconcepten en een team van 1.500+, heeft de groep 25 jaar besteed aan groei door operationele excellentie en consistente kwaliteit.",
    },
    {
      en: "But scale alone doesn't build a brand. Despite the impressive footprint, the group lacked a digital presence that could communicate the sophistication and ambition behind the operation. The gap between what China Star Group had built and how the world perceived it was widening.",
      nl: "Maar schaal alleen bouwt geen merk. Ondanks de indrukwekkende voetafdruk miste de groep een digitale aanwezigheid die de verfijning en ambitie achter de operatie kon communiceren. De kloof tussen wat China Star Group had gebouwd en hoe de wereld het waarnam werd groter.",
    },
    {
      en: "Vonzie Studio was brought on to architect a luxury brand platform under the Yuan Dining identity, a site that repositions the group from mall food court to curated dining portfolio, giving stakeholders, franchise prospects, and consumers a digital experience worthy of the enterprise behind it.",
      nl: "Vonzie Studio werd ingeschakeld om een luxe merkplatform te ontwerpen onder de Yuan Dining-identiteit, een site die de groep herpositioneert van foodcourt naar gecureerd dining portfolio, en stakeholders, franchise-prospects en consumenten een digitale ervaring biedt die de onderneming erachter waardig is.",
    },
  ],
  challengeIntro: {
    en: "Building a digital identity for a 60+ location restaurant group requires solving problems most single-venue brands never face:",
    nl: "Het bouwen van een digitale identiteit voor een restaurantgroep met 60+ locaties vereist het oplossen van problemen die de meeste merken met \u00e9\u00e9n locatie nooit tegenkomen:",
  },
  challenges: [
    {
      label: { en: "Brand Elevation", nl: "Merkverhoging" },
      text: {
        en: "Transitioning 25 years of mall-based operations into a luxury dining group identity. The digital experience needed to communicate premium without disconnecting from the accessible, family-friendly reality of the restaurants.",
        nl: "25 jaar mall-gebaseerde operaties transformeren naar een luxe dining group identiteit. De digitale ervaring moest premium uitstralen zonder los te komen van de toegankelijke, familievriendelijke realiteit van de restaurants.",
      },
    },
    {
      label: {
        en: "Multi-Brand Architecture",
        nl: "Multi-Brand Architectuur",
      },
      text: {
        en: "Four distinct restaurant concepts, China Star Buffet, Jade Wok, Lucky Bowl Express, and Golden Dragon Grill, each with different value propositions and audiences, unified under one corporate umbrella without diluting individual brand identity.",
        nl: "Vier onderscheidende restaurantconcepten, China Star Buffet, Jade Wok, Lucky Bowl Express en Golden Dragon Grill, elk met verschillende waardeproposities en doelgroepen, verenigd onder \u00e9\u00e9n bedrijfsparaplu zonder individuele merkidentiteit te verwateren.",
      },
    },
    {
      label: {
        en: "Dual Audience Navigation",
        nl: "Dubbele doelgroepnavigatie",
      },
      text: {
        en: "The site serves both consumers (finding locations, browsing menus, making reservations) and corporate stakeholders (investors, franchise partners, mall operators) evaluating the group's scale and professionalism.",
        nl: "De site bedient zowel consumenten (locaties vinden, menu's bekijken, reserveringen maken) als zakelijke stakeholders (investeerders, franchisepartners, winkelcentrum-operators) die de schaal en professionaliteit van de groep evalueren.",
      },
    },
  ],
  midImage: {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2670&auto=format&fit=crop",
    alt: {
      en: "Upscale restaurant dining environment reflecting the premium brand positioning of China Star Group",
      nl: "Upscale restaurant dining omgeving die de premium merkpositionering van China Star Group weerspiegelt",
    },
  },
  solutionIntro: {
    en: "Vonzie Studio designed a luxury corporate platform that treats each restaurant brand as a curated collection within a larger portfolio. The site architecture mirrors the group's operational structure: unified at the top, distinct at the brand level.",
    nl: "Vonzie Studio ontwierp een luxe bedrijfsplatform dat elk restaurantmerk behandelt als een gecureerde collectie binnen een groter portfolio. De site-architectuur weerspiegelt de operationele structuur van de groep: verenigd bovenaan, onderscheidend op merkniveau.",
  },
  features: [
    {
      title: {
        en: "Luxury Visual Architecture",
        nl: "Luxe visuele architectuur",
      },
      desc: {
        en: "Dark-theme design with gold accents, editorial photography, and Cormorant Garamond typography creating a premium brand atmosphere that signals sophistication from the first scroll.",
        nl: "Dark-theme design met goudaccenten, redactionele fotografie en Cormorant Garamond typografie die een premium merksfeer cre\u00ebren die verfijning uitstraalt vanaf de eerste scroll.",
      },
    },
    {
      title: {
        en: "Multi-Brand Portfolio System",
        nl: "Multi-Brand Portfolio Systeem",
      },
      desc: {
        en: "Each of the four dining concepts, China Star Buffet, Jade Wok, Lucky Bowl Express, and Golden Dragon Grill, is presented as a distinct collection with its own visual identity, feature set, and positioning, while the grid layout maintains corporate cohesion.",
        nl: "Elk van de vier horecaconcepten, China Star Buffet, Jade Wok, Lucky Bowl Express en Golden Dragon Grill, wordt gepresenteerd als een onderscheidende collectie met eigen visuele identiteit, functies en positionering, terwijl de grid-layout bedrijfscohesie behoudt.",
      },
    },
    {
      title: {
        en: "Corporate Authority Engine",
        nl: "Bedrijfsautoriteits-engine",
      },
      desc: {
        en: "Prominent statistics section (60+ locations, 25+ years, 4 brands, 1,500+ team) provides instant credibility for stakeholders and franchise prospects evaluating the group's scale and operational maturity.",
        nl: "Prominente statistiekensectie (60+ locaties, 25+ jaar, 4 merken, 1.500+ team) biedt directe geloofwaardigheid voor stakeholders en franchise-prospects die de schaal en operationele volwassenheid van de groep evalueren.",
      },
    },
    {
      title: {
        en: "Consumer Journey Architecture",
        nl: "Consumentreis-architectuur",
      },
      desc: {
        en: "Clear pathways for reservations, location finding, menu exploration, and careers, structured so visitors reach their intent within two clicks regardless of entry point.",
        nl: "Duidelijke paden voor reserveringen, locaties vinden, menu verkennen en vacatures, zo gestructureerd dat bezoekers hun doel binnen twee klikken bereiken ongeacht het instappunt.",
      },
    },
    {
      title: {
        en: "Vonzie Hosting & Performance",
        nl: "Vonzie Hosting & Performance",
      },
      desc: {
        en: "Image-heavy luxury design served on globally-optimized Vonzie hosting, ensuring the cinematic experience loads fast across all US regions without sacrificing visual fidelity.",
        nl: "Beeldrijke luxe design geserveerd op wereldwijd geoptimaliseerde Vonzie hosting, waardoor de cinematische ervaring snel laadt in alle Amerikaanse regio's zonder visuele kwaliteit op te offeren.",
      },
    },
  ],
  kpis: {
    intro: {
      en: "With the platform freshly launched, our partnership transitions into an active growth phase. In our upcoming quarterly optimization round, we are actively tracking and forecasting growth across three primary vectors:",
      nl: "Met het platform net gelanceerd gaat ons partnerschap over in een actieve groeifase. In onze aankomende kwartaaloptimalisatieronde volgen en voorspellen we actief groei over drie primaire vectoren:",
    },
    cards: [
      {
        icon: "Activity",
        title: {
          en: "Brand Authority Index",
          nl: "Merkautoriteitsindex",
        },
        value: "+35-40%",
        description: {
          en: "Premium positioning and portfolio presentation projected to increase corporate inquiry conversion and franchise interest through elevated brand perception.",
          nl: "Premium positionering en portfoliopresentatie verwacht om de conversie van zakelijke aanvragen en franchise-interesse te verhogen door verhoogde merkperceptie.",
        },
      },
      {
        icon: "Search",
        title: {
          en: "Multi-Location Visibility",
          nl: "Multi-Locatie Zichtbaarheid",
        },
        value: {
          en: "60+ Pages",
          nl: "60+ Pagina's",
        },
        description: {
          en: "Location-specific landing pages and structured data primed to capture local search traffic across all 60+ markets nationwide.",
          nl: "Locatiespecifieke landingspagina's en structured data klaar om lokaal zoekverkeer te vangen in alle 60+ markten landelijk.",
        },
      },
      {
        icon: "Users",
        title: {
          en: "Engagement & Session Depth",
          nl: "Betrokkenheid & Sessiediepte",
        },
        value: "+45% Session",
        description: {
          en: "Luxury editorial design and multi-brand exploration paths projected to significantly increase average session duration and pages per visit.",
          nl: "Luxe redactioneel design en multi-brand verkenningspaden verwacht om de gemiddelde sessieduur en pagina's per bezoek aanzienlijk te verhogen.",
        },
      },
    ],
  },
  quote: {
    text: {
      en: "China Star Group didn't need a website. They needed a brand instrument. Vonzie Studio built a luxury digital platform that transforms 25 years of operational excellence into a visual portfolio worthy of the group's ambition, positioning four distinct dining concepts under one commanding identity.",
      nl: "China Star Group had geen website nodig. Ze hadden een merkinstrument nodig. Vonzie Studio bouwde een luxe digitaal platform dat 25 jaar operationele excellentie transformeert in een visueel portfolio dat de ambitie van de groep waardig is, en vier onderscheidende horecaconcepten positioneert onder \u00e9\u00e9n krachtige identiteit.",
    },
    variant: "dark",
  },
  cta: {
    tagline: {
      en: "Building a restaurant empire?",
      nl: "Bouw je aan een restaurantimperium?",
    },
    heading: {
      en: "Let's architect your brand platform.",
      nl: "Laten we je merkplatform ontwerpen.",
    },
  },
};

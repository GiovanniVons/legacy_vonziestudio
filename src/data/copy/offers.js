/**
 * Offers cluster copy -- Offers overview, OfferSmall, OfferPerformance,
 * OfferMulti, OfferFeatures, and shared FAQ data.
 */

// ---------------------------------------------------------------------------
// SEO (one per page)
// ---------------------------------------------------------------------------
export const offersSeo = {
  title: {
    en: "Vonzie Studio Offers & Pricing | Web Architecture Tiers",
    nl: "Vonzie Studio Aanbod & Prijzen | Webbouwpakketten",
  },
  description: {
    en: "Flexible, scalable web architecture exclusively for hospitality brands. View our tiers for small cafes, performance-driven restaurants, and multi-location chains.",
    nl: "Flexibele, schaalbare webarchitectuur exclusief voor horecamerken. Bekijk onze pakketten voor kleine cafes, ambitieuze restaurants en ketens met meerdere locaties.",
  },
};

export const offerSmallSeo = {
  title: {
    en: "Essential Architecture for Small Restaurants | Vonzie Studio",
    nl: "Essentieel Pakket voor Kleine Restaurants | Vonzie Studio",
  },
  description: {
    en: "Fast, affordable web design for local cafes, bistros, and single-location restaurants. Live within a week. From \u20ac1,000 setup + \u20ac65/month.",
    nl: "Snel, betaalbaar webdesign voor lokale cafes, bistro\u2019s en eenlocatierestaurants. Binnen een week live. Vanaf \u20ac1.000 opstart + \u20ac65/maand.",
  },
};

export const offerPerformanceSeo = {
  title: {
    en: "Performance Web Architecture for Restaurants | Vonzie Studio",
    nl: "Performance Webarchitectuur voor Restaurants | Vonzie Studio",
  },
  description: {
    en: "For restaurants ready to grow. Deeply customized design, real performance data, and continuous optimization to maximize your online revenue. 3-4 week build.",
    nl: "Voor restaurants die klaar zijn om te groeien. Op maat ontworpen design, echte prestatiedata en continue optimalisatie om je online omzet te maximaliseren. 3-4 weken bouwtijd.",
  },
};

export const offerMultiSeo = {
  title: {
    en: "Enterprise Web Infrastructure for Multi-Location Chains | Vonzie Studio",
    nl: "Enterprise Webinfrastructuur voor Ketens met Meerdere Locaties | Vonzie Studio",
  },
  description: {
    en: "For restaurant groups and chains. A centralized system that scales across all your locations without breaking. Custom pricing tailored to your portfolio.",
    nl: "Voor restaurantgroepen en ketens. Een gecentraliseerd systeem dat meeschaalt met al je locaties. Maatwerk prijzen afgestemd op je portfolio.",
  },
};

// ---------------------------------------------------------------------------
// Offers.jsx -- main overview page
// ---------------------------------------------------------------------------
export const offersPage = {
  heading: {
    en: "Architectural Tiers",
    nl: "Bouwpakketten",
  },
  tagline: {
    en: "Systems designed for scale",
    nl: "Systemen ontworpen voor groei",
  },
  startBuilder: {
    en: "Start Project Builder",
    nl: "Start projectaanvraag",
  },

  // --- Tier cards ---
  recommended: {
    en: "RECOMMENDED",
    nl: "AANBEVOLEN",
  },
  viewOfferDetails: {
    en: "View Offer Details",
    nl: "Bekijk aanboddetails",
  },

  tier1Title: {
    en: "Small Restaurants & Cafes",
    nl: "Kleine Restaurants & Caf\u00e9s",
  },
  tier1Desc: {
    en: "Best for local cafes, bistros, and single-location spots requiring an immediate upgrade.",
    nl: "Ideaal voor lokale caf\u00e9s, bistro\u2019s en eenlocatiezaken die direct een upgrade nodig hebben.",
  },
  tier1SetupLabel: { en: "setup", nl: "eenmalig" },
  tier1Retainer: {
    en: "+ \u20ac65/month retainer (min. 12-month)",
    nl: "+ \u20ac65/maand retainer (min. 12 maanden)",
  },
  tier1Features: [
    { en: "A Website Built for Your Restaurant", nl: "Een website gebouwd voor jouw restaurant" },
    { en: "Fast, Reliable Hosting", nl: "Snelle, betrouwbare hosting" },
    { en: "Vonzie ReMesa Essential", nl: "Vonzie ReMesa Essential" },
    { en: "GDPR & Privacy (Vonzie Nexus)", nl: "AVG & Privacy (Vonzie Nexus)" },
    { en: "Digital Menus", nl: "Digitale menukaarten" },
  ],

  tier2Title: { en: "Performance", nl: "Performance" },
  tier2Desc: {
    en: "Growth-focused restaurants wanting highly customized design and deep data analytics.",
    nl: "Groeigerichte restaurants die een volledig op maat gemaakt design en diepgaande data-analyse willen.",
  },
  tier2SetupLabel: { en: "setup", nl: "eenmalig" },
  tier2Retainer: {
    en: "+ \u20ac175/month (min. 12-month commit)",
    nl: "+ \u20ac175/maand (min. 12 maanden)",
  },
  tier2Features: [
    { en: "Everything in Tier 1", nl: "Alles uit Tier 1" },
    { en: "Vonzie ReMesa Growth Suite", nl: "Vonzie ReMesa Growth Suite" },
    { en: "Quarterly Optimization Rounds", nl: "Kwartaaloptimalisatierondes" },
    { en: "Guest Reviews Built In", nl: "Ingebouwde gastreviews" },
    { en: "Works with Guestplan, Zenchef, etc.", nl: "Werkt met Guestplan, Zenchef, etc." },
  ],

  tier3Title: {
    en: "Multi-Location & Chains",
    nl: "Meerdere Locaties & Ketens",
  },
  tier3Desc: {
    en: "Enterprise-grade systems for multi-location restaurants requiring centralized architecture.",
    nl: "Enterprise-systemen voor restaurants met meerdere locaties die gecentraliseerde architectuur nodig hebben.",
  },
  tier3PriceLabel: { en: "Custom Pricing", nl: "Prijs op Maat" },
  tier3Retainer: {
    en: "Tailored to your portfolio",
    nl: "Afgestemd op je portfolio",
  },
  tier3Features: [
    { en: "Everything in Tier 1 and Tier 2", nl: "Alles uit Tier 1 en Tier 2" },
    { en: "Custom CMS", nl: "Op maat gemaakt CMS" },
    { en: "Vonzie ReMesa Multi-Location", nl: "Vonzie ReMesa Multi-Locatie" },
    { en: "Maximum Security", nl: "Maximale beveiliging" },
    { en: "Multi-Location Presence", nl: "Multi-locatie aanwezigheid" },
  ],

  // --- Technical Ecosystem section ---
  ecosystemHeading: {
    en: "Technical Ecosystem",
    nl: "Technisch Ecosysteem",
  },
  ecosystemDesc: {
    en: "Every retainer includes full access to our proprietary product suite: reservation management and GDPR compliance. Tools that would cost \u20ac55\u2013\u20ac140/month separately at competitors are bundled into every tier at no additional cost.",
    nl: "Elk retainer bevat volledige toegang tot ons eigen productaanbod: reserveringsbeheer en AVG-compliance. Tools die bij concurrenten \u20ac55\u2013\u20ac140/maand apart kosten, zitten bij ons zonder extra kosten in elk pakket.",
  },
  remesaTitle: { en: "Vonzie ReMesa", nl: "Vonzie ReMesa" },
  remesaDesc: {
    en: "Intelligent reservation management with real-time availability, guest profiles, and predictive no-show reduction.",
    nl: "Intelligent reserveringsbeheer met realtime beschikbaarheid, gastprofielen en voorspellende no-show reductie.",
  },
  remesaScaleLabel: {
    en: "Scales with your tier",
    nl: "Schaalt mee met je pakket",
  },
  remesaScaleDesc: {
    en: "Essential \u2192 Growth \u2192 Multi-Location",
    nl: "Essential \u2192 Growth \u2192 Multi-Locatie",
  },
  nexusTitle: { en: "Vonzie Nexus", nl: "Vonzie Nexus" },
  nexusDesc: {
    en: "Full GDPR & privacy compliance, localized cookie consent, and dynamic policy generation.",
    nl: "Volledige AVG- en privacycompliance, gelokaliseerde cookieconsent en dynamische beleidsgeneratie.",
  },
  nexusIncludedLabel: {
    en: "Included in all tiers",
    nl: "Inbegrepen in alle pakketten",
  },
  nexusCompetitorNote: {
    en: "Competitors charge \u20ac7\u2013\u20ac30/website/month",
    nl: "Concurrenten rekenen \u20ac7\u2013\u20ac30/website/maand",
  },

  // --- Process section ---
  processHeading: { en: "How It Works", nl: "Hoe het werkt" },
  processSteps: [
    {
      title: { en: "Personal Onboarding", nl: "Persoonlijke onboarding" },
      desc: {
        en: "We start with a personal call to learn your restaurant, your guests, and your goals. Bring your brand assets, menu, and any photography you love.",
        nl: "We beginnen met een persoonlijk gesprek om je restaurant, je gasten en je doelen te leren kennen. Neem je merkmateriaal, menukaart en favoriete foto\u2019s mee.",
      },
    },
    {
      title: { en: "Strategy & Alignment", nl: "Strategie & afstemming" },
      desc: {
        en: "A focused strategy session to align on direction, structure, and deliverables. No wasted time.",
        nl: "Een gerichte strategiesessie om richting, structuur en oplevering af te stemmen. Geen verspilde tijd.",
      },
    },
    {
      title: { en: "Build & Review", nl: "Bouw & beoordeling" },
      desc: {
        en: "We build your site custom, share a draft for your feedback, and make your revisions. The process is tailored to your tier.",
        nl: "We bouwen je site op maat, delen een concept voor je feedback en voeren je aanpassingen door. Het proces is afgestemd op je pakket.",
      },
    },
    {
      title: { en: "Launch & Optimize", nl: "Lancering & optimalisatie" },
      desc: {
        en: "Your website goes live. From here, we handle all updates and continuously optimize based on real guest behavior.",
        nl: "Je website gaat live. Vanaf hier verzorgen wij alle updates en optimaliseren we continu op basis van echt gastgedrag.",
      },
    },
  ],
  precisionTitle: { en: "Built with Precision", nl: "Gebouwd met precisie" },
  precisionDesc: {
    en: "Tier 1 launches in one week. Tier 2 in three to four. Not because we cut corners, but because we've perfected the process. The faster your site is live, the faster we start learning from real guest behavior.",
    nl: "Tier 1 lanceert in een week. Tier 2 in drie tot vier. Niet omdat we besparen op kwaliteit, maar omdat we het proces hebben geperfectioneerd. Hoe sneller je site live staat, hoe sneller we leren van echt gastgedrag.",
  },

  // --- Add-ons section ---
  addonsHeading: { en: "Optional Expansions", nl: "Optionele uitbreidingen" },
  addons: [
    {
      title: { en: "Express 24-Hour Delivery", nl: "Express 24-uur levering" },
      price: "\u20ac500",
      note: {
        en: "Tier 1 only. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.",
        nl: "Alleen Tier 1. De 24-uurklok start zodra we je materiaal en betaling ontvangen. Definitieve levering, geen herzieningsronde.",
      },
      isHighlighted: true,
    },
    {
      title: { en: "Full Branding Package", nl: "Compleet brandingpakket" },
      price: "\u20ac1,000",
    },
    {
      title: { en: "Web Experience Upgrade", nl: "Web Experience Upgrade" },
      price: "\u20ac5,000",
    },
    {
      title: { en: "Professional Copywriting", nl: "Professioneel copywriting" },
      price: { en: "\u20ac200 / page", nl: "\u20ac200 / pagina" },
    },
    {
      title: { en: "Geolocation Translation", nl: "Geolocatievertaling" },
      price: { en: "\u20ac500 + \u20ac45/mo", nl: "\u20ac500 + \u20ac45/mnd" },
    },
  ],
};

// ---------------------------------------------------------------------------
// OfferSmall.jsx
// ---------------------------------------------------------------------------
export const offerSmall = {
  backLabel: { en: "\u2190 Back to Offers", nl: "\u2190 Terug naar Aanbod" },
  heading: {
    en: "Small Restaurants & Cafes",
    nl: "Kleine Restaurants & Caf\u00e9s",
  },
  intro: {
    en: "The Essential Tier is designed for local cafes, bistros, and single-location spots requiring a professional digital presence to capture local guests.",
    nl: "Het Essential-pakket is ontworpen voor lokale cafes, bistro\u2019s en eenlocatiezaken die een professionele website nodig hebben om lokale gasten te bereiken.",
  },
  packageHeading: {
    en: "What's included in the package?",
    nl: "Wat zit er in het pakket?",
  },
  features: [
    { en: "A Website Built for Your Restaurant", nl: "Een website gebouwd voor jouw restaurant" },
    { en: "Fast, Reliable Hosting & Custom Domain", nl: "Snelle, betrouwbare hosting & eigen domein" },
    { en: "Vonzie ReMesa Essential", nl: "Vonzie ReMesa Essential" },
    { en: "GDPR & Privacy Compliance (Vonzie Nexus)", nl: "AVG- & Privacycompliance (Vonzie Nexus)" },
    { en: "Digital Menus (No PDFs)", nl: "Digitale Menukaarten (Geen PDF\u2019s)" },
    { en: "All the Pages You Need", nl: "Alle pagina\u2019s die je nodig hebt" },
    { en: "We Handle Updates for You", nl: "Wij regelen updates voor je" },
    { en: "Copy That Converts", nl: "Teksten die converteren" },
  ],
  investmentLabel: { en: "Investment", nl: "Investering" },
  setupFeeLabel: { en: "one-time setup fee", nl: "eenmalige opstartkosten" },
  monthlyRetainerLabel: {
    en: "monthly retainer (min. 12 months)",
    nl: "maandelijks retainer (min. 12 maanden)",
  },
  initiateBuild: { en: "Initiate Build", nl: "Start je Build" },

  // --- Process ---
  processHeading: {
    en: "How We Build Your Website",
    nl: "Hoe wij je website bouwen",
  },
  processSteps: [
    {
      title: { en: "Onboarding Call", nl: "Onboardinggesprek" },
      desc: {
        en: "We hop on a personal call to learn your restaurant, your guests, and your goals. Share your menu, brand assets, and any photos you love.",
        nl: "We plannen een persoonlijk gesprek om je restaurant, je gasten en je doelen te leren kennen. Deel je menukaart, merkmateriaal en favoriete foto\u2019s.",
      },
    },
    {
      title: { en: "Design & Build", nl: "Ontwerp & bouw" },
      desc: {
        en: "We design and build your entire website custom. No templates. No stock layouts.",
        nl: "We ontwerpen en bouwen je volledige website op maat. Geen templates. Geen standaardlayouts.",
      },
    },
    {
      title: { en: "Review & Refine", nl: "Beoordeling & verfijning" },
      desc: {
        en: "You see a full draft. Give us your feedback, we make your revisions.",
        nl: "Je ziet een volledig concept. Geef ons je feedback, wij voeren je aanpassingen door.",
      },
    },
    {
      title: { en: "Launch", nl: "Lancering" },
      desc: {
        en: "Your site goes live within a week. You focus on your guests, we handle the rest from here.",
        nl: "Je site gaat binnen een week live. Jij focust op je gasten, wij regelen de rest.",
      },
    },
  ],

  // --- Express ---
  expressTitle: { en: "Express 24-Hour Delivery", nl: "Express 24-uur levering" },
  expressDesc: {
    en: "Need it faster? Our Express option delivers your full website in 24 hours. +\u20ac500 on your setup fee. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.",
    nl: "Sneller nodig? Onze Express-optie levert je volledige website in 24 uur. +\u20ac500 bovenop je opstartkosten. De 24 uur gaat in zodra we je materiaal en betaling ontvangen. Definitieve levering, geen herzieningsronde.",
  },

  // --- Bundled value ---
  bundledValueLabel: { en: "Bundled monthly value", nl: "Gebundelde maandwaarde" },
  bundledValueAmount: "\u20ac55\u2013\u20ac140",
  bundledValueSuffix: { en: "if purchased separately", nl: "bij losse aanschaf" },
  bundledValueDesc: {
    en: "Your \u20ac65/month retainer includes tools that would cost \u20ac55\u2013\u20ac140/month separately:",
    nl: "Je retainer van \u20ac65/maand bevat tools die apart \u20ac55\u2013\u20ac140/maand kosten:",
  },
  bundledRemesa: {
    en: " Vonzie ReMesa",
    nl: " Vonzie ReMesa",
  },
  bundledRemesaNote: {
    en: " (reservation management, normally \u20ac50/mo + per-cover fees) +",
    nl: " (reserveringsbeheer, normaal \u20ac50/mnd + kosten per couvert) +",
  },
  bundledNexus: {
    en: " Vonzie Nexus",
    nl: " Vonzie Nexus",
  },
  bundledNexusNote: {
    en: " (GDPR compliance, normally \u20ac5\u2013\u20ac15/mo) +",
    nl: " (AVG-compliance, normaal \u20ac5\u2013\u20ac15/mnd) +",
  },
  bundledHostingNote: {
    en: "\nenterprise hosting + ongoing maintenance.",
    nl: "\nenterprise hosting + doorlopend onderhoud.",
  },

  // --- Retainer breakdown ---
  retainerHeading: {
    en: "What the monthly retainer includes:",
    nl: "Wat het maandelijkse retainer bevat:",
  },
  retainerItems: [
    {
      title: { en: "Vonzie ReMesa", nl: "Vonzie ReMesa" },
      desc: {
        en: "Guest reservation management with no per-cover fees. Normally \u20ac50/mo at competitors.",
        nl: "Gastenbeheer en reserveringen zonder kosten per couvert. Normaal \u20ac50/mnd bij concurrenten.",
      },
    },
    {
      title: { en: "Vonzie Nexus", nl: "Vonzie Nexus" },
      desc: {
        en: "GDPR cookie consent, privacy policies, and consent analytics. Normally \u20ac5\u2013\u20ac15/mo.",
        nl: "AVG-cookieconsent, privacybeleid en consent-analytics. Normaal \u20ac5\u2013\u20ac15/mnd.",
      },
    },
    {
      title: { en: "Secure Hosting", nl: "Veilige Hosting" },
      desc: {
        en: "Fast, secure hosting with continuous uptime monitoring.",
        nl: "Snelle, veilige hosting met continue uptimemonitoring.",
      },
    },
    {
      title: { en: "Ongoing Maintenance", nl: "Doorlopend Onderhoud" },
      desc: {
        en: "Security updates, content changes, and local search optimization.",
        nl: "Beveiligingsupdates, contentwijzigingen en lokale zoekoptimalisatie.",
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// OfferPerformance.jsx
// ---------------------------------------------------------------------------
export const offerPerformance = {
  backLabel: { en: "\u2190 Back to Offers", nl: "\u2190 Terug naar Aanbod" },
  heading: { en: "Performance Tier", nl: "Performance Pakket" },
  intro: {
    en: "For restaurants ready to grow. Deeply customized design, real performance data, and continuous optimization to maximize your online revenue.",
    nl: "Voor restaurants die klaar zijn om te groeien. Op maat ontworpen design, echte prestatiedata en continue optimalisatie om je online omzet te maximaliseren.",
  },
  webflowBadgeAlt: { en: "Webflow Certified Expert", nl: "Webflow Gecertificeerd Expert" },
  webflowLabel: {
    en: "Built by Webflow Certified Experts",
    nl: "Gebouwd door Webflow Gecertificeerde Experts",
  },
  matrixHeading: { en: "The Performance Matrix", nl: "De performance matrix" },
  features: [
    { en: "Everything in Tier 1", nl: "Alles uit Tier 1" },
    { en: "Vonzie ReMesa Growth Suite", nl: "Vonzie ReMesa Growth Suite" },
    { en: "Quarterly Optimization Rounds", nl: "Kwartaaloptimalisatierondes" },
    { en: "Guest Reviews Built In", nl: "Ingebouwde gastreviews" },
    { en: "Works With Your Existing Tools", nl: "Werkt met je bestaande tools" },
  ],
  investmentLabel: { en: "Initial Investment", nl: "Initi\u00eble Investering" },
  setupFeeLabel: {
    en: "custom setup build (3-4 week delivery)",
    nl: "op maat gebouwde setup (3-4 weken levertijd)",
  },
  monthlyLabel: { en: "monthly (12-mo commit)", nl: "maandelijks (12 maanden)" },
  initiateBuild: { en: "Initiate Build", nl: "Start je Build" },

  // --- Process ---
  processHeading: {
    en: "How We Build Your Website",
    nl: "Hoe wij je website bouwen",
  },
  processSteps: [
    {
      title: { en: "Onboarding & Discovery", nl: "Onboarding & verkenning" },
      desc: {
        en: "A deep dive into your restaurant, your guest data, and your business goals. We analyze your competitors and map out the opportunity.",
        nl: "Een diepgaande verkenning van je restaurant, je gastdata en je bedrijfsdoelen. We analyseren je concurrenten en brengen de kansen in kaart.",
      },
    },
    {
      title: { en: "Strategy & Architecture", nl: "Strategie & architectuur" },
      desc: {
        en: "We define your booking flow, menu layout, and SEO strategy based on real data. Every decision is intentional.",
        nl: "We bepalen je boekingsflow, menuindeling en SEO-strategie op basis van echte data. Alles is bewust gekozen.",
      },
    },
    {
      title: { en: "Design & Build", nl: "Ontwerp & bouw" },
      desc: {
        en: "Full custom design and development with performance optimization built in from the start.",
        nl: "Volledig op maat ontworpen en gebouwd met ingebouwde prestatieoptimalisatie vanaf het begin.",
      },
    },
    {
      title: { en: "Review & Revise", nl: "Beoordeling & herziening" },
      desc: {
        en: "Multiple revision rounds until every detail is right. No compromises.",
        nl: "Meerdere herzieningsrondes tot elk detail klopt. Geen compromissen.",
      },
    },
    {
      title: { en: "Launch & Optimize", nl: "Lancering & optimalisatie" },
      desc: {
        en: "Your site goes live in 3-4 weeks. Then the real work starts: quarterly optimization based on real guest behavior data. More reservations, less friction.",
        nl: "Je site gaat in 3-4 weken live. Dan begint het echte werk: kwartaaloptimalisatie op basis van echt gastgedrag. Meer reserveringen, minder obstakels.",
      },
    },
  ],

  // --- Bundled value ---
  bundledValueLabel: { en: "Bundled monthly value", nl: "Gebundelde maandwaarde" },
  bundledValueAmount: "\u20ac145\u2013\u20ac270",
  bundledValueSuffix: { en: "if purchased separately", nl: "bij losse aanschaf" },
  bundledValueDesc: {
    en: "Your \u20ac175/month retainer includes tools that would cost \u20ac145\u2013\u20ac270/month separately:",
    nl: "Je retainer van \u20ac175/maand bevat tools die apart \u20ac145\u2013\u20ac270/maand kosten:",
  },
  bundledRemesa: { en: " Vonzie ReMesa Growth Suite", nl: " Vonzie ReMesa Growth Suite" },
  bundledRemesaNote: {
    en: " (floor management, guest CRM, waitlist, analytics) +",
    nl: " (floormanagement, gasten-CRM, wachtlijst, analytics) +",
  },
  bundledNexus: { en: " Vonzie Nexus", nl: " Vonzie Nexus" },
  bundledNexusNote: {
    en: " (GDPR compliance) +",
    nl: " (AVG-compliance) +",
  },
  bundledHostingNote: {
    en: "\nenterprise hosting + quarterly optimization rounds.",
    nl: "\nenterprise hosting + kwartaaloptimalisatierondes.",
  },

  // --- Retainer breakdown ---
  retainerHeading: {
    en: "What the monthly retainer includes:",
    nl: "Wat het maandelijkse retainer bevat:",
  },
  retainerItems: [
    {
      title: { en: "Vonzie ReMesa Growth Suite", nl: "Vonzie ReMesa Growth Suite" },
      desc: {
        en: "Floor management, guest CRM, smart waitlist, all your bookings in one place, and advanced analytics.",
        nl: "Floormanagement, gasten-CRM, slimme wachtlijst, al je boekingen op \u00e9\u00e9n plek en geavanceerde analytics.",
      },
    },
    {
      title: { en: "Vonzie Nexus", nl: "Vonzie Nexus" },
      desc: {
        en: "GDPR cookie consent, privacy policies, and consent analytics. Normally \u20ac5\u2013\u20ac15/mo.",
        nl: "AVG-cookieconsent, privacybeleid en consent-analytics. Normaal \u20ac5\u2013\u20ac15/mnd.",
      },
    },
    {
      title: { en: "Secure Hosting", nl: "Veilige Hosting" },
      desc: {
        en: "Fast, secure hosting with uptime monitoring.",
        nl: "Snelle, veilige hosting met uptimemonitoring.",
      },
    },
    {
      title: { en: "Quarterly Optimization Rounds", nl: "Kwartaaloptimalisatierondes" },
      desc: {
        en: "Quarterly reviews to improve how guests find and book your restaurant.",
        nl: "Kwartaalreviews om te verbeteren hoe gasten je restaurant vinden en boeken.",
      },
    },
    {
      title: { en: "Performance Analytics", nl: "Prestatie-analytics" },
      desc: {
        en: "We track how guests use your site and where you're losing bookings.",
        nl: "We volgen hoe gasten je site gebruiken en waar je boekingen verliest.",
      },
    },
    {
      title: { en: "Ongoing Maintenance", nl: "Doorlopend Onderhoud" },
      desc: {
        en: "Security updates, content changes, and local search optimization.",
        nl: "Beveiligingsupdates, contentwijzigingen en lokale zoekoptimalisatie.",
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// OfferMulti.jsx
// ---------------------------------------------------------------------------
export const offerMulti = {
  backLabel: { en: "\u2190 Back to Offers", nl: "\u2190 Terug naar Aanbod" },
  heading: {
    en: "Multi-Location & Chains",
    nl: "Meerdere Locaties & Ketens",
  },
  intro: {
    en: "For restaurant groups and chains. A centralized system that scales across all your locations without breaking.",
    nl: "Voor restaurantgroepen en ketens. Een gecentraliseerd systeem dat meeschaalt met al je locaties.",
  },
  infraHeading: { en: "Enterprise Infrastructure", nl: "Enterprise infrastructuur" },
  features: [
    { en: "Everything in Tier 1 and Tier 2", nl: "Alles uit Tier 1 en Tier 2" },
    { en: "Custom CMS", nl: "Op maat gemaakt CMS" },
    { en: "Vonzie ReMesa Multi-Location", nl: "Vonzie ReMesa Multi-Locatie" },
    { en: "Maximum Security", nl: "Maximale beveiliging" },
    { en: "Multi-Location Presence", nl: "Multi-locatie aanwezigheid" },
    { en: "Smart Navigation", nl: "Slimme navigatie" },
  ],
  investmentLabel: { en: "Initial Investment", nl: "Initi\u00eble Investering" },
  customLabel: { en: "Custom", nl: "Op Maat" },
  tailoredLabel: { en: "Tailored to your portfolio", nl: "Afgestemd op je portfolio" },
  bespokeLabel: { en: "Bespoke Timeline", nl: "Maatwerk Planning" },
  bespokeDesc: { en: "scoped post-discovery", nl: "afgestemd na verkenning" },
  contactPartner: { en: "Contact Partner", nl: "Neem Contact Op" },

  // --- Body copy ---
  scaleHeading: {
    en: "Scalability without the bloat.",
    nl: "Schaalbaarheid zonder ballast.",
  },
  scaleBody: {
    en: "When you expand from 5 to 50 locations, your infrastructure shouldn't break. The Enterprise tier brings a centralized system, allowing your marketing team to control global brand messaging from a single CMS, while maintaining local search visibility for every individual venue address. Say goodbye to the patchwork of disconnected tools you've been using.",
    nl: "Wanneer je groeit van 5 naar 50 locaties, mag je infrastructuur niet bezwijken. Het Enterprise-pakket biedt een gecentraliseerd systeem waarmee je marketingteam de merkboodschap vanuit \u00e9\u00e9n CMS beheert, terwijl elke vestiging lokaal vindbaar blijft. Geen losse tools meer die niet met elkaar communiceren.",
  },

  // --- Bundled value ---
  bundledValueLabel: { en: "Bundled value per location", nl: "Gebundelde waarde per locatie" },
  bundledValueAmount: "\u20ac100+/mo",
  bundledValueSuffix: { en: "if purchased separately", nl: "bij losse aanschaf" },
  bundledValueDesc: {
    en: "Your enterprise retainer includes centralized",
    nl: "Je enterprise retainer bevat gecentraliseerde",
  },
  bundledRemesa: { en: " Vonzie ReMesa", nl: " Vonzie ReMesa" },
  bundledRemesaNote: {
    en: " licenses for all locations,",
    nl: " licenties voor alle locaties,",
  },
  bundledNexus: { en: " Vonzie Nexus", nl: " Vonzie Nexus" },
  bundledNexusNote: {
    en: " compliance across every venue,",
    nl: " compliance voor elke vestiging,",
  },
  bundledHostingNote: {
    en: "\ndedicated hosting infrastructure, and continuous optimization. Tools that would cost hundreds per month per location if purchased separately.",
    nl: "\ndedicated hosting-infrastructuur en continue optimalisatie. Tools die bij losse aanschaf honderden euro\u2019s per maand per locatie kosten.",
  },

  // --- Retainer breakdown ---
  retainerHeading: {
    en: "What the monthly retainer includes:",
    nl: "Wat het maandelijkse retainer bevat:",
  },
  retainerItems: [
    {
      title: { en: "Vonzie ReMesa Multi-Location", nl: "Vonzie ReMesa Multi-Locatie" },
      desc: {
        en: "Reservations across all locations, with per-venue dashboards and network-wide analytics.",
        nl: "Reserveringen voor alle locaties, met dashboards per vestiging en netwerkbrede analytics.",
      },
    },
    {
      title: { en: "Vonzie Nexus (All Venues)", nl: "Vonzie Nexus (Alle Vestigingen)" },
      desc: {
        en: "GDPR cookie consent and privacy compliance deployed across every location.",
        nl: "AVG-cookieconsent en privacycompliance uitgerold over alle locaties.",
      },
    },
    {
      title: { en: "Scalable Hosting", nl: "Schaalbare Hosting" },
      desc: {
        en: "Hosting that grows with your portfolio.",
        nl: "Hosting die meegroeit met je portfolio.",
      },
    },
    {
      title: { en: "Ongoing Maintenance", nl: "Doorlopend Onderhoud" },
      desc: {
        en: "Security updates, content changes, and local search optimization for every venue.",
        nl: "Beveiligingsupdates, contentwijzigingen en lokale zoekoptimalisatie voor elke vestiging.",
      },
    },
    {
      title: { en: "Performance Analytics", nl: "Prestatie-analytics" },
      desc: {
        en: "Performance tracking for each location and your network as a whole.",
        nl: "Prestatietracking per locatie en voor je netwerk als geheel.",
      },
    },
    {
      title: { en: "Quarterly Optimization Rounds", nl: "Kwartaaloptimalisatierondes" },
      desc: {
        en: "Quarterly optimization across all locations.",
        nl: "Kwartaaloptimalisatie voor alle locaties.",
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// OfferFeatures.jsx -- detailed tier feature breakdown
// ---------------------------------------------------------------------------
export const offerFeatures = {
  heading: {
    en: "Architectural Inclusions",
    nl: "Wat zit erin",
  },
  subheading: {
    en: "A transparent breakdown of the exact functional modules, tools, and structural assets included at every scale of our partnership.",
    nl: "Een transparant overzicht van de exacte functionaliteiten, tools en bouwstenen die op elk niveau van onze samenwerking zijn inbegrepen.",
  },
  tiers: [
    {
      id: "tier_01",
      title: {
        en: "Tier_01: Essential Architecture",
        nl: "Tier_01: Essenti\u00eble Architectuur",
      },
      description: {
        en: "The uncompromising baseline for every Vonzie Studio build.",
        nl: "De compromisloze basis voor elke Vonzie Studio build.",
      },
      features: [
        {
          title: { en: "A Website Built for Your Restaurant", nl: "Een website gebouwd voor jouw restaurant" },
          desc: { en: "A digital presence built uniquely for your venue. No templates, no shortcuts.", nl: "Een digitale aanwezigheid die uniek is gebouwd voor jouw zaak. Geen templates, geen shortcuts." },
        },
        {
          title: { en: "Fast, Reliable Hosting", nl: "Snelle, betrouwbare hosting" },
          desc: { en: "Fast, stable, and secure hosting included with your own domain.", nl: "Snelle, stabiele en veilige hosting inclusief je eigen domein." },
        },
        {
          title: { en: "Custom Domain Provision", nl: "Eigen domein inbegrepen" },
          desc: { en: "Includes a premium domain (e.g., .com) setup.", nl: "Inclusief een premium domein (bijv. .com) configuratie." },
        },
        {
          title: { en: "Vonzie ReMesa Essential", nl: "Vonzie ReMesa Essential" },
          desc: { en: "Reservation management, included. No per-cover fees, no transaction charges.", nl: "Reserveringsbeheer, inbegrepen. Geen kosten per couvert, geen transactiekosten." },
        },
        {
          title: { en: "Vonzie Nexus", nl: "Vonzie Nexus" },
          desc: { en: "Privacy and cookie compliance, handled. Normally \u20ac7\u2013\u20ac30/mo at competitors.", nl: "Privacy- en cookiecompliance, geregeld. Normaal \u20ac7\u2013\u20ac30/mnd bij concurrenten." },
        },
        {
          title: { en: "Digital Menus", nl: "Digitale menukaarten" },
          desc: { en: "Digital menus your guests will actually use. No more static PDFs.", nl: "Digitale menukaarten die je gasten daadwerkelijk gebruiken. Geen statische PDF\u2019s meer." },
        },
        {
          title: { en: "All the Pages You Need", nl: "Alle pagina\u2019s die je nodig hebt" },
          desc: { en: "Home, About, Menu, Contact, and optional Team or Blog sections.", nl: "Home, Over Ons, Menu, Contact en optionele Team- of Blogsecties." },
        },
        {
          title: { en: "We Handle Updates for You", nl: "Wij regelen updates voor je" },
          desc: { en: "Just send us the changes. We take care of all site and menu edits.", nl: "Stuur ons de wijzigingen. Wij verzorgen alle site- en menu-aanpassingen." },
        },
        {
          title: { en: "Copy That Converts", nl: "Teksten die converteren" },
          desc: { en: "Copy written to turn visitors into guests, based on your brand.", nl: "Teksten geschreven om bezoekers om te zetten in gasten, gebaseerd op jouw merk." },
        },
        {
          title: { en: "Quarterly Search Optimization", nl: "Kwartaalse zoekoptimalisatie" },
          desc: { en: "We improve your local search visibility every quarter.", nl: "We verbeteren elk kwartaal je lokale vindbaarheid." },
        },
      ],
    },
    {
      id: "tier_02",
      title: {
        en: "Tier_02: Performance Upgrades",
        nl: "Tier_02: Performance Upgrades",
      },
      description: {
        en: "Includes all Tier_01 architecture, accelerated with advanced conversion tools.",
        nl: "Bevat de volledige Tier_01-architectuur, versneld met geavanceerde conversietools.",
      },
      isHighlighted: true,
      features: [
        {
          title: { en: "Vonzie ReMesa Growth Suite", nl: "Vonzie ReMesa Growth Suite" },
          desc: { en: "Advanced reservations, floor management, guest profiles, smart waitlist, and all your bookings in one place.", nl: "Geavanceerde reserveringen, floormanagement, gastprofielen, slimme wachtlijst en al je boekingen op \u00e9\u00e9n plek." },
        },
        {
          title: { en: "Quarterly Optimization Rounds", nl: "Kwartaaloptimalisatierondes" },
          desc: { en: "Every quarter, we review your site's performance data, discuss the findings with you, and make improvements.", nl: "Elk kwartaal analyseren we de prestatiedata van je site, bespreken we de bevindingen met je en voeren we verbeteringen door." },
        },
        {
          title: { en: "Guest Reviews Built In", nl: "Ingebouwde gastreviews" },
          desc: { en: "Guest reviews integrated into your site from external review platforms.", nl: "Gastreviews van externe reviewplatforms ge\u00efntegreerd op je site." },
        },
        {
          title: { en: "Works With Your Existing Tools", nl: "Werkt met je bestaande tools" },
          desc: { en: "Connects with tools you already use (Guestplan, Zenchef, and more).", nl: "Koppelt met tools die je al gebruikt (Guestplan, Zenchef en meer)." },
        },
      ],
    },
    {
      id: "tier_03",
      title: {
        en: "Tier_03: Enterprise Scale",
        nl: "Tier_03: Enterprise Schaal",
      },
      description: {
        en: "Includes all Tier_01 & Tier_02 features. Engineered for multi-location empires.",
        nl: "Bevat alle Tier_01- en Tier_02-functionaliteiten. Gebouwd voor multi-locatie ondernemingen.",
      },
      features: [
        {
          title: { en: "Custom CMS", nl: "Op maat gemaakt CMS" },
          desc: { en: "A custom content management system built for your portfolio.", nl: "Een op maat gemaakt contentmanagementsysteem voor je portfolio." },
        },
        {
          title: { en: "Vonzie ReMesa Multi-Location", nl: "Vonzie ReMesa Multi-Locatie" },
          desc: { en: "Reservations across all locations, with per-venue dashboards and network-wide analytics.", nl: "Reserveringen voor alle locaties, met dashboards per vestiging en netwerkbrede analytics." },
        },
        {
          title: { en: "Maximum Security", nl: "Maximale beveiliging" },
          desc: { en: "The highest level of security and encryption.", nl: "Het hoogste niveau van beveiliging en encryptie." },
        },
        {
          title: { en: "Multi-Location Presence", nl: "Multi-locatie aanwezigheid" },
          desc: { en: "Each location gets its own local presence, language, and search visibility.", nl: "Elke locatie krijgt een eigen lokale aanwezigheid, taal en zoekzichtbaarheid." },
        },
        {
          title: { en: "Smart Navigation", nl: "Slimme navigatie" },
          desc: { en: "Smart navigation so guests always find the right location.", nl: "Slimme navigatie zodat gasten altijd de juiste locatie vinden." },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// FAQ data (used in Offers.jsx via FAQSchema)
// ---------------------------------------------------------------------------
export const offersFaqs = [
  {
    question: {
      en: "How much does a restaurant website setup cost?",
      nl: "Wat kost het opzetten van een restaurantwebsite?",
    },
    answer: {
      en: "Our Essential tier for small cafes starts at a one-time setup fee of \u20ac1,000. For performance venues, the setup is \u20ac2,500, and multi-location setups are custom quoted.",
      nl: "Ons Essential-pakket voor kleine cafes begint bij eenmalige opstartkosten van \u20ac1.000. Voor performance-zaken is de opstart \u20ac2.500 en multi-locatie setups worden op maat geoffreerd.",
    },
  },
  {
    question: {
      en: "What is included in the monthly retainer?",
      nl: "Wat zit er in het maandelijkse retainer?",
    },
    answer: {
      en: "Every monthly retainer includes full access to Vonzie ReMesa (reservation and guest management, no per-cover fees), Vonzie Nexus (GDPR compliance and cookie consent), fast and secure hosting, continuous security monitoring, routine content updates, and local search optimization. These tools alone cost \u20ac55\u2013\u20ac140/month if purchased separately, making the retainer exceptional value.",
      nl: "Elk maandelijks retainer bevat volledige toegang tot Vonzie ReMesa (reserverings- en gastenbeheer, geen kosten per couvert), Vonzie Nexus (AVG-compliance en cookieconsent), snelle en veilige hosting, continue beveiligingsmonitoring, reguliere contentupdates en lokale zoekoptimalisatie. Deze tools kosten apart al \u20ac55\u2013\u20ac140/maand, waardoor het retainer uitzonderlijke waarde biedt.",
    },
  },
  {
    question: {
      en: "What is the implementation pipeline for a new website?",
      nl: "Wat is het implementatietraject voor een nieuwe website?",
    },
    answer: {
      en: "We start with a personal onboarding call, align on strategy, move into rapid design & development, and then launch with continuous performance tracking. Tier 1 launches in one week. Tier 2 in three to four weeks. Enterprise timelines are scoped after discovery.",
      nl: "We beginnen met een persoonlijk onboardinggesprek, stemmen de strategie af, gaan snel door naar ontwerp en ontwikkeling, en lanceren met continue prestatiemonitoring. Tier 1 lanceert in een week. Tier 2 in drie tot vier weken. Enterprise-trajecten worden na de verkennende fase ingepland.",
    },
  },
];

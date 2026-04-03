/**
 * Offers cluster copy -- Offers overview, OfferSmall, OfferPerformance,
 * OfferMulti, OfferFeatures, and shared FAQ data.
 *
 * All feature names use plain language first, product names as secondary labels.
 */

// ---------------------------------------------------------------------------
// SEO (one per page)
// ---------------------------------------------------------------------------
export const offersSeo = {
  title: {
    en: "Vonzie Studio Menu | Restaurant Website Packages & Pricing",
    nl: "Vonzie Studio Menu | Restaurantwebsite Pakketten & Prijzen",
  },
  description: {
    en: "One online ecosystem for your restaurant. Pick the plan that fits, and we handle the rest. No third parties.",
    nl: "E\u00e9n online ecosysteem voor jouw restaurant. Kies het plan dat past, wij regelen de rest. Geen derden.",
  },
};

export const offerSmallSeo = {
  title: {
    en: "Essential Package for Small Restaurants | Vonzie Studio",
    nl: "Essentieel Pakket voor Kleine Restaurants | Vonzie Studio",
  },
  description: {
    en: "Fast, affordable web design for local cafes, bistros, and single-location restaurants. Live within a week. From \u20ac1,000 setup + \u20ac65/month.",
    nl: "Snel, betaalbaar webdesign voor lokale cafes, bistro\u2019s en eenlocatierestaurants. Binnen een week live. Vanaf \u20ac1.000 opstart + \u20ac65/maand.",
  },
};

export const offerPerformanceSeo = {
  title: {
    en: "Growing Restaurants Package | Vonzie Studio",
    nl: "Groeiende Restaurants Pakket | Vonzie Studio",
  },
  description: {
    en: "For restaurants ready to grow. Deeply customized design, real performance data, and continuous optimization to maximize your online revenue. 3-4 week build.",
    nl: "Voor restaurants die klaar zijn om te groeien. Op maat ontworpen design, echte prestatiedata en continue optimalisatie om je online omzet te maximaliseren. 3-4 weken bouwtijd.",
  },
};

export const offerMultiSeo = {
  title: {
    en: "Enterprise Package for Multi-Location Chains | Vonzie Studio",
    nl: "Enterprise Pakket voor Ketens met Meerdere Locaties | Vonzie Studio",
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
    en: "Our Menu",
    nl: "Ons Menu",
  },
  tagline: {
    en: "Pick what fits your restaurant",
    nl: "Kies wat bij jouw restaurant past",
  },
  findPlan: {
    en: "Find your plan",
    nl: "Vind je plan",
  },

  // --- Tier cards ---
  recommended: {
    en: "MOST ORDERED",
    nl: "MEEST GEKOZEN",
  },
  viewDetails: {
    en: "See Full Details",
    nl: "Bekijk alle details",
  },

  tier1Title: {
    en: "Small Restaurants & Cafes",
    nl: "Kleine Restaurants & Caf\u00e9s",
  },
  tier1Desc: {
    en: "The full ecosystem for your cafe or bistro. Custom website, reservations, privacy, hosting. Live within a week.",
    nl: "Het volledige ecosysteem voor je caf\u00e9 of bistro. Website, reserveringen, privacy, hosting. Binnen een week live.",
  },
  tier1SetupLabel: { en: "setup", nl: "eenmalig" },
  tier1Retainer: {
    en: "+ \u20ac65/month retainer (min. 12-month)",
    nl: "+ \u20ac65/maand retainer (min. 12 maanden)",
  },
  tier1Features: [
    { en: "Custom-designed restaurant website", nl: "Op maat ontworpen restaurantwebsite" },
    { en: "Fast, secure hosting included", nl: "Snelle, veilige hosting inbegrepen" },
    { en: "Reservation page and guest management", nl: "Reserveringspagina en gastenbeheer" },
    { en: "Cookie consent and privacy, fully handled", nl: "Cookieconsent en privacy, volledig geregeld" },
    { en: "Interactive digital menus", nl: "Interactieve digitale menukaarten" },
  ],

  tier2Title: { en: "Growing Restaurants", nl: "Groeiende Restaurants" },
  tier2Desc: {
    en: "The full ecosystem, plus quarterly optimization. We measure real guest data and improve your site every quarter.",
    nl: "Het volledige ecosysteem, plus kwartaaloptimalisatie. We meten echte gastdata en verbeteren je site elk kwartaal.",
  },
  tier2SetupLabel: { en: "setup", nl: "eenmalig" },
  tier2Retainer: {
    en: "+ \u20ac175/month (min. 12-month commit)",
    nl: "+ \u20ac175/maand (min. 12 maanden)",
  },
  tier2Features: [
    { en: "Full ecosystem, plus:", nl: "Volledig ecosysteem, plus:" },
    { en: "Live booking widget, floor plan, guest CRM", nl: "Live boekingswidget, plattegrond, gasten-CRM" },
    { en: "Quarterly optimization based on real data", nl: "Kwartaaloptimalisatie op basis van echte data" },
    { en: "Guest reviews integrated on your site", nl: "Gastreviews ge\u00efntegreerd op je site" },
    { en: "Already on Guestplan or Zenchef? We connect while you transition", nl: "Al op Guestplan of Zenchef? Wij koppelen terwijl je overstapt" },
  ],

  tier3Title: {
    en: "Multi-Location & Chains",
    nl: "Meerdere Locaties & Ketens",
  },
  tier3Desc: {
    en: "The full ecosystem across every venue. One dashboard, per-location search visibility, centralized control.",
    nl: "Het volledige ecosysteem voor al je vestigingen. E\u00e9n dashboard, zoekzichtbaarheid per locatie, centrale regie.",
  },
  tier3PriceLabel: { en: "Custom Pricing", nl: "Prijs op Maat" },
  tier3Retainer: {
    en: "Tailored to your portfolio",
    nl: "Afgestemd op je portfolio",
  },
  tier3Features: [
    { en: "Full ecosystem for every venue, plus:", nl: "Volledig ecosysteem voor elke vestiging, plus:" },
    { en: "Custom content management system", nl: "Op maat gemaakt contentmanagementsysteem" },
    { en: "Centralized reservations across all venues", nl: "Gecentraliseerde reserveringen voor alle vestigingen" },
    { en: "Enterprise-grade security", nl: "Enterprise-niveau beveiliging" },
    { en: "Per-location pages with local search visibility", nl: "Locatiepagina\u2019s met lokale zoekzichtbaarheid" },
  ],

  // --- Always Included strip ---
  alwaysIncludedHeading: {
    en: "The full ecosystem, always included",
    nl: "Het volledige ecosysteem, altijd inbegrepen",
  },
  alwaysIncludedItems: [
    { en: "Reservation management", nl: "Reserveringsbeheer" },
    { en: "Cookie consent & privacy", nl: "Cookieconsent & privacy" },
    { en: "Secure hosting", nl: "Veilige hosting" },
    { en: "Ongoing maintenance", nl: "Doorlopend onderhoud" },
    { en: "Quarterly search optimization", nl: "Kwartaalse zoekoptimalisatie" },
  ],

  // --- Sides & Extras ---
  addonsHeading: { en: "Sides & Extras", nl: "Bijgerechten & Extra\u2019s" },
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
      title: { en: "Translation", nl: "Vertaling" },
      price: { en: "\u20ac250 / language", nl: "\u20ac250 / taal" },
    },
  ],

  // --- Closing CTA ---
  closingHeading: {
    en: "Not sure which plan fits?",
    nl: "Niet zeker welk plan past?",
  },
  closingBody: {
    en: "Take our 2-minute assessment or just reach out. No pressure.",
    nl: "Doe onze 2-minuten assessment of neem gewoon contact op. Vrijblijvend.",
  },
  closingCtaPrimary: {
    en: "Start the conversation",
    nl: "Start het gesprek",
  },
  closingCtaSecondary: {
    en: "Take the Assessment",
    nl: "Doe de Assessment",
  },
};

// ---------------------------------------------------------------------------
// Tier detail pages -- shared structure consumed by TierDetailLayout
// ---------------------------------------------------------------------------

export const offerSmall = {
  backLabel: { en: "\u2190 Back to Menu", nl: "\u2190 Terug naar Menu" },
  heading: {
    en: "Small Restaurants & Cafes",
    nl: "Kleine Restaurants & Caf\u00e9s",
  },
  persona: {
    en: "You run a neighborhood bistro or cafe. You are tired of paying for 5 separate tools that do not talk to each other. We replace all of them.",
    nl: "Je runt een buurtbistro of caf\u00e9. Je bent het zat om te betalen voor 5 losse tools die niet met elkaar communiceren. Wij vervangen ze allemaal.",
  },

  // --- Package card ---
  packageHeading: {
    en: "What you get",
    nl: "Wat je krijgt",
  },
  features: [
    { en: "A custom-designed website for your restaurant", nl: "Een op maat ontworpen website voor jouw restaurant" },
    { en: "Fast, secure hosting with your own domain", nl: "Snelle, veilige hosting met je eigen domein" },
    { en: "Reservation page and guest management", nl: "Reserveringspagina en gastenbeheer" },
    { en: "Cookie consent and privacy compliance, fully handled", nl: "Cookieconsent en privacycompliance, volledig geregeld" },
    { en: "Interactive digital menus (no PDFs)", nl: "Interactieve digitale menukaarten (geen PDF\u2019s)" },
    { en: "Home, menu, about, contact, and more", nl: "Home, menu, over ons, contact en meer" },
    { en: "We handle all site and menu updates for you", nl: "Wij regelen alle site- en menu-updates voor je" },
    { en: "Website copy written to convert visitors into guests", nl: "Websiteteksten geschreven om bezoekers in gasten om te zetten" },
  ],

  // --- Pricing ---
  investmentLabel: { en: "Investment", nl: "Investering" },
  setupPrice: "\u20ac1,000",
  setupFeeLabel: { en: "one-time setup fee", nl: "eenmalige opstartkosten" },
  monthlyPrice: "+ \u20ac65",
  monthlyRetainerLabel: {
    en: "monthly retainer (min. 12 months)",
    nl: "maandelijks retainer (min. 12 maanden)",
  },
  ctaLabel: { en: "Start the conversation", nl: "Start het gesprek" },
  ctaLink: "/contact?tier=essential",

  // --- Retainer pills (compact, inside package card) ---
  retainerLabel: {
    en: "Your ecosystem runs on:",
    nl: "Je ecosysteem draait op:",
  },
  retainerPills: [
    { en: "Reservation management", nl: "Reserveringsbeheer" },
    { en: "Cookie consent & privacy", nl: "Cookieconsent & privacy" },
    { en: "Secure hosting", nl: "Veilige hosting" },
    { en: "Ongoing maintenance & updates", nl: "Doorlopend onderhoud & updates" },
  ],
  retainerValue: {
    en: "Tools worth \u20ac55\u2013\u20ac140/mo if purchased separately",
    nl: "Tools ter waarde van \u20ac55\u2013\u20ac140/mnd bij losse aanschaf",
  },

  // --- Differentiator: Express delivery ---
  differentiatorHeading: {
    en: "Express 24-Hour Delivery",
    nl: "Express 24-uur levering",
  },
  differentiatorBody: {
    en: "Need it faster? Our Express option delivers your full website in 24 hours. +\u20ac500 on your setup fee. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.",
    nl: "Sneller nodig? Onze Express-optie levert je volledige website in 24 uur. +\u20ac500 bovenop je opstartkosten. De 24 uur gaat in zodra we je materiaal en betaling ontvangen. Definitieve levering, geen herzieningsronde.",
  },
  differentiatorTimeline: {
    en: "Standard delivery: live within 1 week",
    nl: "Standaard levering: binnen 1 week live",
  },

  // --- Closing CTA ---
  closingHeading: {
    en: "One ecosystem, ready when you are.",
    nl: "E\u00e9n ecosysteem, klaar wanneer jij het bent.",
  },
  closingBody: {
    en: "Tell us about your restaurant. We handle the rest.",
    nl: "Vertel ons over je restaurant. Wij regelen de rest.",
  },
};

export const offerPerformance = {
  backLabel: { en: "\u2190 Back to Menu", nl: "\u2190 Terug naar Menu" },
  heading: { en: "Growing Restaurants", nl: "Groeiende Restaurants" },
  persona: {
    en: "You have a full-service restaurant generating real revenue. You need more than a website. You need an ecosystem that actively drives guests to your door.",
    nl: "Je hebt een volledig draaiend restaurant met echte omzet. Je hebt meer nodig dan een website. Je hebt een ecosysteem nodig dat actief gasten naar je deur brengt.",
  },

  // --- Package card ---
  packageHeading: { en: "Your ecosystem includes", nl: "Je ecosysteem bevat" },
  features: [
    { en: "Full ecosystem, plus:", nl: "Volledig ecosysteem, plus:" },
    { en: "Live booking widget, floor plan management, guest CRM, smart waitlist", nl: "Live boekingswidget, plattegrondbeheer, gasten-CRM, slimme wachtlijst" },
    { en: "Quarterly optimization based on real guest data", nl: "Kwartaaloptimalisatie op basis van echte gastdata" },
    { en: "Guest reviews integrated on your site", nl: "Gastreviews ge\u00efntegreerd op je site" },
    { en: "Already on Guestplan or Zenchef? We connect while you transition", nl: "Al op Guestplan of Zenchef? Wij koppelen terwijl je overstapt" },
  ],

  // --- Pricing ---
  investmentLabel: { en: "Initial Investment", nl: "Initi\u00eble Investering" },
  setupPrice: "\u20ac2,500",
  setupFeeLabel: {
    en: "custom setup build (3-4 week delivery)",
    nl: "op maat gebouwde setup (3-4 weken levertijd)",
  },
  monthlyPrice: "+ \u20ac175",
  monthlyLabel: { en: "monthly (12-mo commit)", nl: "maandelijks (12 maanden)" },
  ctaLabel: { en: "Start the conversation", nl: "Start het gesprek" },
  ctaLink: "/contact?tier=performance",

  // --- Retainer pills ---
  retainerLabel: {
    en: "Your ecosystem runs on:",
    nl: "Je ecosysteem draait op:",
  },
  retainerPills: [
    { en: "Full reservation system with guest CRM", nl: "Volledig reserveringssysteem met gasten-CRM" },
    { en: "Cookie consent & privacy", nl: "Cookieconsent & privacy" },
    { en: "Secure hosting", nl: "Veilige hosting" },
    { en: "Quarterly performance reviews", nl: "Kwartaal prestatiereviews" },
    { en: "Analytics and booking insights", nl: "Analytics en boekingsinzichten" },
    { en: "Ongoing maintenance & updates", nl: "Doorlopend onderhoud & updates" },
  ],
  retainerValue: {
    en: "Tools worth \u20ac145\u2013\u20ac270/mo if purchased separately",
    nl: "Tools ter waarde van \u20ac145\u2013\u20ac270/mnd bij losse aanschaf",
  },

  // --- Differentiator: Why 3-4 weeks ---
  differentiatorHeading: {
    en: "Why this plan takes 3-4 weeks",
    nl: "Waarom dit plan 3-4 weken duurt",
  },
  differentiatorSteps: [
    {
      title: { en: "Deep discovery", nl: "Diepgaande verkenning" },
      desc: {
        en: "We analyze your guest data, competitors, and booking flow before we design anything.",
        nl: "We analyseren je gastdata, concurrenten en boekingsflow voordat we iets ontwerpen.",
      },
    },
    {
      title: { en: "Data-driven design", nl: "Data-gedreven ontwerp" },
      desc: {
        en: "Every layout decision is backed by how your guests actually browse and book.",
        nl: "Elke layoutkeuze is onderbouwd door hoe je gasten daadwerkelijk browsen en boeken.",
      },
    },
    {
      title: { en: "Multiple revision rounds", nl: "Meerdere herzieningsrondes" },
      desc: {
        en: "We refine until every detail is right. No compromises, no rushing.",
        nl: "We verfijnen tot elk detail klopt. Geen compromissen, geen haast.",
      },
    },
    {
      title: { en: "Quarterly optimization loop", nl: "Kwartaaloptimalisatiecyclus" },
      desc: {
        en: "After launch, we review performance data every quarter and improve what matters most.",
        nl: "Na de lancering analyseren we elk kwartaal de prestatiedata en verbeteren we wat het meest telt.",
      },
    },
  ],

  // --- Closing CTA ---
  closingHeading: {
    en: "One ecosystem, built to grow with you.",
    nl: "E\u00e9n ecosysteem, gebouwd om met je mee te groeien.",
  },
  closingBody: {
    en: "Tell us about your restaurant. We will show you what the data says.",
    nl: "Vertel ons over je restaurant. Wij laten je zien wat de data zegt.",
  },
};

export const offerMulti = {
  backLabel: { en: "\u2190 Back to Menu", nl: "\u2190 Terug naar Menu" },
  heading: {
    en: "Multi-Location & Chains",
    nl: "Meerdere Locaties & Ketens",
  },
  persona: {
    en: "You operate multiple locations. Every venue needs its own presence, but your team needs one dashboard to manage them all.",
    nl: "Je hebt meerdere vestigingen. Elke vestiging heeft een eigen aanwezigheid nodig, maar je team heeft \u00e9\u00e9n dashboard nodig om ze allemaal te beheren.",
  },

  // --- Webflow badge ---
  webflowBadgeAlt: { en: "Webflow Certified Expert", nl: "Webflow Gecertificeerd Expert" },
  webflowLabel: {
    en: "Built on Webflow by Certified Experts",
    nl: "Gebouwd op Webflow door gecertificeerde experts",
  },

  // --- Package card ---
  packageHeading: { en: "Your ecosystem includes", nl: "Je ecosysteem bevat" },
  features: [
    { en: "Full ecosystem for every venue, plus:", nl: "Volledig ecosysteem voor elke vestiging, plus:" },
    { en: "Custom content management system for your portfolio", nl: "Op maat gemaakt contentmanagementsysteem voor je portfolio" },
    { en: "Centralized reservations across all venues", nl: "Gecentraliseerde reserveringen voor alle vestigingen" },
    { en: "Enterprise-grade security and encryption", nl: "Enterprise-niveau beveiliging en encryptie" },
    { en: "Per-location pages with local search visibility", nl: "Locatiepagina\u2019s met lokale zoekzichtbaarheid" },
    { en: "Smart navigation so guests find the right location", nl: "Slimme navigatie zodat gasten de juiste locatie vinden" },
  ],

  // --- Pricing ---
  investmentLabel: { en: "Initial Investment", nl: "Initi\u00eble Investering" },
  setupPrice: null, // custom
  customLabel: { en: "Custom", nl: "Op Maat" },
  tailoredLabel: { en: "Tailored to your portfolio", nl: "Afgestemd op je portfolio" },
  bespokeLabel: { en: "Bespoke Timeline", nl: "Maatwerk Planning" },
  bespokeDesc: { en: "scoped post-discovery", nl: "afgestemd na verkenning" },
  ctaLabel: { en: "Start the conversation", nl: "Start het gesprek" },
  ctaLink: "/contact?tier=enterprise",

  // --- Retainer pills ---
  retainerLabel: {
    en: "Your ecosystem runs on:",
    nl: "Je ecosysteem draait op:",
  },
  retainerPills: [
    { en: "Reservations across all locations", nl: "Reserveringen voor alle locaties" },
    { en: "Cookie consent & privacy for every venue", nl: "Cookieconsent & privacy voor elke vestiging" },
    { en: "Scalable hosting infrastructure", nl: "Schaalbare hosting-infrastructuur" },
    { en: "Per-location analytics", nl: "Analytics per locatie" },
    { en: "Quarterly optimization across all venues", nl: "Kwartaaloptimalisatie voor alle vestigingen" },
    { en: "Ongoing maintenance & updates", nl: "Doorlopend onderhoud & updates" },
  ],
  retainerValue: {
    en: "Tools worth \u20ac100+/mo per location if purchased separately",
    nl: "Tools ter waarde van \u20ac100+/mnd per locatie bij losse aanschaf",
  },

  // --- Differentiator: Scalability narrative ---
  differentiatorHeading: {
    en: "Scalability without the bloat",
    nl: "Schaalbaarheid zonder ballast",
  },
  differentiatorBody: {
    en: "When you expand from 5 to 50 locations, your infrastructure shouldn't break. The Enterprise tier brings a centralized system, allowing your marketing team to control global brand messaging from a single CMS, while maintaining local search visibility for every individual venue address. Say goodbye to the patchwork of disconnected tools you've been using.",
    nl: "Wanneer je groeit van 5 naar 50 locaties, mag je infrastructuur niet bezwijken. Het Enterprise-pakket biedt een gecentraliseerd systeem waarmee je marketingteam de merkboodschap vanuit \u00e9\u00e9n CMS beheert, terwijl elke vestiging lokaal vindbaar blijft. Geen losse tools meer die niet met elkaar communiceren.",
  },
  differentiatorPoints: [
    { en: "One CMS for all locations", nl: "E\u00e9n CMS voor alle locaties" },
    { en: "Per-venue local SEO and search presence", nl: "Lokale SEO en zoekzichtbaarheid per vestiging" },
    { en: "Network-wide analytics dashboard", nl: "Netwerkbreed analytics-dashboard" },
    { en: "Add new locations without rebuilding", nl: "Voeg nieuwe locaties toe zonder opnieuw te bouwen" },
  ],

  // --- Closing CTA ---
  closingHeading: {
    en: "One ecosystem, every venue.",
    nl: "E\u00e9n ecosysteem, elke vestiging.",
  },
  closingBody: {
    en: "Tell us how many locations you are planning for. We will map the platform.",
    nl: "Vertel ons voor hoeveel locaties je plant. Wij stippelen het platform uit.",
  },
};


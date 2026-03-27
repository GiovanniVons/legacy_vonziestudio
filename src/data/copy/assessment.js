/**
 * Restaurant Assessment page copy.
 *
 * Pattern: { en: "English", nl: "Dutch" }
 */

export const assessmentSeo = {
  title: {
    en: "Restaurant Website Assessment | Vonzie Studio",
    nl: "Restaurant website-assessment | Vonzie Studio",
  },
  description: {
    en: "Find out which website package fits your restaurant. Takes 60 seconds.",
    nl: "Ontdek welk websitepakket bij jouw restaurant past. Duurt 60 seconden.",
  },
};

export const assessmentVenueOptions = [
  { label: { en: "Cafe / Lunchroom / Bakery", nl: "Caf\u00e9 / lunchroom / bakkerij" }, value: "cafe", weight: { small: 1, performance: 0, enterprise: 0 } },
  { label: { en: "Casual Dining / Bistro", nl: "Casual dining / bistro" }, value: "casual-dining", weight: { small: 1, performance: 1, enterprise: 0 } },
  { label: { en: "Fine Dining", nl: "Fine dining" }, value: "fine-dining", weight: { small: 0, performance: 2, enterprise: 0 } },
  { label: { en: "Fast Casual / Takeaway-focused", nl: "Fast casual / afhaal" }, value: "fast-casual", weight: { small: 1, performance: 0, enterprise: 0 } },
  { label: { en: "Bar / Lounge", nl: "Bar / lounge" }, value: "bar-lounge", weight: { small: 1, performance: 1, enterprise: 0 } },
];

export const assessmentLocationOptions = [
  { label: { en: "1 location", nl: "1 locatie" }, weight: { small: 3, performance: 1, enterprise: 0 } },
  { label: { en: "2 - 4 locations", nl: "2 - 4 locaties" }, weight: { small: 0, performance: 3, enterprise: 1 } },
  { label: { en: "5+ locations", nl: "5+ locaties" }, weight: { small: 0, performance: 0, enterprise: 3 } },
];

export const assessmentEssentials = [
  {
    id: "online-menu",
    label: { en: "A dynamic online menu (not a PDF)", nl: "Een dynamische online menukaart (geen PDF)" },
    solution: { en: "Digital Menus", nl: "Digitale menukaarten" },
    solutionDesc: { en: "Structured, searchable, instant updates.", nl: "Gestructureerd, doorzoekbaar, direct bij te werken." },
  },
  {
    id: "cookie-consent",
    label: { en: "Cookie consent & privacy compliance", nl: "Cookietoestemming & privacycompliance" },
    solution: { en: "Vonzie Nexus", nl: "Vonzie Nexus" },
    solutionDesc: { en: "Automated GDPR compliance from day one.", nl: "Geautomatiseerde AVG-compliance vanaf dag \u00e9\u00e9n." },
  },
  {
    id: "reservations",
    label: { en: "Online reservation system", nl: "Online reserveringssysteem" },
    solution: { en: "Vonzie ReMesa", nl: "Vonzie ReMesa" },
    solutionDesc: { en: "Zero per-cover fees. Built for restaurants.", nl: "Geen kosten per couvert. Gebouwd voor restaurants." },
  },
  {
    id: "mobile-optimized",
    label: { en: "Mobile-optimized design", nl: "Mobiel geoptimaliseerd design" },
    solution: { en: "Mobile-first design", nl: "Mobile-first design" },
    solutionDesc: { en: "Looks great on every screen.", nl: "Ziet er goed uit op elk scherm." },
  },
  {
    id: "fast-loading",
    label: { en: "Fast loading speed (under 3 seconds)", nl: "Snelle laadtijd (onder 3 seconden)" },
    solution: { en: "Fast hosting", nl: "Snelle hosting" },
    solutionDesc: { en: "Your site loads in under a second.", nl: "Je site laadt in minder dan een seconde." },
  },
];

export const assessmentGoalOptions = [
  {
    label: { en: "I want a great-looking website with my menu and a way for guests to book.", nl: "Ik wil een mooie website met mijn menukaart en een manier voor gasten om te reserveren." },
    weight: { small: 3, performance: 0, enterprise: 0 },
  },
  {
    label: { en: "I want to grow reservations, track what's working, and convert more visitors into guests.", nl: "Ik wil meer reserveringen, inzicht in wat werkt en meer bezoekers omzetten in gasten." },
    weight: { small: 0, performance: 3, enterprise: 1 },
  },
  {
    label: { en: "I operate multiple locations and need a system that scales with my brand.", nl: "Ik heb meerdere locaties en heb een systeem nodig dat meeschaalt met mijn merk." },
    weight: { small: 0, performance: 1, enterprise: 3 },
  },
];

export const assessmentTimelineOptions = [
  { label: { en: "As soon as possible", nl: "Zo snel mogelijk" }, weight: { small: 3, performance: 0, enterprise: 0 } },
  { label: { en: "I have time for a custom build (~4 weeks)", nl: "Ik heb tijd voor een maatwerk-build (~4 weken)" }, weight: { small: 0, performance: 3, enterprise: 1 } },
  { label: { en: "This is a long-term enterprise project.", nl: "Dit is een langlopend enterprise-project." }, weight: { small: 0, performance: 0, enterprise: 3 } },
];

export const assessmentAddons = [
  {
    id: "express",
    title: { en: "Express 24-Hour Delivery", nl: "Express 24-uur levering" },
    desc: { en: "Your Tier 1 website delivered within 24 hours. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.", nl: "Je Tier 1-website geleverd binnen 24 uur. De 24-uurklok start zodra wij je bestanden en betaling ontvangen. Definitieve oplevering, geen revisieronde." },
    price: "\u20ac500",
    tierRestriction: "essential",
  },
  {
    id: "creative",
    title: { en: "Web Experience Upgrade", nl: "Web experience-upgrade" },
    desc: { en: "ALL-OUT interactive website experience.", nl: "ALL-OUT interactieve website-ervaring." },
    price: "\u20ac5,000",
  },
  {
    id: "copywriting",
    title: { en: "Professional Copywriting", nl: "Professioneel copywriting" },
    desc: { en: "Done by a professional copywriter.", nl: "Verzorgd door een professionele copywriter." },
    price: "\u20ac200 / page",
  },
  {
    id: "branding",
    title: { en: "Full Branding Package", nl: "Compleet brandingpakket" },
    desc: { en: "Visual identity system for consistency including logo.", nl: "Visueel identiteitssysteem voor consistentie, inclusief logo." },
    price: "\u20ac1,000",
  },
  {
    id: "translation",
    title: { en: "Geolocation Translation", nl: "Geolocatievertaling" },
    desc: { en: "Up to 3 languages translated, served based on visitor location.", nl: "Tot 3 talen vertaald, aangeboden op basis van de locatie van de bezoeker." },
    price: "\u20ac500 + \u20ac45/mo",
  },
];

export const assessmentUI = {
  stepOf: { en: "Step", nl: "Stap" },
  of: { en: "of", nl: "van" },
  optional: { en: "(Optional)", nl: "(optioneel)" },
  back: { en: "Back", nl: "Terug" },
  continue: { en: "Continue", nl: "Doorgaan" },
  compileResults: { en: "Compile Results", nl: "Resultaten samenstellen" },
  venueHeading: { en: "What type of establishment do you run?", nl: "Wat voor type horecazaak heb je?" },
  locationHeading: { en: "How many locations do you currently operate?", nl: "Hoeveel locaties heb je momenteel?" },
  essentialsHeading: { en: "Which of these does your restaurant need?", nl: "Welke hiervan heeft jouw restaurant nodig?" },
  essentialsSubheading: { en: "Select everything you'd like included in your new website.", nl: "Selecteer alles wat je in je nieuwe website wilt." },
  goalHeading: { en: "What is the primary goal of your new website?", nl: "Wat is het belangrijkste doel van je nieuwe website?" },
  timelineHeading: { en: "How quickly do you need to go live?", nl: "Hoe snel moet je live?" },
  addonsHeading: { en: "Select Add-on Services", nl: "Selecteer add-on services" },
  addonsSubheading: { en: "Enhance your architecture with specialized components.", nl: "Versterk je architectuur met gespecialiseerde componenten." },
  assessmentComplete: { en: "ASSESSMENT COMPLETE", nl: "ANALYSE AFGEROND" },
  recommendHeading: { en: "Based on your answers, we recommend:", nl: "Op basis van jouw antwoorden raden wij aan:" },
  roiMicrocopy: {
    en: "If your website brings in just 3 extra guests per week at \u20ac30 average, that's \u20ac4,680/year, a 468% return on your \u20ac1,000 investment.",
    nl: "Als je website slechts 3 extra gasten per week binnenhaalt met een gemiddelde van \u20ac30, is dat \u20ac4.680/jaar, een rendement van 468% op je investering van \u20ac1.000.",
  },
  featuresNeeded: {
    en: (count) => `${count} feature${count !== 1 ? "s" : ""} you need, all included`,
    nl: (count) => `${count} functie${count !== 1 ? "s" : ""} die je nodig hebt, allemaal inbegrepen`,
  },
  included: { en: "Included:", nl: "Inbegrepen:" },
  allEssentialsCovered: { en: "All essentials covered", nl: "Alle basisbehoeften gedekt" },
  allEssentialsDesc: { en: "Your current setup covers all essentials. Here's how we'll elevate it further.", nl: "Je huidige opzet dekt alle basisbehoeften. Zo tillen wij het naar een hoger niveau." },
  includedAddons: { en: "Included Add-ons:", nl: "Inclusief add-ons:" },
  whatHappensNext: { en: "Fill in your restaurant details on the next page. We handle everything from there.", nl: "Vul je restaurantgegevens in op de volgende pagina. Wij regelen de rest." },
  getStarted: { en: "Get Started", nl: "Aan de slag" },
  recalculate: { en: "Re-Calculate", nl: "Opnieuw berekenen" },
  tierRestrictionNote: { en: "* Only relevant for Tier 02 and above", nl: "* Alleen relevant voor Tier 02 en hoger" },
};

export const assessmentResults = {
  tier1: {
    title: { en: "Tier 1: Essential", nl: "Tier 1: Essential" },
    sub: { en: "\u20ac1,000 setup + \u20ac65/mo. Delivered in 1 week.", nl: "\u20ac1.000 opzet + \u20ac65/mnd. Geleverd binnen 1 week." },
  },
  tier2: {
    title: { en: "Tier 2: Performance", nl: "Tier 2: Performance" },
    sub: { en: "\u20ac2,500 setup + \u20ac175/mo. Delivered in 4 weeks.", nl: "\u20ac2.500 opzet + \u20ac175/mnd. Geleverd binnen 4 weken." },
  },
  tier3: {
    title: { en: "Tier 3: Enterprise & Chains", nl: "Tier 3: Enterprise & ketens" },
    sub: { en: "Custom platform architecture", nl: "Op maat gemaakte platformarchitectuur" },
  },
};

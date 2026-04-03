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
    en: "Find out which plan from our menu fits your restaurant. Takes 60 seconds.",
    nl: "Ontdek welk plan van ons menu bij jouw restaurant past. Duurt 60 seconden.",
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

export const assessmentFrustrations = [
  {
    id: "no-website",
    label: { en: "I do not have a website yet", nl: "Ik heb nog geen website" },
    weight: { small: 1, performance: 0, enterprise: 0 },
  },
  {
    id: "outdated-design",
    label: { en: "My website looks outdated or generic", nl: "Mijn website ziet er verouderd of generiek uit" },
    weight: { small: 0, performance: 1, enterprise: 0 },
  },
  {
    id: "too-many-tools",
    label: { en: "I am paying for too many separate tools", nl: "Ik betaal voor te veel losse tools" },
    weight: { small: 0, performance: 1, enterprise: 0 },
  },
  {
    id: "menu-updates",
    label: { en: "I can not update my own menu easily", nl: "Ik kan mijn menukaart niet makkelijk aanpassen" },
    weight: { small: 1, performance: 0, enterprise: 0 },
  },
  {
    id: "reservation-fees",
    label: { en: "My reservation system charges per cover", nl: "Mijn reserveringssysteem rekent per couvert" },
    weight: { small: 0, performance: 1, enterprise: 0 },
  },
  {
    id: "no-visibility",
    label: { en: "I have no idea how guests find me online", nl: "Ik heb geen idee hoe gasten mij online vinden" },
    weight: { small: 0, performance: 1, enterprise: 0 },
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
    id: "branding",
    title: { en: "Full Branding Package", nl: "Compleet brandingpakket" },
    desc: { en: "Visual identity system for consistency including logo.", nl: "Visueel identiteitssysteem voor consistentie, inclusief logo." },
    price: "\u20ac1,000",
  },
  {
    id: "translation",
    title: { en: "Translation", nl: "Vertaling" },
    desc: { en: "Your website translated into an additional language.", nl: "Je website vertaald in een extra taal." },
    price: { en: "\u20ac250 / language", nl: "\u20ac250 / taal" },
  },
];

export const assessmentUI = {
  stepOf: { en: "Step", nl: "Stap" },
  of: { en: "of", nl: "van" },
  optional: { en: "(Optional)", nl: "(optioneel)" },
  back: { en: "Back", nl: "Terug" },
  continue: { en: "Continue", nl: "Doorgaan" },
  compileResults: { en: "See Your Match", nl: "Bekijk je match" },
  venueHeading: { en: "What type of establishment do you run?", nl: "Wat voor type horecazaak heb je?" },
  locationHeading: { en: "How many locations do you currently operate?", nl: "Hoeveel locaties heb je momenteel?" },
  frustrationHeading: { en: "What frustrates you most about your current online setup?", nl: "Wat frustreert je het meest aan je huidige online opzet?" },
  frustrationSubheading: { en: "Select everything that applies.", nl: "Selecteer alles dat van toepassing is." },
  goalHeading: { en: "What is the primary goal of your new website?", nl: "Wat is het belangrijkste doel van je nieuwe website?" },
  timelineHeading: { en: "How quickly do you need to go live?", nl: "Hoe snel moet je live?" },
  addonsHeading: { en: "Sides & Extras", nl: "Bijgerechten & Extra\u2019s" },
  addonsSubheading: { en: "Add something extra to your plan.", nl: "Voeg iets extra\u2019s toe aan je bestelling." },
  assessmentComplete: { en: "YOUR MATCH IS READY", nl: "JE MATCH IS KLAAR" },
  recommendHeading: { en: "Based on your answers, we recommend:", nl: "Op basis van jouw antwoorden raden wij aan:" },
  roiMicrocopy: {
    en: "If your website brings in just 3 extra guests per week at \u20ac30 average, that's \u20ac4,680/year, a 468% return on your \u20ac1,000 investment.",
    nl: "Als je website slechts 3 extra gasten per week binnenhaalt met een gemiddelde van \u20ac30, is dat \u20ac4.680/jaar, een rendement van 468% op je investering van \u20ac1.000.",
  },
  includedAddons: { en: "Included extras:", nl: "Inclusief extra\u2019s:" },
  whatHappensNext: { en: "Fill in your restaurant details on the next page. We handle the rest.", nl: "Vul je restaurantgegevens in op de volgende pagina. Wij regelen de rest." },
  getStarted: { en: "Continue to contact", nl: "Ga naar contact" },
  recalculate: { en: "Start Over", nl: "Opnieuw beginnen" },
  tierRestrictionNote: { en: "* Only available for Tier 2 and above", nl: "* Alleen beschikbaar voor Tier 2 en hoger" },
};

export const assessmentResults = {
  tier1: {
    title: { en: "Tier 1: Essential", nl: "Tier 1: Essential" },
    sub: { en: "\u20ac1,000 setup + \u20ac65/mo. Delivered in 1 week.", nl: "\u20ac1.000 opzet + \u20ac65/mnd. Geleverd binnen 1 week." },
  },
  tier2: {
    title: { en: "Tier 2: Growing Restaurants", nl: "Tier 2: Groeiende Restaurants" },
    sub: { en: "\u20ac2,500 setup + \u20ac175/mo. Delivered in 4 weeks.", nl: "\u20ac2.500 opzet + \u20ac175/mnd. Geleverd binnen 4 weken." },
  },
  tier3: {
    title: { en: "Tier 3: Enterprise & Chains", nl: "Tier 3: Enterprise & ketens" },
    sub: { en: "Custom ecosystem, tailored to your portfolio", nl: "Op maat gemaakt ecosysteem, afgestemd op je portfolio" },
  },
};

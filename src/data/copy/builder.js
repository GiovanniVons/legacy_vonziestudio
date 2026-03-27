/**
 * Project Builder page copy.
 *
 * Pattern: { en: "English", nl: "Dutch" }
 */

export const builderSeo = {
  title: {
    en: "Project Builder | Vonzie Studio",
    nl: "Projectconfigurator | Vonzie Studio",
  },
  description: {
    en: "Answer a few questions to find the right website package for your restaurant. Get matched with the perfect tier in under 2 minutes.",
    nl: "Beantwoord een paar vragen om het juiste websitepakket voor je restaurant te vinden. Binnen 2 minuten gekoppeld aan het perfecte pakket.",
  },
};

export const builderQuestions = [
  {
    id: 1,
    title: {
      en: "How many locations do you currently operate?",
      nl: "Hoeveel locaties heb je momenteel?",
    },
    options: [
      { label: { en: "1 location", nl: "1 locatie" }, weight: { small: 3, performance: 1, enterprise: 0 } },
      { label: { en: "2 - 4 locations", nl: "2 - 4 locaties" }, weight: { small: 0, performance: 3, enterprise: 1 } },
      { label: { en: "5+ locations", nl: "5+ locaties" }, weight: { small: 0, performance: 0, enterprise: 3 } },
    ],
  },
  {
    id: 2,
    title: {
      en: "What is the primary goal of your new website?",
      nl: "Wat is het belangrijkste doel van je nieuwe website?",
    },
    options: [
      { label: { en: "A beautiful, fast menu and basic booking setup.", nl: "Een mooie, snelle menukaart en eenvoudige reserveringsopzet." }, weight: { small: 3, performance: 0, enterprise: 0 } },
      { label: { en: "Advanced booking flows, data tracking, and high conversions.", nl: "Geavanceerde reserveringsflows, data-tracking en hoge conversies." }, weight: { small: 0, performance: 3, enterprise: 1 } },
      { label: { en: "A scalable system across multiple locations.", nl: "Een schaalbaar systeem voor meerdere locaties." }, weight: { small: 0, performance: 1, enterprise: 3 } },
    ],
  },
  {
    id: 3,
    title: {
      en: "How quickly do you need to go live?",
      nl: "Hoe snel moet je live?",
    },
    options: [
      { label: { en: "As soon as possible", nl: "Zo snel mogelijk" }, weight: { small: 3, performance: 0, enterprise: 0 } },
      { label: { en: "I have time for a custom build (~4 weeks)", nl: "Ik heb tijd voor een maatwerk-build (~4 weken)" }, weight: { small: 0, performance: 3, enterprise: 1 } },
      { label: { en: "This is a long-term enterprise project.", nl: "Dit is een langlopend enterprise-project." }, weight: { small: 0, performance: 0, enterprise: 3 } },
    ],
  },
];

export const builderAddons = [
  {
    id: "express",
    title: { en: "Express 24-Hour Delivery", nl: "Express 24-uur levering" },
    desc: {
      en: "Your Tier 1 website delivered within 24 hours. The 24-hour clock starts once we receive your assets and payment. Final delivery, no revision round.",
      nl: "Je Tier 1-website geleverd binnen 24 uur. De 24-uurklok start zodra wij je bestanden en betaling ontvangen. Definitieve oplevering, geen revisieronde.",
    },
    price: "\u20ac500",
    tierRestriction: "essential",
  },
  {
    id: "creative",
    title: { en: "Web Experience Upgrade", nl: "Web experience-upgrade" },
    desc: {
      en: "ALL-OUT interactive website experience.",
      nl: "ALL-OUT interactieve website-ervaring.",
    },
    price: "\u20ac5,000",
  },
  {
    id: "copywriting",
    title: { en: "Professional Copywriting", nl: "Professioneel copywriting" },
    desc: {
      en: "Done by a professional copywriter.",
      nl: "Verzorgd door een professionele copywriter.",
    },
    price: "\u20ac200 / page",
  },
  {
    id: "branding",
    title: { en: "Full Branding Package", nl: "Compleet brandingpakket" },
    desc: {
      en: "Visual identity system for consistency including logo.",
      nl: "Visueel identiteitssysteem voor consistentie, inclusief logo.",
    },
    price: "\u20ac1,000",
  },
  {
    id: "translation",
    title: { en: "Geolocation Translation", nl: "Geolocatievertaling" },
    desc: {
      en: "Up to 3 languages translated, served based on visitor location.",
      nl: "Tot 3 talen vertaald, aangeboden op basis van de locatie van de bezoeker.",
    },
    price: "\u20ac500 + \u20ac45/mo",
  },
];

export const builderUI = {
  stepOf: { en: "Step", nl: "Stap" },
  of: { en: "of", nl: "van" },
  optional: { en: "(Optional)", nl: "(optioneel)" },
  addonsHeading: {
    en: "Select Add-on Services (One-time fees)",
    nl: "Selecteer add-on services (eenmalige kosten)",
  },
  addonsSubheading: {
    en: "Enhance your architecture with specialized components.",
    nl: "Versterk je architectuur met gespecialiseerde componenten.",
  },
  compileResults: { en: "Compile Results", nl: "Resultaten samenstellen" },
  diagnosticComplete: { en: "DIAGNOSTIC COMPLETE", nl: "DIAGNOSE AFGEROND" },
  recommendHeading: {
    en: "Based on your parameters, we recommend:",
    nl: "Op basis van jouw parameters raden wij aan:",
  },
  includedAddons: { en: "Included Add-ons:", nl: "Inclusief add-ons:" },
  proceedButton: { en: "Proceed to Application", nl: "Ga naar de aanvraag" },
  recalculate: { en: "Re-Calculate", nl: "Opnieuw berekenen" },
  tierRestrictionNote: {
    en: "* Only relevant for Tier 02 and above",
    nl: "* Alleen relevant voor Tier 02 en hoger",
  },
};

export const builderResults = {
  tier1: {
    title: { en: "Tier 1: Small Restaurants & Cafes", nl: "Tier 1: Kleine restaurants & caf\u00e9s" },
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

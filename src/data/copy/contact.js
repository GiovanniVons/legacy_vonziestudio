/**
 * Contact page copy -- form labels, addon definitions, gap definitions,
 * venue labels, tier labels, validation messages, SEO, and all
 * hardcoded strings for both standalone (ads) and default layouts.
 *
 * Pattern: { en: "English", nl: "Dutch" }
 */

// --- SEO ---
export const contactSeo = {
  standalone: {
    title: {
      en: "Contact | Vonzie Studio",
      nl: "Contact | Vonzie Studio",
    },
    description: {
      en: "Fill in your restaurant details and we'll get started on your new website.",
      nl: "Vul je restaurantgegevens in en wij gaan aan de slag met je nieuwe website.",
    },
  },
  default: {
    title: {
      en: "Contact | Vonzie Studio",
      nl: "Contact | Vonzie Studio",
    },
    description: {
      en: "Ready to get started on your restaurant's new website? Get in touch with Vonzie Studio.",
      nl: "Klaar om te beginnen aan de nieuwe website van je restaurant? Neem contact op met Vonzie Studio.",
    },
  },
};

// --- Addon Definitions ---
export const addonDefinitions = [
  {
    id: "express",
    title: {
      en: "Express 24-Hour Delivery",
      nl: "Express 24-uurslevering",
    },
    desc: {
      en: "Tier 1 only. Site delivered in 24 hours.",
      nl: "Alleen Tier 1. Website geleverd binnen 24 uur.",
    },
    price: "\u20ac500",
  },
  {
    id: "creative",
    title: {
      en: "Web Experience Upgrade",
      nl: "Web Experience Upgrade",
    },
    desc: {
      en: "ALL-OUT interactive website experience.",
      nl: "De ultieme interactieve website-ervaring.",
    },
    price: "\u20ac5,000",
  },
  {
    id: "copywriting",
    title: {
      en: "Professional Copywriting",
      nl: "Professionele Copywriting",
    },
    desc: {
      en: "Done by a professional copywriter.",
      nl: "Geschreven door een professionele copywriter.",
    },
    price: {
      en: "\u20ac200 / page",
      nl: "\u20ac200 / pagina",
    },
  },
  {
    id: "branding",
    title: {
      en: "Full Branding Package",
      nl: "Volledig Brandingpakket",
    },
    desc: {
      en: "Visual identity system for consistency including logo.",
      nl: "Visueel identiteitssysteem voor consistentie inclusief logo.",
    },
    price: "\u20ac1,000",
  },
  {
    id: "translation",
    title: {
      en: "Geolocation Translation",
      nl: "Geolocatie Vertaling",
    },
    desc: {
      en: "Up to 3 languages translated, served based on visitor location.",
      nl: "Tot 3 talen vertaald, geserveerd op basis van bezoekerslocatie.",
    },
    price: {
      en: "\u20ac500 + \u20ac45/mo",
      nl: "\u20ac500 + \u20ac45/mnd",
    },
  },
];

// --- Gap Definitions ---
export const gapDefinitions = {
  "online-menu": {
    label: {
      en: "Dynamic Online Menu",
      nl: "Dynamisch Online Menu",
    },
    solution: {
      en: "Digital Menus",
      nl: "Digitale Menu's",
    },
  },
  "cookie-consent": {
    label: {
      en: "Cookie Consent & Privacy",
      nl: "Cookieconsent & Privacy",
    },
    solution: {
      en: "Vonzie Nexus",
      nl: "Vonzie Nexus",
    },
  },
  reservations: {
    label: {
      en: "Online Reservations",
      nl: "Online Reserveringen",
    },
    solution: {
      en: "Vonzie ReMesa",
      nl: "Vonzie ReMesa",
    },
  },
  "mobile-optimized": {
    label: {
      en: "Mobile-Optimized Design",
      nl: "Mobiel-geoptimaliseerd Design",
    },
    solution: {
      en: "Mobile-first architecture",
      nl: "Mobile-first architectuur",
    },
  },
  "fast-loading": {
    label: {
      en: "Fast Loading Speed",
      nl: "Snelle Laadtijd",
    },
    solution: {
      en: "Enterprise CDN",
      nl: "Enterprise CDN",
    },
  },
};

// --- Venue Labels ---
export const venueLabels = {
  cafe: {
    en: "Cafe / Lunchroom / Bakery",
    nl: "Caf\u00e9 / Lunchroom / Bakkerij",
  },
  "casual-dining": {
    en: "Casual Dining / Bistro",
    nl: "Casual Dining / Bistro",
  },
  "fine-dining": {
    en: "Fine Dining",
    nl: "Fine Dining",
  },
  "fast-casual": {
    en: "Fast Casual / Takeaway",
    nl: "Fast Casual / Afhaal",
  },
  "bar-lounge": {
    en: "Bar / Lounge",
    nl: "Bar / Lounge",
  },
};

// --- Tier Labels ---
export const tierLabels = {
  essential: {
    label: {
      en: "Tier 1: Essential",
      nl: "Tier 1: Essential",
    },
    subtext: {
      en: "\u20ac1,000 setup + \u20ac65/mo",
      nl: "\u20ac1.000 eenmalig + \u20ac65/mnd",
    },
  },
  performance: {
    label: {
      en: "Tier 2: Performance",
      nl: "Tier 2: Performance",
    },
    subtext: {
      en: "\u20ac2,500 setup + \u20ac175/mo",
      nl: "\u20ac2.500 eenmalig + \u20ac175/mnd",
    },
  },
  enterprise: {
    label: {
      en: "Tier 3: Enterprise",
      nl: "Tier 3: Enterprise",
    },
    subtext: {
      en: "Custom Pricing",
      nl: "Prijs op maat",
    },
  },
};

// --- Tier Selector (for organic form) ---
export const tierSelector = [
  {
    value: "essential",
    label: { en: "Tier 1: Essential", nl: "Tier 1: Essential" },
    subtext: { en: "\u20ac1,000 setup + \u20ac65/mo", nl: "\u20ac1.000 eenmalig + \u20ac65/mnd" },
  },
  {
    value: "performance",
    label: { en: "Tier 2: Performance", nl: "Tier 2: Performance" },
    subtext: { en: "\u20ac2,500 setup + \u20ac175/mo", nl: "\u20ac2.500 eenmalig + \u20ac175/mnd" },
  },
  {
    value: "enterprise",
    label: { en: "Tier 3: Enterprise", nl: "Tier 3: Enterprise" },
    subtext: { en: "Custom Pricing", nl: "Prijs op maat" },
  },
];

// --- Form Labels ---
export const formLabels = {
  yourPlan: { en: "YOUR PLAN", nl: "JOUW PAKKET" },
  venueType: { en: "VENUE TYPE", nl: "TYPE ZAAK" },
  featuresYouNeed: { en: "FEATURES YOU NEED", nl: "FUNCTIES DIE JE NODIG HEBT" },
  included: { en: "included", nl: "inbegrepen" },
  requestedAddons: { en: "REQUESTED ADD-ONS", nl: "GEVRAAGDE ADD-ONS" },
  restaurantName: { en: "RESTAURANT NAME", nl: "RESTAURANTNAAM" },
  yourName: { en: "YOUR NAME", nl: "JOUW NAAM" },
  emailAddress: { en: "EMAIL ADDRESS", nl: "E-MAILADRES" },
  anythingElse: { en: "ANYTHING ELSE?", nl: "NOG IETS?" },
  projectSummary: { en: "PROJECT SUMMARY", nl: "PROJECTOMSCHRIJVING" },
  yourEstimate: { en: "YOUR ESTIMATE", nl: "JOUW SCHATTING" },
  package: { en: "Package", nl: "Pakket" },
  estimatedSetup: { en: "Estimated Setup", nl: "Geschatte Eenmalige Kosten" },
  monthlyRetainer: { en: "Monthly Retainer", nl: "Maandelijks Retainer" },
};

// --- Placeholders ---
export const formPlaceholders = {
  restaurantName: {
    en: "e.g. The French Laundry",
    nl: "bijv. Restaurant De Kas",
  },
  contactName: {
    en: "John Doe",
    nl: "Jan Jansen",
  },
  email: {
    en: "john@restaurant.com",
    nl: "jan@restaurant.nl",
  },
  anythingElse: {
    en: "Anything else we should know? (optional)",
    nl: "Is er nog iets dat we moeten weten? (niet verplicht)",
  },
  projectSummary: {
    en: "Tell us about your restaurant and what you're looking for...",
    nl: "Vertel ons over je restaurant en wat je zoekt...",
  },
};

// --- Button States ---
export const formButtons = {
  sending: { en: "Sending...", nl: "Verzenden..." },
  send: { en: "Send", nl: "Verstuur" },
};

// --- Error Messages ---
export const formErrors = {
  submitError: {
    en: "Something went wrong. Please try again or contact us directly at hello@vonzie.studio.",
    nl: "Er is iets misgegaan. Probeer het opnieuw of neem rechtstreeks contact met ons op via hello@vonzie.studio.",
  },
};

// --- Page Headings ---
export const contactHeadings = {
  mainHeading: {
    en: "Almost there. Let's set up your project.",
    nl: "Bijna klaar. We zetten je project op.",
  },
  subheading: {
    en: "Fill in your details below and we'll take it from here.",
    nl: "Vul hieronder je gegevens in en wij nemen het over.",
  },
};

// --- Contact Info Section (default layout sidebar) ---
export const contactInfo = {
  generalInquiry: { en: "GENERAL INQUIRY", nl: "ALGEMENE VRAAG" },
  typicalResponse: {
    en: "Typical response: 24h on workdays",
    nl: "Reactie binnen 24 uur op werkdagen",
  },
  directMessage: { en: "DIRECT MESSAGE", nl: "DIRECT BERICHT" },
  whatsApp: { en: "WhatsApp", nl: "WhatsApp" },
  chatWithFounder: {
    en: "Chat directly with the founder",
    nl: "Chat direct met de oprichter",
  },
  location: { en: "LOCATION", nl: "LOCATIE" },
  netherlands: { en: "Netherlands", nl: "Nederland" },
  europe: { en: "Europe", nl: "Europa" },
};

// --- Estimate Block ---
export const estimateBlock = {
  estimateDisclaimer: {
    en: "* This is an estimate based on your selections",
    nl: "* Dit is een schatting op basis van je selecties",
  },
  addOns: { en: "add-ons", nl: "add-ons" },
  noPaymentRequired: {
    en: "No payment required until we agree on a proposal.",
    nl: "Pas betalen als je akkoord gaat met ons voorstel.",
  },
};

// --- Standalone Header ---
export const standaloneHeader = {
  brandName: "VONZIE STUDIO.",
};

// --- Page Count Labels (pricing engine) ---
export const pageCountLabels = {
  essential: { en: "4-5 avg pages", nl: "4-5 gem. pagina's" },
  performance: { en: "~10 avg pages", nl: "~10 gem. pagina's" },
  enterprise: { en: "50+ custom pages", nl: "50+ pagina's op maat" },
};

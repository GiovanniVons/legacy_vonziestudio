/**
 * Success page copy -- tier config objects, SEO meta, request summary
 * labels, and navigation button labels.
 *
 * Pattern: { en: "English", nl: "Dutch" }
 */

// --- SEO ---
export const successSeo = {
  title: {
    en: "Request Sent | Vonzie Studio",
    nl: "Aanvraag Verzonden | Vonzie Studio",
  },
  description: {
    en: "Your inquiry has been successfully sent to Vonzie Studio.",
    nl: "Je aanvraag is succesvol verzonden naar Vonzie Studio.",
  },
};

// --- Tier Configs ---
export const successTierConfigs = {
  essential: {
    tag: { en: "REQUEST RECEIVED", nl: "AANVRAAG ONTVANGEN" },
    title: {
      en: "You're all set!",
      nl: "Je bent helemaal klaar!",
    },
    message: {
      en: "We've received your project details. Check your inbox for a confirmation email with next steps within 24 hours.",
      nl: "We hebben je projectgegevens ontvangen. Controleer je inbox voor een bevestigingsmail met de volgende stappen binnen 24 uur.",
    },
    closing: {
      en: "We're excited to build your restaurant's new website.",
      nl: "We kijken ernaar uit om de nieuwe website van je restaurant te bouwen.",
    },
    themeColor: "text-accent",
  },
  performance: {
    tag: { en: "REQUEST RECEIVED", nl: "AANVRAAG ONTVANGEN" },
    title: {
      en: "You're all set!",
      nl: "Alles is geregeld!",
    },
    message: {
      en: "We've received your project details. A team member will review your requirements and reach out within 24 hours to discuss your custom build.",
      nl: "We hebben je projectgegevens ontvangen. Een teamlid bekijkt je wensen en neemt binnen 24 uur contact op om je maatwerk te bespreken.",
    },
    closing: {
      en: "Talk soon.",
      nl: "Tot snel!",
    },
    themeColor: "text-primary/80",
  },
  enterprise: {
    tag: { en: "REQUEST RECEIVED", nl: "AANVRAAG ONTVANGEN" },
    title: {
      en: "You're all set!",
      nl: "Alles is geregeld!",
    },
    message: {
      en: "Given the scale of your project, one of our architects will reach out personally to discuss your requirements and timeline.",
      nl: "Gezien de omvang van je project neemt een van onze architecten persoonlijk contact op om je wensen en planning te bespreken.",
    },
    closing: {
      en: "We'll be in touch shortly.",
      nl: "We nemen snel contact op.",
    },
    themeColor: "text-primary",
  },
  default: {
    tag: { en: "REQUEST RECEIVED", nl: "AANVRAAG ONTVANGEN" },
    title: {
      en: "Thanks for reaching out!",
      nl: "Bedankt voor je bericht!",
    },
    message: {
      en: "We've received your inquiry. The team will get back to you within 24 hours.",
      nl: "We hebben je aanvraag ontvangen. Het team neemt binnen 24 uur contact met je op.",
    },
    closing: {
      en: "Talk soon.",
      nl: "Tot snel!",
    },
    themeColor: "text-primary/70",
  },
};

// --- Request Summary Labels ---
export const requestSummary = {
  heading: { en: "Your Request", nl: "Jouw Aanvraag" },
  packageLabel: { en: "Package", nl: "Pakket" },
  addonsLabel: { en: "Add-ons", nl: "Add-ons" },
};

// --- Navigation Buttons ---
export const successNav = {
  visitSite: {
    en: "Visit vonzie.studio",
    nl: "Bezoek vonzie.studio",
  },
  backToHome: {
    en: "Back to Home",
    nl: "Terug naar Home",
  },
  readInsights: {
    en: "Read Our Insights",
    nl: "Lees onze inzichten",
  },
};

// --- Standalone Header ---
export const successStandaloneHeader = {
  brandName: "VONZIE STUDIO.",
};

import { TierEssentialEmail } from './src/emails/TierEssentialEmail.js';
import { TierPerformanceEmail } from './src/emails/TierPerformanceEmail.js';
import { TierEnterpriseEmail } from './src/emails/TierEnterpriseEmail.js';
import { GeneralInquiryEmail } from './src/emails/GeneralInquiryEmail.js';

import fs from 'fs';

console.log("Generating test HTML templates...");

const dummyData = {
    name: "John Client",
    restaurant: "The Test Kitchen",
    addons: ["Professional Copywriting", "Full Branding Package"]
};

const html1 = TierEssentialEmail(dummyData);
const html2 = TierPerformanceEmail(dummyData);
const html3 = TierEnterpriseEmail(dummyData);
const html4 = GeneralInquiryEmail(dummyData);

fs.writeFileSync('./tmp-email-tier1.html', html1);
fs.writeFileSync('./tmp-email-tier2.html', html2);
fs.writeFileSync('./tmp-email-tier3.html', html3);
fs.writeFileSync('./tmp-email-general.html', html4);

console.log("Templates written to root folder as tmp-email-*.html");

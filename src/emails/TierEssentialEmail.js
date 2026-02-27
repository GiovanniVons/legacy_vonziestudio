import { EmailTemplateBase } from './EmailTemplateBase.js';

export const TierEssentialEmail = ({ name, restaurant, addons }) => {

    let addonsHtml = `<p class="receipt-value" style="color: rgba(26,26,26,0.5)">No variables injected</p>`;

    if (addons && addons.length > 0) {
        addonsHtml = `
            <ul class="ul-list">
                ${addons.map(a => `<li>${a}</li>`).join('')}
            </ul>
        `;
    }

    const content = `
        <p>Hello ${name},</p>
        <p>Your onboarding sequence for <strong>${restaurant}</strong> has formally initiated.</p>
        <p>As per the Tier 01 Essential parameters, you have engaged our automated deployment protocol. This architecture tier is designed for speed, converting digital footfall into revenue without friction.</p>
        
        <p>We are currently provisioning your project space. Within the next 24 working hours, you will receive your secure onboarding link to upload your menu infrastructure and branding assets.</p>

        <div class="receipt-block">
            <div class="receipt-header">Retained Parameters</div>
            
            <div class="receipt-item">
                <p class="receipt-label">Architecture Scale</p>
                <p class="receipt-value">ESSENTIAL (TIER 01)</p>
            </div>
            
            <div class="receipt-item">
                <p class="receipt-label">Injected Variables</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: #cc5833;">Welcome to the future of independent dining architecture.</p>
    `;

    return EmailTemplateBase({
        previewText: `Your onboarding sequence has formally initiated. Please verify your secure inbox for the deployment steps.`,
        title: "Transmission Incoming...",
        tierTag: "AUTOMATED PROTOCOL",
        content: content
    });
};

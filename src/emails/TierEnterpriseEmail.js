import { EmailTemplateBase } from './EmailTemplateBase.js';

export const TierEnterpriseEmail = ({ name, restaurant, addons }) => {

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
        <p>Your transmission regarding <strong>${restaurant}</strong> is secured.</p>
        <p>Given the custom and bespoke scale of your inquiry (Tier 03 Enterprise), our automated ingestion ends here. You require a meticulous, hand-crafted digital architecture that pushes boundaries and demands precision.</p>

        <p>The studio founder will establish direct contact with you to schedule an initial reconnaissance call shortly.</p>

        <div class="receipt-block">
            <div class="receipt-header">Retained Parameters</div>
            
            <div class="receipt-item">
                <p class="receipt-label">Architecture Scale</p>
                <p class="receipt-value" style="color: #1a1a1a">ENTERPRISE (TIER 03)</p>
            </div>
            
            <div class="receipt-item">
                <p class="receipt-label">Injected Variables</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: #1a1a1a;">We belong to your project now.</p>
    `;

    return EmailTemplateBase({
        previewText: `Transmission successfully secured. A human architect will establish direct contact as soon as possible.`,
        title: "Automation Halts Here.",
        tierTag: "HUMAN PROTOCOL",
        content: content
    });
};

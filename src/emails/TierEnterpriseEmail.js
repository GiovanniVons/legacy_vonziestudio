import { EmailTemplateBase } from './EmailTemplateBase.js';

export const TierEnterpriseEmail = ({ name, restaurant, addons }) => {

    let addonsHtml = `<p class="receipt-value" style="color: rgba(26,26,26,0.5)">None selected</p>`;

    if (addons && addons.length > 0) {
        addonsHtml = `
            <ul class="ul-list">
                ${addons.map(a => `<li>${a}</li>`).join('')}
            </ul>
        `;
    }

    const content = `
        <p>Hello ${name},</p>
        <p>Thanks for reaching out about <strong>${restaurant}</strong>.</p>
        <p>Enterprise projects need a personal approach. Your requirements go beyond a standard package, so we'll scope everything together.</p>

        <p>Our founder will reach out directly to schedule a discovery call.</p>

        <div class="receipt-block">
            <div class="receipt-header">Your Details</div>

            <div class="receipt-item">
                <p class="receipt-label">Package</p>
                <p class="receipt-value" style="color: #1a1a1a">Enterprise</p>
            </div>

            <div class="receipt-item">
                <p class="receipt-label">Selected Add-ons</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: #1a1a1a;">Looking forward to learning more about your project.</p>
    `;

    return EmailTemplateBase({
        previewText: `Thanks for reaching out — our founder will be in touch to schedule a call.`,
        title: "Let's Talk.",
        tierTag: "ENTERPRISE",
        content: content
    });
};

import { EmailTemplateBase } from './EmailTemplateBase.js';

export const TierPerformanceEmail = ({ name, restaurant, addons }) => {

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
        <p>The studio has successfully interpreted the parameters for <strong>${restaurant}</strong>.</p>
        
        <p>By engaging the Performance Protocol (Tier 02), you are unlocking the intersection of speed and custom architectural execution. We will construct a high-converting digital presence specifically optimized for your unique aesthetic and operational requirements.</p>

        <p>Our lead architects are reviewing your submission. Expect the next phase of your conversion-optimized blueprint to be dispatched to your inbox shortly.</p>

        <div class="receipt-block">
            <div class="receipt-header">Retained Parameters</div>
            
            <div class="receipt-item">
                <p class="receipt-label">Architecture Scale</p>
                <p class="receipt-value" style="color: #cc5833">PERFORMANCE (TIER 02)</p>
            </div>
            
            <div class="receipt-item">
                <p class="receipt-label">Injected Variables</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: rgba(26,26,26,0.8);">Awaiting secondary verification.</p>
    `;

    return EmailTemplateBase({
        previewText: `The studio has processed your initial project parameters. The next phase will be dispatched shortly.`,
        title: "Transmission Received.",
        tierTag: "HYBRID PROTOCOL",
        content: content
    });
};

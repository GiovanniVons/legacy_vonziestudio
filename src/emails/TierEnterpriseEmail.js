import { EmailTemplateBase } from './EmailTemplateBase.js';

export const TierEnterpriseEmail = ({ name, restaurant, addons, lang = 'en' }) => {
    const nl = lang === 'nl';

    let addonsHtml = `<p class="receipt-value" style="color: rgba(26,26,26,0.5)">${nl ? 'Geen geselecteerd' : 'None selected'}</p>`;

    if (addons && addons.length > 0) {
        addonsHtml = `
            <ul class="ul-list">
                ${addons.map(a => `<li>${a}</li>`).join('')}
            </ul>
        `;
    }

    const content = nl
        ? `
        <p>Hallo ${name},</p>
        <p>Bedankt voor je interesse in <strong>${restaurant}</strong>.</p>
        <p>Enterprise-projecten vragen om een persoonlijke aanpak. Je wensen gaan verder dan een standaardpakket, dus we bepalen de scope samen.</p>
        <p>Onze oprichter neemt persoonlijk contact met je op om een kennismakingsgesprek in te plannen.</p>

        <div class="receipt-block">
            <div class="receipt-header">Jouw gegevens</div>
            <div class="receipt-item">
                <p class="receipt-label">Pakket</p>
                <p class="receipt-value" style="color: #1a1a1a">Enterprise</p>
            </div>
            <div class="receipt-item">
                <p class="receipt-label">Geselecteerde add-ons</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: #1a1a1a;">We kijken ernaar uit om meer over je project te horen.</p>
    `
        : `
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
        previewText: nl
            ? `Bedankt voor je interesse. Onze oprichter neemt contact met je op.`
            : `Thanks for reaching out. Our founder will be in touch to schedule a call.`,
        title: nl ? "Laten we praten." : "Let's Talk.",
        tierTag: "ENTERPRISE",
        content,
        lang
    });
};

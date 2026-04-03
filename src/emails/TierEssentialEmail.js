import { EmailTemplateBase } from './EmailTemplateBase.js';

export const TierEssentialEmail = ({ name, restaurant, addons, lang = 'en' }) => {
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
        <p>Bedankt voor je aanmelding! We zetten alles klaar voor <strong>${restaurant}</strong>.</p>
        <p>Je hebt gekozen voor het Essential-pakket, een op maat gebouwde website die meer gasten naar je zaak brengt.</p>
        <p>We bereiden je project voor. Binnen 24 werkuren ontvang je een link om je menukaart en merkmateriaal te uploaden.</p>

        <div class="receipt-block">
            <div class="receipt-header">Jouw gegevens</div>
            <div class="receipt-item">
                <p class="receipt-label">Pakket</p>
                <p class="receipt-value">Essential</p>
            </div>
            <div class="receipt-item">
                <p class="receipt-label">Geselecteerde add-ons</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: #cc5833;">We nemen snel contact met je op.</p>
    `
        : `
        <p>Hello ${name},</p>
        <p>Thanks for getting started! We're setting everything up for <strong>${restaurant}</strong>.</p>
        <p>You've chosen the Essential package, a custom-built website designed to bring more guests through your door.</p>
        <p>We're getting your project ready. Within the next 24 working hours, you'll receive a link to upload your menu and brand assets.</p>

        <div class="receipt-block">
            <div class="receipt-header">Your Details</div>
            <div class="receipt-item">
                <p class="receipt-label">Package</p>
                <p class="receipt-value">Essential</p>
            </div>
            <div class="receipt-item">
                <p class="receipt-label">Selected Add-ons</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: #cc5833;">We'll be in touch soon.</p>
    `;

    return EmailTemplateBase({
        previewText: nl
            ? `Bedankt voor je aanmelding. We bereiden je project voor.`
            : `Thanks for getting started. We're setting up your project now.`,
        title: nl ? "We zijn ermee bezig." : "We're On It.",
        tierTag: nl ? "BEVESTIGING" : "CONFIRMATION",
        content,
        lang
    });
};

import { EmailTemplateBase } from './EmailTemplateBase.js';

export const TierPerformanceEmail = ({ name, restaurant, addons, lang = 'en' }) => {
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
        <p>Bedankt voor je aanmelding! We hebben de projectgegevens voor <strong>${restaurant}</strong> ontvangen.</p>
        <p>Je hebt gekozen voor het Performance-pakket, een diepgaand aangepaste website met doorlopende optimalisatie om je online omzet te maximaliseren.</p>
        <p>Ons team bekijkt je aanvraag. We nemen binnenkort contact met je op om je onboardinggesprek in te plannen.</p>

        <div class="receipt-block">
            <div class="receipt-header">Jouw gegevens</div>
            <div class="receipt-item">
                <p class="receipt-label">Pakket</p>
                <p class="receipt-value" style="color: #cc5833">Performance</p>
            </div>
            <div class="receipt-item">
                <p class="receipt-label">Geselecteerde add-ons</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: rgba(26,26,26,0.8);">We nemen snel contact met je op.</p>
    `
        : `
        <p>Hello ${name},</p>
        <p>Thanks for getting started! We've received your project details for <strong>${restaurant}</strong>.</p>
        <p>You've chosen the Performance package, a deeply customized website with ongoing optimization to maximize your online revenue.</p>
        <p>Our team is reviewing your submission. We'll be in touch shortly to schedule your onboarding call.</p>

        <div class="receipt-block">
            <div class="receipt-header">Your Details</div>
            <div class="receipt-item">
                <p class="receipt-label">Package</p>
                <p class="receipt-value" style="color: #cc5833">Performance</p>
            </div>
            <div class="receipt-item">
                <p class="receipt-label">Selected Add-ons</p>
                ${addonsHtml}
            </div>
        </div>

        <p class="italic-closing" style="color: rgba(26,26,26,0.8);">We'll be in touch soon.</p>
    `;

    return EmailTemplateBase({
        previewText: nl
            ? `Bedankt voor je aanmelding. We hebben je projectgegevens ontvangen.`
            : `Thanks for getting started. We've received your project details.`,
        title: nl ? "We hebben je gegevens." : "We've Got Your Details.",
        tierTag: nl ? "BEVESTIGING" : "CONFIRMATION",
        content,
        lang
    });
};

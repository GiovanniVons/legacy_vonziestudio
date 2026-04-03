import { EmailTemplateBase } from './EmailTemplateBase.js';

export const GeneralInquiryEmail = ({ name, restaurant, lang = 'en' }) => {
    const nl = lang === 'nl';

    const content = nl
        ? `
        <p>Hallo ${name},</p>
        <p>We hebben je bericht ontvangen.</p>
        <p>Ons team neemt binnen 24 werkuren contact met je op.</p>

        <div class="receipt-block">
            <div class="receipt-header">Jouw gegevens</div>
            <div class="receipt-item">
                <p class="receipt-label">Type</p>
                <p class="receipt-value">Algemene aanvraag</p>
            </div>
            <div class="receipt-item">
                <p class="receipt-label">Restaurant</p>
                <p class="receipt-value">${restaurant}</p>
            </div>
        </div>

        <p class="italic-closing" style="color: rgba(26,26,26,0.7);">We nemen snel contact met je op.</p>
    `
        : `
        <p>Hello ${name},</p>
        <p>We've received your message.</p>
        <p>Our team will get back to you within 24 working hours.</p>

        <div class="receipt-block">
            <div class="receipt-header">Your Details</div>
            <div class="receipt-item">
                <p class="receipt-label">Type</p>
                <p class="receipt-value">General Inquiry</p>
            </div>
            <div class="receipt-item">
                <p class="receipt-label">Restaurant</p>
                <p class="receipt-value">${restaurant}</p>
            </div>
        </div>

        <p class="italic-closing" style="color: rgba(26,26,26,0.7);">We'll be in touch soon.</p>
    `;

    return EmailTemplateBase({
        previewText: nl
            ? `We hebben je bericht ontvangen. We nemen binnen 24 uur contact op.`
            : `We've received your message. We'll get back to you within 24 hours.`,
        title: nl ? "Bericht ontvangen." : "Message Received.",
        tierTag: nl ? "ALGEMENE AANVRAAG" : "GENERAL INQUIRY",
        content,
        lang
    });
};

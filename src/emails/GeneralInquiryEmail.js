import { EmailTemplateBase } from './EmailTemplateBase.js';

export const GeneralInquiryEmail = ({ name, restaurant }) => {

    const content = `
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
        previewText: `We've received your message — we'll get back to you within 24 hours.`,
        title: "Message Received.",
        tierTag: "GENERAL INQUIRY",
        content: content
    });
};

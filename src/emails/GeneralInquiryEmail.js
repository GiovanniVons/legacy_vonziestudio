import { EmailTemplateBase } from './EmailTemplateBase.js';

export const GeneralInquiryEmail = ({ name, restaurant }) => {

    const content = `
        <p>Hello ${name},</p>
        <p>We have successfully received your direct inquiry.</p>
        <p>Our team at Vonzie Studio will interpret your request and formulate a response within 24 working hours to the provided email.</p>

        <div class="receipt-block">
            <div class="receipt-header">Retained Parameters</div>
            
            <div class="receipt-item">
                <p class="receipt-label">Inquiry Type</p>
                <p class="receipt-value">General Contact</p>
            </div>

            <div class="receipt-item">
                <p class="receipt-label">Entity</p>
                <p class="receipt-value">${restaurant}</p>
            </div>
        </div>

        <p class="italic-closing" style="color: rgba(26,26,26,0.7);">Awaiting next steps.</p>
    `;

    return EmailTemplateBase({
        previewText: `We have received your direct inquiry. The Vonzie Studio team will interpret your request.`,
        title: "Transmission Secured.",
        tierTag: "GENERAL PROTOCOL",
        content: content
    });
};

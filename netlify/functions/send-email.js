import { Resend } from 'resend';
import { TierEssentialEmail } from '../../src/emails/TierEssentialEmail.js';
import { TierPerformanceEmail } from '../../src/emails/TierPerformanceEmail.js';
import { TierEnterpriseEmail } from '../../src/emails/TierEnterpriseEmail.js';
import { GeneralInquiryEmail } from '../../src/emails/GeneralInquiryEmail.js';

const resend = new Resend(process.env.RESEND_API_KEY);

export const handler = async (event, context) => {
    // CORS Configuration for Netlify Functions
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'OPTIONS, POST'
    };

    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers, body: 'Success' };
    }

    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, headers, body: 'Method Not Allowed' };
    }

    try {
        const body = JSON.parse(event.body);
        const {
            name,
            email,
            restaurant,
            projectDetails,
            tier,
            addons,
            lang = 'en',
            adminEmail = "hello@vonzie.studio"
        } = body;

        if (!name || !email || !restaurant) {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ error: "Missing required fields" })
            };
        }

        // 1. Determine which Auto-Reply HTML template to use based on Tier
        let htmlContent;
        let subject;

        const normalizedTier = tier ? tier.toLowerCase() : 'none';

        if (normalizedTier === 'essential') {
            htmlContent = TierEssentialEmail({ name, restaurant, addons, lang });
            subject = lang === 'nl'
                ? "Transmissie binnenkomend... [Vonzie Studio]"
                : "Transmission Incoming... [Vonzie Studio]";
        } else if (normalizedTier === 'performance') {
            htmlContent = TierPerformanceEmail({ name, restaurant, addons, lang });
            subject = lang === 'nl'
                ? "Transmissie ontvangen. [Vonzie Studio]"
                : "Transmission Received. [Vonzie Studio]";
        } else if (normalizedTier === 'enterprise') {
            htmlContent = TierEnterpriseEmail({ name, restaurant, addons, lang });
            subject = lang === 'nl'
                ? "Hier stopt de automatisering. [Vonzie Studio]"
                : "Automation Halts Here. [Vonzie Studio]";
        } else {
            htmlContent = GeneralInquiryEmail({ name, restaurant, lang });
            subject = lang === 'nl'
                ? "Transmissie beveiligd. [Vonzie Studio]"
                : "Transmission Secured. [Vonzie Studio]";
        }

        // 2. Send Auto-Reply to USER
        // IMPORTANT: For local testing without a verified domain, use onboarding@resend.dev
        // In production, change to system@vonzie.studio
        const userEmailPromise = resend.emails.send({
            from: 'Vonzie Studio <onboarding@robots.vonzie.studio>',
            to: [email],
            subject: subject,
            html: htmlContent,
        });

        // 3. Send Notification to ADMIN explicitly to vonziemedia@gmail.com
        const adminHtmlContent = `
      <h3>New Inquiry: ${restaurant}</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Tier:</strong> ${tier || 'Not selected'}</p>
      <p><strong>Addons:</strong> ${addons ? addons.join(', ') : 'None'}</p>
      <p><strong>Message:</strong></p>
      <p>${projectDetails}</p>
    `;

        const adminEmailPromise = resend.emails.send({
            from: 'System <onboarding@robots.vonzie.studio>',
            to: ["vonziemedia@gmail.com"],
            subject: `New Inquiry: ${restaurant}`,
            html: adminHtmlContent,
        });

        // Fire both emails parallelly
        await Promise.all([userEmailPromise, adminEmailPromise]);

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ success: true, message: "Transmissions sent." })
        };

    } catch (error) {
        console.error("Resend API Error:", error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: "Internal Server Error", details: error.message })
        };
    }
};

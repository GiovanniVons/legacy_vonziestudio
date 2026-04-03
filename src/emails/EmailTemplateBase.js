export const EmailTemplateBase = ({ previewText, content, tierTag, title, lang = 'en' }) => {
    const nl = lang === 'nl';
    const ctaText = nl ? 'Bezoek het journaal' : 'Visit The Journal';
    const footerText = nl
        ? 'Je ontvangt deze e-mail omdat je contact hebt opgenomen met Vonzie Studio.'
        : "You're receiving this email because you contacted Vonzie Studio.";

    return `
<!DOCTYPE html>
<html lang="${lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Space+Grotesk:wght@400;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

        body {
            font-family: 'Space Grotesk', sans-serif;
            background-color: #f7f6f2; /* background color */
            color: #1a1a1a; /* textdark color */
            margin: 0;
            padding: 0;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 40px 20px;
        }

        .card {
            background-color: #ffffff;
            border: 1px solid rgba(26, 26, 26, 0.1);
            border-radius: 24px;
            padding: 40px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        .header {
            margin-bottom: 32px;
            border-bottom: 1px solid rgba(26, 26, 26, 0.1);
            padding-bottom: 24px;
        }

        .tag {
            font-family: 'Space Mono', monospace;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.2rem;
            text-transform: uppercase;
            color: #cc5833; /* accent color */
            background-color: rgba(204, 88, 51, 0.1);
            padding: 6px 12px;
            border-radius: 99px;
            display: inline-block;
            margin-bottom: 16px;
        }

        h1 {
            font-family: 'Outfit', sans-serif;
            font-size: 32px;
            font-weight: 800;
            color: #1a1a1a; /* primary color */
            line-height: 1.1;
            margin: 0 0 16px 0;
            letter-spacing: -0.02em;
        }

        p {
            font-size: 16px;
            line-height: 1.6;
            margin: 0 0 24px 0;
            color: rgba(26, 26, 26, 0.8);
        }

        .receipt-block {
            background-color: rgba(26, 26, 26, 0.03);
            border: 1px solid rgba(26, 26, 26, 0.1);
            border-radius: 12px;
            padding: 24px;
            margin: 32px 0;
        }

        .receipt-header {
            font-family: 'Space Mono', monospace;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: #1a1a1a;
            margin: 0 0 16px 0;
            display: flex;
            align-items: center;
        }

        .receipt-item {
            margin-bottom: 16px;
        }

        .receipt-item:last-child {
            margin-bottom: 0;
        }

        .receipt-label {
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: rgba(26, 26, 26, 0.5);
            margin: 0 0 4px 0;
        }

        .receipt-value {
            font-weight: 700;
            font-size: 14px;
            color: #1a1a1a;
            margin: 0;
        }

        .ul-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .ul-list li {
            position: relative;
            padding-left: 16px;
            margin-bottom: 8px;
            font-weight: 600;
            font-size: 14px;
            color: #1a1a1a;
        }

        .ul-list li::before {
            content: "•";
            color: #cc5833;
            position: absolute;
            left: 0;
        }

        .button {
            display: inline-block;
            background-color: #1a1a1a;
            color: #f7f6f2 !important;
            text-decoration: none;
            font-weight: 700;
            font-size: 14px;
            padding: 16px 32px;
            border-radius: 99px;
            margin-top: 16px;
        }

        .footer {
            margin-top: 40px;
            text-align: center;
            font-size: 12px;
            color: rgba(26, 26, 26, 0.5);
        }

        .italic-closing {
            font-family: 'Outfit', sans-serif;
            font-style: italic;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 32px;
        }

        .logo {
            font-family: 'Outfit', sans-serif;
            font-size: 20px;
            font-weight: 800;
            letter-spacing: -0.05em;
            color: #1a1a1a;
            text-decoration: none;
            display: inline-block;
            margin-bottom: 24px;
        }
    </style>
</head>
<body>
    <div style="display: none; max-height: 0px; overflow: hidden;">
        ${previewText}
    </div>
    <div class="container">
        <a href="https://vonzie.studio" class="logo">vonzie.<span style="color:#cc5833">studio</span></a>
        <div class="card">
            <div class="header">
                <span class="tag">${tierTag}</span>
                <h1>${title}</h1>
            </div>

            ${content}

            <a href="https://vonzie.studio/${lang}/insights" class="button">${ctaText}</a>
        </div>

        <div class="footer">
            © ${new Date().getFullYear()} Vonzie Studio.<br>
            The Netherlands.<br>
            <br>
            ${footerText}
        </div>
    </div>
</body>
</html>
`;
};

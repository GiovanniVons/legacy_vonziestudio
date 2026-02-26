/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#F2F0E9', // Cream
                primary: '#2E4036', // Moss
                accent: '#CC5833', // Clay
                textdark: '#1A1A1A', // Charcoal
            },
            fontFamily: {
                heading: ['"Plus Jakarta Sans"', '"Outfit"', 'sans-serif'],
                drama: ['"Cormorant Garamond"', 'serif'],
                data: ['"IBM Plex Mono"', 'monospace'],
                sans: ['"Outfit"', 'sans-serif'], // basic text body
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}

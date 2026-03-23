/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontSize: {
                'fluid-display': 'clamp(3.75rem, 2.25rem + 7.5vw, 9rem)',
                'fluid-hero': 'clamp(3rem, 2.571rem + 2.143vw, 4.5rem)',
                'fluid-section': 'clamp(2.25rem, 1.821rem + 2.143vw, 3.75rem)',
            },
            colors: {
                background: '#F2F0E9', // Cream
                primary: '#2E4036', // Moss
                accent: '#CC5833', // Clay
                textdark: '#1A1A1A', // Charcoal
                ivory: '#FAFAF6', // Light variant surface
                void: '#0D0D0D', // Darkest background (nav, footer)
                slate: '#2A2A2A', // Dark section surface
                smoke: '#8A8A80', // Muted text on dark
                success: '#3D7A4A', // System operational indicator
            },
            fontFamily: {
                heading: ['"Plus Jakarta Sans"', '"Outfit"', 'sans-serif'],
                drama: ['"Cormorant Garamond"', 'serif'],
                data: ['"IBM Plex Mono"', 'monospace'],
                sans: ['"Outfit"', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'monospace'],
                serif: ['"Cormorant Garamond"', 'serif'],
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}

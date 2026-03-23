import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onCLS, onINP, onLCP, onFCP, onTTFB } from 'web-vitals'
import { trackWebVital } from './utils/gtm'
import App from './App.jsx'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

// Respect prefers-reduced-motion: disable all GSAP animations
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.globalTimeline.timeScale(1000)
    gsap.defaults({ duration: 0 })
    ScrollTrigger.defaults({ animation: undefined })
}

function sendToGA({ name, delta, id }) {
    trackWebVital(name, delta, id)
}

onCLS(sendToGA)
onINP(sendToGA)
onLCP(sendToGA)
onFCP(sendToGA)
onTTFB(sendToGA)

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <HelmetProvider>
            <App />
        </HelmetProvider>
    </React.StrictMode>,
)

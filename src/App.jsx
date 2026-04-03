import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { trackPageView } from './utils/gtm';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './layout/Layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Offers = lazy(() => import('./pages/Offers'));
const OfferSmall = lazy(() => import('./pages/OfferSmall'));
const OfferPerformance = lazy(() => import('./pages/OfferPerformance'));
const OfferMulti = lazy(() => import('./pages/OfferMulti'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDogHouse = lazy(() => import('./pages/ProjectDogHouse'));
const ProjectPlaza = lazy(() => import('./pages/ProjectPlaza'));
const ProjectRemesa = lazy(() => import('./pages/ProjectRemesa'));
const ProjectOlympiana = lazy(() => import('./pages/ProjectOlympiana'));
const ProjectChinaStarGroup = lazy(() => import('./pages/ProjectChinaStarGroup'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const ProjectBuilder = lazy(() => import('./pages/ProjectBuilder'));
const RestaurantAssessment = lazy(() => import('./pages/RestaurantAssessment'));
const Audit = lazy(() => import('./pages/Audit'));
const Insights = lazy(() => import('./pages/Insights'));
const ArticleRestaurantArchitecture = lazy(() => import('./pages/insights/ArticleRestaurantArchitecture'));
const ArticleDigitalMenuVsPdf = lazy(() => import('./pages/insights/ArticleDigitalMenuVsPdf'));
const ArticleAestheticArchitecture = lazy(() => import('./pages/insights/ArticleAestheticArchitecture'));
const ArticleCafeArchitecture = lazy(() => import('./pages/insights/ArticleCafeArchitecture'));
const ArticleAISearch = lazy(() => import('./pages/insights/ArticleAISearch'));
const ArticleThreePillars = lazy(() => import('./pages/insights/ArticleThreePillars'));
const ArticleGoogleAds = lazy(() => import('./pages/insights/ArticleGoogleAds'));
const ArticleTierOneValue = lazy(() => import('./pages/insights/ArticleTierOneValue'));
const ArticleTierTwoValue = lazy(() => import('./pages/insights/ArticleTierTwoValue'));
const ArticleSystematicSpeed = lazy(() => import('./pages/insights/ArticleSystematicSpeed'));
const ArticleWebsiteClarity = lazy(() => import('./pages/insights/ArticleWebsiteClarity'));
const ArticleWebflowArchitecture = lazy(() => import('./pages/insights/ArticleWebflowArchitecture'));
const WebflowPage = lazy(() => import('./pages/Webflow'));
const Success = lazy(() => import('./pages/Success'));
const JournalRemesaArticle = lazy(() => import('./pages/journal/JournalRemesaArticle'));

// Blueprint Pages (standalone, no main layout)
const MachineryBlueprint = lazy(() => import('./pages/blueprints/MachineryBlueprint'));

// Marketing Landing Pages (standalone, no main layout)
const Tier1LandingNL = lazy(() => import('./pages/marketing/Tier1LandingNL'));

// Client Proposals (standalone, noindex)
const ProposalLeThe = lazy(() => import('./pages/proposals/ProposalLeThe'));
const ProposalDogHouse = lazy(() => import('./pages/proposals/ProposalDogHouse'));

// Google Ads Landing Pages (standalone, no main nav/footer)
const Tier1AdsEN = lazy(() => import('./pages/ads/Tier1AdsEN'));
const RestaurantAssessmentAds = lazy(() => import('./pages/RestaurantAssessment'));
const ContactAds = lazy(() => import('./pages/Contact'));
const SuccessAds = lazy(() => import('./pages/Success'));

// i18n routing
const LangRedirect = lazy(() => import('./components/LangRedirect'));
const LegacyRedirect = lazy(() => import('./components/LegacyRedirect'));

const RouteTracker = () => {
    const location = useLocation();
    useEffect(() => {
        const timeout = setTimeout(() => {
            trackPageView(location.pathname, document.title);
        }, 100);
        return () => clearTimeout(timeout);
    }, [location.pathname]);
    return null;
};

function App() {
    return (
        <BrowserRouter>
            <RouteTracker />
            <Suspense fallback={
                <div className="w-full h-screen bg-background flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin opacity-50 mb-4"></div>
                </div>
            }>
                <Routes>
                    {/* Root redirect -- browser language detection */}
                    <Route path="/" element={<LangRedirect />} />

                    {/* Blueprint Pages - standalone dark theme, no main nav/footer */}
                    <Route path="/machinery-blueprint" element={<MachineryBlueprint />} />

                    {/* Marketing Landing Pages - standalone, no main nav/footer */}
                    <Route path="/marketing/restaurant-website" element={<Tier1LandingNL />} />

                    {/* Client Proposals - standalone, noindex */}
                    <Route path="/client/proposal/le-the" element={<ProposalLeThe />} />
                    <Route path="/client/proposal/doghouse" element={<ProposalDogHouse />} />

                    {/* Google Ads Landing Pages - standalone, no main nav/footer */}
                    <Route path="/ads/restaurant-website" element={<Tier1AdsEN />} />
                    <Route path="/ads/assessment" element={<RestaurantAssessmentAds standalone />} />
                    <Route path="/ads/contact" element={<ContactAds standalone />} />
                    <Route path="/ads/success" element={<SuccessAds standalone />} />

                    {/* Localized routes -- all core pages under /:lang */}
                    <Route path="/:lang" element={<LanguageProvider><Layout /></LanguageProvider>}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<About />} />
                        <Route path="offers" element={<Offers />} />
                        <Route path="offers/essential" element={<OfferSmall />} />
                        <Route path="offers/performance" element={<OfferPerformance />} />
                        <Route path="offers/multi-location" element={<OfferMulti />} />
                        <Route path="projects" element={<Projects />} />
                        <Route path="projects/the-dog-house-bali" element={<ProjectDogHouse />} />
                        <Route path="projects/plaza-de-vogel" element={<ProjectPlaza />} />
                        <Route path="projects/remesa" element={<ProjectRemesa />} />
                        <Route path="projects/olympiana-creamery" element={<ProjectOlympiana />} />
                        <Route path="projects/china-star-group" element={<ProjectChinaStarGroup />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="webflow" element={<WebflowPage />} />
                        <Route path="audit" element={<Audit />} />
                        <Route path="builder" element={<ProjectBuilder />} />
                        <Route path="assessment" element={<RestaurantAssessment />} />
                        <Route path="terms" element={<Terms />} />
                        <Route path="success" element={<Success />} />

                        {/* Knowledge Base Routes */}
                        <Route path="insights" element={<Insights />} />
                        <Route path="insights/restaurant-performance-architecture" element={<ArticleRestaurantArchitecture />} />
                        <Route path="insights/digital-menu-vs-pdf" element={<ArticleDigitalMenuVsPdf />} />
                        <Route path="insights/aesthetic-architecture" element={<ArticleAestheticArchitecture />} />
                        <Route path="insights/cafe-architecture" element={<ArticleCafeArchitecture />} />
                        <Route path="insights/ai-search-infrastructure" element={<ArticleAISearch />} />
                        <Route path="insights/three-pillars-restaurant-architecture" element={<ArticleThreePillars />} />
                        <Route path="insights/google-ads-venue-architecture" element={<ArticleGoogleAds />} />
                        <Route path="insights/essential-tier-value" element={<ArticleTierOneValue />} />
                        <Route path="insights/performance-tier-value" element={<ArticleTierTwoValue />} />
                        <Route path="insights/systematic-speed" element={<ArticleSystematicSpeed />} />
                        <Route path="insights/website-clarity" element={<ArticleWebsiteClarity />} />
                        <Route path="insights/webflow-performance-architecture" element={<ArticleWebflowArchitecture />} />

                        {/* Build Journal Routes */}
                        <Route path="insights/build-journal/remesa/:slug" element={<JournalRemesaArticle />} />
                    </Route>

                    {/* Backward compatibility -- old unprefixed URLs redirect to /en/ */}
                    <Route path="*" element={<LegacyRedirect />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;

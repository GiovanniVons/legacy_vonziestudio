/**
 * Catches old unprefixed URLs (e.g. /about) and redirects to /en/ equivalent.
 * Used as a catch-all route for backward compatibility.
 *
 * Guards against infinite redirect loops:
 * - Paths already starting with /en/ or /nl/ are not legacy URLs (just 404s)
 * - Standalone route prefixes (client, ads, marketing) live outside /:lang
 */

import { Navigate, useLocation } from "react-router-dom";

const STANDALONE_PREFIXES = ["/client/", "/ads/", "/marketing/", "/machinery-blueprint"];

const LegacyRedirect = () => {
  const location = useLocation();
  const path = location.pathname;

  // Extract first path segment to check for language prefix
  const firstSegment = path.split("/")[1];

  // Already has a language prefix -- this is a 404, not a legacy URL.
  // Redirecting again would create an infinite /en/en/en/... loop.
  if (firstSegment === "en" || firstSegment === "nl") {
    return null;
  }

  // Standalone routes live outside /:lang
  if (STANDALONE_PREFIXES.some(p => path.startsWith(p))) {
    return null;
  }

  const stored = localStorage.getItem("lang-pref");
  const lang = stored === "nl" ? "nl" : "en";

  return <Navigate to={`/${lang}${path}${location.search}${location.hash}`} replace />;
};

export default LegacyRedirect;

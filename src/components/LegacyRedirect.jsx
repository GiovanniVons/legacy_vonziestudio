/**
 * Catches old unprefixed URLs (e.g. /about) and redirects to /en/ equivalent.
 * Used as a catch-all route for backward compatibility.
 *
 * Standalone route prefixes (client, ads, marketing) are excluded to prevent
 * infinite redirect loops when those routes are handled outside /:lang.
 */

import { Navigate, useLocation } from "react-router-dom";

const STANDALONE_PREFIXES = ["/client/", "/ads/", "/marketing/", "/machinery-blueprint"];

const LegacyRedirect = () => {
  const location = useLocation();

  // Don't redirect standalone routes -- they live outside /:lang
  if (STANDALONE_PREFIXES.some(p => location.pathname.startsWith(p))) {
    return null;
  }

  const stored = localStorage.getItem("lang-pref");
  const lang = stored === "nl" ? "nl" : "en";

  return <Navigate to={`/${lang}${location.pathname}${location.search}${location.hash}`} replace />;
};

export default LegacyRedirect;

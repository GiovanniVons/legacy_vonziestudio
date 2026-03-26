/**
 * Catches old unprefixed URLs (e.g. /about) and redirects to /en/ equivalent.
 * Used as a catch-all route for backward compatibility.
 */

import { Navigate, useLocation } from "react-router-dom";

const LegacyRedirect = () => {
  const location = useLocation();
  const stored = localStorage.getItem("lang-pref");
  const lang = stored === "nl" ? "nl" : "en";

  return <Navigate to={`/${lang}${location.pathname}${location.search}${location.hash}`} replace />;
};

export default LegacyRedirect;

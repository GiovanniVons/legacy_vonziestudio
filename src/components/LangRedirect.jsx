/**
 * Root redirect -- sends "/" to "/nl/" or "/en/" based on preference or browser language.
 */

import { Navigate } from "react-router-dom";

const LangRedirect = () => {
  const stored = localStorage.getItem("lang-pref");
  if (stored === "nl" || stored === "en") {
    return <Navigate to={`/${stored}`} replace />;
  }

  const browserLang = navigator.language?.startsWith("nl") ? "nl" : "en";
  return <Navigate to={`/${browserLang}`} replace />;
};

export default LangRedirect;

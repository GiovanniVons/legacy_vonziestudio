/**
 * Language Context -- URL-driven i18n state management.
 *
 * Language is derived from React Router's :lang param (URL is source of truth).
 * localStorage only stores preference for the root "/" redirect.
 *
 * Usage:
 *   // In App.jsx route:
 *   <Route path="/:lang" element={<LanguageProvider><Layout /></LanguageProvider>}>
 *
 *   // In any component:
 *   const { lang, t } = useLang();
 *   <h1>{t({ nl: "Welkom", en: "Welcome" })}</h1>
 */

import { createContext, useContext, useMemo, useEffect } from "react";
import { useParams } from "react-router-dom";

export const LanguageContext = createContext(null);

const VALID_LANGS = ["nl", "en"];

export function LanguageProvider({ children }) {
  const { lang: paramLang } = useParams();
  const lang = VALID_LANGS.includes(paramLang) ? paramLang : "en";

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useMemo(() => {
    return (obj) => obj[lang];
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

/**
 * Safe version for components that may render outside LanguageProvider
 * (e.g. standalone ads pages). Falls back to English.
 */
export function useLangOptional() {
  const ctx = useContext(LanguageContext);
  if (ctx) return ctx;
  return { lang: "en", t: (obj) => obj.en };
}

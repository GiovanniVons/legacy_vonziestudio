/**
 * Language switcher -- navigates to the same page in the other language.
 * Saves preference to localStorage for root redirect.
 */

import { useLocation, useNavigate } from "react-router-dom";
import { useLang } from "../context/LanguageContext";

const LanguageSwitcher = ({ className = "", style = {} }) => {
  const { lang } = useLang();
  const location = useLocation();
  const navigate = useNavigate();
  const otherLang = lang === "en" ? "nl" : "en";

  const switchLang = () => {
    const newPath = location.pathname.replace(/^\/(en|nl)/, `/${otherLang}`);
    localStorage.setItem("lang-pref", otherLang);
    navigate(newPath + location.search + location.hash);
  };

  return (
    <button
      onClick={switchLang}
      className={className}
      style={style}
      aria-label={`Switch to ${otherLang === "nl" ? "Dutch" : "English"}`}
    >
      {otherLang.toUpperCase()}
    </button>
  );
};

export default LanguageSwitcher;

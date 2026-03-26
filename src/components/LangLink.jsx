/**
 * Language-aware Link wrapper.
 * Drop-in replacement for React Router <Link> that auto-prefixes with /:lang/.
 * Skips external URLs, hash-only links, and already-prefixed paths.
 */

import { Link } from "react-router-dom";
import { useLangOptional } from "../context/LanguageContext";

const LangLink = ({ to, ...props }) => {
  const { lang } = useLangOptional();

  let prefixed = to;
  if (typeof to === "string" && to.startsWith("/") && !to.startsWith(`/${lang}/`) && !to.startsWith(`/${lang}`)) {
    prefixed = `/${lang}${to}`;
  }

  return <Link to={prefixed} {...props} />;
};

export default LangLink;

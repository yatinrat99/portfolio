import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import translations from "../data/translations";

const STORAGE_KEY = "yatin-portfolio-lang";
const SUPPORTED = ["en", "mr"];

const LanguageContext = createContext(null);

function readSavedLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(saved) ? saved : "en";
  } catch {
    // localStorage can be blocked (private mode, strict browser settings)
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSavedLanguage);

  const setLang = useCallback((next) => {
    if (!SUPPORTED.includes(next)) return;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage errors */
    }
  }, []);

  // Keep <html lang>, document title and meta description in sync
  useEffect(() => {
    const t = translations[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.meta.description);
  }, [lang]);

  const value = useMemo(() => {
    // Resolve either a plain string or an { en, mr } object
    const pick = (content) => {
      if (content && typeof content === "object") {
        return content[lang] ?? content.en ?? "";
      }
      return content ?? "";
    };
    return { lang, setLang, t: translations[lang], pick };
  }, [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

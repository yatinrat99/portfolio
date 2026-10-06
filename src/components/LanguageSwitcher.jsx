import { useLanguage } from "../context/LanguageContext.jsx";

const OPTIONS = [
  { code: "en", label: "EN", full: "English" },
  { code: "mr", label: "मराठी", full: "मराठी" },
];

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={t.nav.language}>
      {OPTIONS.map((opt, i) => (
        <span className="lang-item" key={opt.code}>
          {i > 0 && (
            <span className="lang-sep" aria-hidden="true">
              |
            </span>
          )}
          <button
            type="button"
            className={`lang-btn ${lang === opt.code ? "is-active" : ""}`}
            aria-pressed={lang === opt.code}
            aria-label={opt.full}
            lang={opt.code}
            onClick={() => setLang(opt.code)}
          >
            {opt.label}
          </button>
        </span>
      ))}
    </div>
  );
}

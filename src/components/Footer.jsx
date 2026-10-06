import { FiArrowUp } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext.jsx";
import { scrollToSection } from "../utils/gsapSetup.js";
import profile from "../data/profile.js";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="mono-label">
          © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
        </p>
        <p className="mono-label footer-built">{t.footer.built}</p>
        <button type="button" className="btn btn-small btn-ghost" onClick={() => scrollToSection("home")}>
          {t.footer.top}
          <FiArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

import { FiAward, FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "./SectionHeader.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import profile from "../data/profile.js";

export default function Certificates() {
  const { t } = useLanguage();
  const c = t.certificates;

  return (
    <section id="certificates" className="section" aria-labelledby="certificates-title">
      <div className="container">
        <SectionHeader index={6} id="certificates-title" label={c.label} heading={c.heading} />

        <article className="cert-card" data-reveal>
          <span className="cert-icon" aria-hidden="true">
            <FiAward />
          </span>
          <div className="cert-text">
            <h3 className="cert-title">{c.item}</h3>
            <p className="muted">{c.issuer}</p>
          </div>
          <a
            className="btn btn-ghost"
            href={profile.certificateLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.view}
            <FiArrowUpRight aria-hidden="true" className="btn-icon" />
          </a>
        </article>
      </div>
    </section>
  );
}

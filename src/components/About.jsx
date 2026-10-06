import SectionHeader from "./SectionHeader.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader index={1} id="about-title" label={a.label} heading={a.heading} />

        <div className="about-grid">
          <p className="about-text" data-reveal>
            {a.text}
          </p>

          <dl className="about-facts" data-reveal>
            <div>
              <dt className="mono-label">{a.based}</dt>
              <dd>{a.basedValue}</dd>
            </div>
            <div>
              <dt className="mono-label">{a.focus}</dt>
              <dd>{a.focusValue}</dd>
            </div>
            <div>
              <dt className="mono-label">{a.interest}</dt>
              <dd>{a.interestValue}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

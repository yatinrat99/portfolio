import SectionHeader from "./SectionHeader.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import skills from "../data/skills.js";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader index={3} id="skills-title" label={t.skills.label} heading={t.skills.heading} />

        <div className="skills-grid">
          {skills.map((group, i) => (
            <article className="skill-card" key={group.key} data-reveal>
              <p className="mono-label skill-num">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="skill-title">{t.skills.categories[group.key]}</h3>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

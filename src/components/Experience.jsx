import SectionHeader from "./SectionHeader.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

// Text lives in translations.js (experience.items.<key>); tech tags are language-neutral.
const ITEMS = [
  { key: "fullstack", technologies: ["React", "JavaScript", "Node.js", "Databases"] },
  { key: "freelance", technologies: ["HTML", "CSS", "JavaScript"] },
];

export default function Experience() {
  const { t } = useLanguage();
  const e = t.experience;

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader index={5} id="experience-title" label={e.label} heading={e.heading} />

        <ol className="exp-list">
          {ITEMS.map((item) => {
            const text = e.items[item.key];
            return (
              <li className="exp-item" key={item.key} data-reveal>
                <p className="exp-period mono-label">{text.type}</p>
                <div>
                  <h3 className="exp-role">{text.role}</h3>
                  <p className="exp-desc">{text.description}</p>
                  <ul className="tag-list" aria-label={e.technologies}>
                    {item.technologies.map((tech) => (
                      <li className="tag mono-label" key={tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

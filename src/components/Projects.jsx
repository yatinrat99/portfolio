import SectionHeader from "./SectionHeader.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import projects from "../data/projects.js";

export default function Projects() {
  const { t, pick } = useLanguage();

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader index={4} id="projects-title" label={t.projects.label} heading={t.projects.heading} />

        {projects.length === 0 ? (
          <p className="muted">{t.projects.empty}</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} description={pick(project.description)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

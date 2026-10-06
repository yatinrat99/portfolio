import { useState } from "react";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext.jsx";

const isRealLink = (url) => Boolean(url) && url !== "#";

function ActionButton({ href, icon, children }) {
  if (isRealLink(href)) {
    return (
      <a className="btn btn-small btn-ghost" href={href} target="_blank" rel="noopener noreferrer">
        {icon}
        {children}
      </a>
    );
  }
  // No link yet: keep the layout, but show a clearly inactive button
  return (
    <span className="btn btn-small btn-ghost is-disabled" aria-disabled="true">
      {icon}
      {children}
    </span>
  );
}

export default function ProjectCard({ title, description, image, technologies = [], liveLink, githubLink }) {
  const { t } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);
  const mainLink = isRealLink(liveLink) ? liveLink : isRealLink(githubLink) ? githubLink : null;
  const showImage = image && !imgFailed;

  return (
    <article className="project-card" data-reveal>
      <div className="project-media">
        {showImage ? (
          <img
            src={image}
            alt={`${title} — ${t.projects.noImage}`}
            loading="lazy"
            width="800"
            height="500"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="project-placeholder" role="img" aria-label={`${title} — ${t.projects.noImage}`}>
            <span className="mono-label">{t.projects.noImage}</span>
            <span className="placeholder-title">{title}</span>
          </div>
        )}

        {mainLink ? (
          <a
            className="project-arrow"
            href={mainLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.projects.viewProject}: ${title}`}
          >
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <span className="project-arrow" aria-hidden="true">
            <FiArrowUpRight />
          </span>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>

        <ul className="tag-list" aria-label="Technologies">
          {technologies.map((tech) => (
            <li className="tag mono-label" key={tech}>
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          <ActionButton href={githubLink} icon={<FaGithub aria-hidden="true" />}>
            {t.projects.github}
          </ActionButton>
          <ActionButton href={liveLink} icon={<FiExternalLink aria-hidden="true" />}>
            {t.projects.live}
          </ActionButton>
        </div>
      </div>
    </article>
  );
}

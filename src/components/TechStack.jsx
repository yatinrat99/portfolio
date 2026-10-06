import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { gsap } from "../utils/gsapSetup.js";
import techStack from "../data/techStack.js";

function TechItem({ name, Icon, color, active, onActivate, onDeactivate }) {
  const iconRef = useRef(null);
  const first = useRef(true);

  // GSAP handles the lift + scale; CSS handles the color/glow transition
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    gsap.to(iconRef.current, {
      scale: active ? 1.18 : 1,
      y: active ? -6 : 0,
      duration: 0.4,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, [active]);

  return (
    <li className="tech-cell" data-reveal>
      <button
        type="button"
        className="tech-item"
        data-active={active}
        style={{ "--brand": color }}
        aria-label={name}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onFocus={onActivate}
        onBlur={onDeactivate}
        onClick={onActivate}
      >
        <span className="tech-icon" ref={iconRef}>
          <Icon aria-hidden="true" />
        </span>
        <span className="tech-name">{name}</span>
      </button>
    </li>
  );
}

export default function TechStack() {
  const { t } = useLanguage();
  const [active, setActive] = useState(null);

  return (
    <section id="tech" className="section" aria-labelledby="tech-title">
      <div className="container">
        <SectionHeader index={2} id="tech-title" label={t.techStack.label} heading={t.techStack.heading} />

        <ul className="tech-grid">
          {techStack.map((tech) => (
            <TechItem
              key={tech.name}
              {...tech}
              active={active === tech.name}
              onActivate={() => setActive(tech.name)}
              onDeactivate={() => setActive((cur) => (cur === tech.name ? null : cur))}
            />
          ))}
        </ul>

        <p className="tech-hint mono-label" data-reveal>
          {t.techStack.hint}
        </p>
      </div>
    </section>
  );
}

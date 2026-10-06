import { useLayoutEffect, useRef, useState } from "react";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext.jsx";
import { gsap, scrollToSection, prefersReducedMotion } from "../utils/gsapSetup.js";
import profile from "../data/profile.js";

// Picks up src/assets/profile.jpg (or .jpeg/.png/.webp) if it exists.
// If you haven't added one yet, a clean placeholder is shown instead.
const found = import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const profileSrc = Object.values(found)[0] || null;

export default function Hero() {
  const { t } = useLanguage();
  const root = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-signature", { autoAlpha: 0, y: 18, duration: 0.8 })
        .from(".hero-line-inner", { yPercent: 115, duration: 1, stagger: 0.09 }, 0.15)
        .from(".hero-desc", { autoAlpha: 0, y: 20, duration: 0.8 }, 0.9)
        .from(".hero-cta > *", { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.1 }, 1.0)
        .from(
          ".hero-photo",
          { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" },
          0.3
        )
        .from(".hero-photo img, .hero-photo .photo-placeholder", { scale: 1.25, duration: 1.6 }, 0.3)
        .from(".hero-scroll", { autoAlpha: 0, duration: 0.8 }, 1.4);
    }, root);
    return () => ctx.revert();
  }, []);

  const lines = [t.hero.line2, t.hero.line3, t.hero.line4, t.hero.line5, t.hero.line6];
  const showImage = profileSrc && !imgFailed;

  return (
    <section id="home" className="hero" ref={root} aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-signature script">{t.hero.signature}</p>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">
                {t.hero.line1} <span className="hero-name">{t.hero.name}</span>
              </span>
            </span>
            {lines.map((line) => (
              <span className="hero-line" key={line}>
                <span className="hero-line-inner">{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero-desc">{t.hero.description}</p>

          <div className="hero-cta">
            <button type="button" className="btn btn-primary" onClick={() => scrollToSection("projects")}>
              {t.hero.viewWork}
              <FiArrowDownRight aria-hidden="true" className="btn-icon" />
            </button>
            <a className="btn btn-ghost" href={profile.resume} download>
              {t.hero.resume}
              <FiDownload aria-hidden="true" className="btn-icon" />
            </a>
          </div>
        </div>

        <figure className="hero-figure">
          <div className="hero-photo">
            {showImage ? (
              <img
                src={profileSrc}
                alt={t.hero.imageAlt}
                width="480"
                height="600"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="photo-placeholder" role="img" aria-label={t.hero.imageAlt}>
                <span className="placeholder-initials">YR</span>
                <span className="placeholder-note mono-label">{t.hero.placeholder}</span>
              </div>
            )}
          </div>
        </figure>
      </div>

      <div className="hero-scroll mono-label" aria-hidden="true">
        {t.hero.scroll} <FiArrowDownRight />
      </div>
    </section>
  );
}

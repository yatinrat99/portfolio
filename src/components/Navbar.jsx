import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { gsap, scrollToSection, prefersReducedMotion } from "../utils/gsapSetup.js";
import profile from "../data/profile.js";

const MENU = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "certificates", key: "certificates" },
  { id: "contact", key: "contact" },
];

export default function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const openBtnRef = useRef(null);
  const tlRef = useRef(null);
  const hasOpened = useRef(false);
  const pendingNavigation = useRef(null);
  const previousBodyOverflow = useRef(null);

  // Build the (paused) GSAP timeline once
  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const ctx = gsap.context(() => {
      gsap.set(overlay, { autoAlpha: 0 });
      const tl = gsap.timeline({ paused: true });
      tl.to(overlay, { autoAlpha: 1, duration: 0.01 })
        .fromTo(
          overlay,
          { clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)" },
          { clipPath: "circle(150% at calc(100% - 3rem) 2.5rem)", duration: 0.8, ease: "power3.inOut" },
          0
        )
        .fromTo(
          ".menu-link-inner",
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.7,
            ease: "power4.out",
            stagger: 0.06,
            immediateRender: false,
          },
          0.25
        )
        .from(".menu-foot", { autoAlpha: 0, y: 16, duration: 0.5, ease: "power2.out" }, 0.6);
      if (prefersReducedMotion()) tl.timeScale(20);
      tlRef.current = tl;
    }, overlayRef);
    return () => ctx.revert();
  }, []);

  // Play / reverse when `open` changes
  useEffect(() => {
    if (overlayRef.current) overlayRef.current.inert = !open;
    const tl = tlRef.current;
    if (!tl) return undefined;

    if (open) {
      hasOpened.current = true;
      pendingNavigation.current = null;
      tl.eventCallback("onReverseComplete", null);
      tl.play();
      if (previousBodyOverflow.current === null) {
        previousBodyOverflow.current = document.body.style.overflow;
      }
      document.body.style.overflow = "hidden";
      const id = window.setTimeout(() => closeBtnRef.current?.focus(), 80);
      return () => window.clearTimeout(id);
    }

    if (!hasOpened.current) return undefined;

    tl.eventCallback("onReverseComplete", () => {
      if (previousBodyOverflow.current !== null) {
        document.body.style.overflow = previousBodyOverflow.current;
        previousBodyOverflow.current = null;
      }
      const targetId = pendingNavigation.current;
      pendingNavigation.current = null;
      openBtnRef.current?.focus();
      if (targetId) scrollToSection(targetId);
    });
    tl.reverse();
    return undefined;
  }, [open]);

  // Escape key closes the menu
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Always release the scroll lock on unmount
  useEffect(
    () => () => {
      if (previousBodyOverflow.current !== null) {
        document.body.style.overflow = previousBodyOverflow.current;
        previousBodyOverflow.current = null;
      }
    },
    [],
  );

  // Background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = useCallback((id) => {
    if (!open) {
      scrollToSection(id);
      return;
    }

    pendingNavigation.current = id;
    setOpen(false);
  }, [open]);

  const handleLink = (e, id) => {
    e.preventDefault();
    goTo(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          {profile.name}
        </a>

        <div className="nav-actions">
          <LanguageSwitcher />
          <button
            ref={openBtnRef}
            type="button"
            className="icon-btn"
            aria-label={t.nav.openMenu}
            aria-expanded={open}
            aria-controls="fullscreen-menu"
            onClick={() => setOpen(true)}
          >
            <FiMenu aria-hidden="true" size={22} />
          </button>
        </div>
      </header>

      <div
        id="fullscreen-menu"
        ref={overlayRef}
        className="menu-overlay"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        aria-hidden={!open}
      >
        <div className="menu-top">
          <span className="brand">{profile.name}</span>
          <div className="nav-actions">
            <LanguageSwitcher />
            <button
              ref={closeBtnRef}
              type="button"
              className="icon-btn"
              aria-label={t.nav.closeMenu}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <FiX aria-hidden="true" size={24} />
            </button>
          </div>
        </div>

        <nav className="menu-nav" aria-label={t.nav.mainNav}>
          <ul>
            {MENU.map((item, i) => (
              <li key={item.id} className="menu-link-wrap">
                <a
                  href={`#${item.id}`}
                  className="menu-link"
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => handleLink(e, item.id)}
                >
                  <span className="menu-link-inner">
                    <span className="menu-index mono-label">{String(i + 1).padStart(2, "0")}</span>
                    {t.nav[item.key]}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="menu-foot mono-label">{profile.email}</p>
      </div>
    </>
  );
}

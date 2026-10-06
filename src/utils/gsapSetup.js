import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth scroll to a section by id
export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  if (prefersReducedMotion()) {
    target.scrollIntoView();
    return;
  }
  gsap.to(window, {
    duration: 1,
    ease: "power3.inOut",
    scrollTo: { y: target, autoKill: true },
  });
}

export { gsap, ScrollTrigger };

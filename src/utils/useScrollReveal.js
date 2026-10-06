import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsapSetup";

// Fades + lifts every [data-reveal] element inside `ref` as it scrolls into view.
export default function useScrollReveal(ref) {
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray("[data-reveal]");
      if (!items.length) return;

      gsap.set(items, { opacity: 0, y: 36 });

      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.09,
            overwrite: true,
          }),
      });
    }, ref);

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [ref]);
}

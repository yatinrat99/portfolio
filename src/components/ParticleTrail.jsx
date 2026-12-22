import { useEffect, useRef } from "react";

const MAX_PARTICLES = 32;
const PARTICLE_LIFETIME_MIN = 0.7;
const PARTICLE_LIFETIME_MAX = 1.1;

export default function ParticleTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const desktopPointer = window.matchMedia(
      "(min-width: 769px) and (hover: hover) and (pointer: fine)",
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = [];
    let frameId = 0;
    let lastFrameTime = 0;
    let previousPointer = null;
    let pixelRatio = 1;

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const stopAnimation = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrameTime = 0;
      particles.length = 0;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    const animate = (time) => {
      frameId = 0;
      const delta = lastFrameTime
        ? Math.min((time - lastFrameTime) / 1000, 0.05)
        : 1 / 60;
      lastFrameTime = time;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.globalCompositeOperation = "lighter";

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.age += delta;
        if (particle.age >= particle.lifetime) {
          particles.splice(index, 1);
          continue;
        }

        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vx *= Math.exp(-0.45 * delta);
        particle.vy = particle.vy * Math.exp(-0.45 * delta) + particle.drift * delta;

        const progress = particle.age / particle.lifetime;
        const fadeIn = Math.min(1, particle.age / 0.12);
        const fadeOut = Math.min(1, (1 - progress) / 0.28);
        context.globalAlpha = particle.opacity * fadeIn * fadeOut;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;
      context.globalCompositeOperation = "source-over";
      if (particles.length) frameId = window.requestAnimationFrame(animate);
      else lastFrameTime = 0;
    };

    const addParticle = (x, y) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 12 + Math.random() * 36;
      if (particles.length >= MAX_PARTICLES) particles.shift();
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        drift: (Math.random() - 0.5) * 10,
        size: 0.8 + Math.random() * 1.8,
        opacity: 0.35 + Math.random() * 0.45,
        lifetime:
          PARTICLE_LIFETIME_MIN +
          Math.random() * (PARTICLE_LIFETIME_MAX - PARTICLE_LIFETIME_MIN),
        age: 0,
        color: Math.random() < 0.22 ? "#c4b5fd" : "#f5f5f0",
      });
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const current = { x: event.clientX, y: event.clientY };
      if (!previousPointer) {
        previousPointer = current;
        return;
      }

      const previous = previousPointer;
      const distance = Math.hypot(current.x - previous.x, current.y - previous.y);
      if (distance < 20) return;
      const count = Math.min(3, Math.ceil(distance / 28));

      for (let index = 0; index < count; index += 1) {
        const progress = (index + 0.5) / count;
        addParticle(
          previous.x + (current.x - previous.x) * progress,
          previous.y + (current.y - previous.y) * progress,
        );
      }

      previousPointer = current;
      if (!frameId) frameId = window.requestAnimationFrame(animate);
    };

    const clearIfDisabled = () => {
      if (!desktopPointer.matches || reducedMotion.matches) {
        window.removeEventListener("pointermove", onPointerMove);
        previousPointer = null;
        stopAnimation();
      } else {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        previousPointer = null;
        stopAnimation();
      }
    };

    resizeCanvas();
    clearIfDisabled();
    desktopPointer.addEventListener("change", clearIfDisabled);
    reducedMotion.addEventListener("change", clearIfDisabled);
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      desktopPointer.removeEventListener("change", clearIfDisabled);
      reducedMotion.removeEventListener("change", clearIfDisabled);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopAnimation();
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-trail" aria-hidden="true" />;
}
